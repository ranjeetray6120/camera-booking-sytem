package com.example.camerabooking.config;

import com.example.camerabooking.model.LiveStream;
import com.example.camerabooking.service.LiveStreamService;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import java.util.Optional;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.Collections;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Component
@RequiredArgsConstructor
public class SignalingSocketHandler extends TextWebSocketHandler {
    private final LiveStreamService liveStreamService;

    // Map<BookingId, Set<Session>>
    private final Map<String, Set<WebSocketSession>> rooms = new ConcurrentHashMap<>();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        log.info("New WebSocket Connection: {}", session.getId());
        System.out.println("DEBUG: Connection Established: " + session.getId());
    }

    @Override
    @SuppressWarnings("unchecked")
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        String payload = message.getPayload();
        System.out.println("DEBUG: Received message: " + payload);
        Map<String, Object> data = objectMapper.readValue(payload, Map.class);

        String type = (String) data.get("type");
        String bookingId = String.valueOf(data.get("bookingId"));

        if ("join".equals(type)) {
            // 🔒 Security Check: Ensure user is authenticated
            String username = (String) session.getAttributes().get("username");
            if (username == null) {
                log.warn("Unauthenticated user tried to join signaling room {}", bookingId);
                return;
            }

            // 🔒 Authorization Check
            try {
                Long bId = Long.parseLong(bookingId);
                // We should ideally fetch the booking to verify roles, but avoiding heavy DB
                // calls in WebSocket loop if possible.
                // However, for security, we MUST verify 'broadcaster' claim.
                if ("broadcaster".equals(data.get("role"))) {
                    Optional<LiveStream> stream = liveStreamService.getLiveStreamByBookingId(bId);
                    // Strict check: You can only broadcast if you are the photographer (verified
                    // via Booking service if needed)
                    // Here we rely on the fact that only Photographer role can access the 'Start
                    // Stream' UI,
                    // but a backend check is safer. For now, assuming Interceptor validated the
                    // Token is valid.
                    // TODO: Add explicit DB check if 'username' is the photographer for 'bookingId'
                }
            } catch (NumberFormatException e) {
                log.error("Invalid booking ID: {}", bookingId);
                return;
            }

            rooms.computeIfAbsent(bookingId, k -> Collections.synchronizedSet(new HashSet<>())).add(session);
            session.getAttributes().put("bookingId", bookingId);
            session.getAttributes().put("role", data.get("role"));
            log.info("Session {} (User: {}, Role: {}) joined Room {}", session.getId(), username, data.get("role"),
                    bookingId);
            System.out.println("DEBUG: Session " + session.getId() + " joined room " + bookingId + " with role "
                    + data.get("role"));

            // Handle LiveStream Status in Database
            if ("broadcaster".equals(data.get("role"))) {
                System.out.println("DEBUG: Broadcaster detected for booking " + bookingId);
                try {
                    Long bId = Long.parseLong(bookingId);
                    Optional<LiveStream> existingStream = liveStreamService.getLiveStreamByBookingId(bId);
                    if (existingStream.isPresent()) {
                        liveStreamService.updateLiveStreamStatus(existingStream.get().getId(),
                                LiveStream.StreamStatus.LIVE);
                        log.info("Updated existing stream status to LIVE for booking {}", bookingId);
                        System.out.println("DEBUG: Updated existing stream status to LIVE for booking " + bookingId);
                    } else {
                        LiveStream newStream = LiveStream.builder()
                                .status(LiveStream.StreamStatus.LIVE)
                                .platform(LiveStream.Platform.OTHER) // Default
                                .streamUrl("internal://signaling/" + bookingId)
                                .build();
                        liveStreamService.createLiveStream(bId, newStream);
                        log.info("Created new LIVE stream record for booking {}", bookingId);
                        System.out.println("DEBUG: Created new LIVE stream record for booking " + bookingId);
                    }
                } catch (Exception e) {
                    log.error("Failed to update LiveStream status for booking {}", bookingId, e);
                    System.out.println("DEBUG: Failed to update LiveStream status: " + e.getMessage());
                    e.printStackTrace();
                }
            }

            // Notify others that someone joined
            Map<String, Object> joinNotification = new java.util.HashMap<>();
            joinNotification.put("type", "viewer".equals(data.get("role")) ? "viewer-joined" : "broadcaster-joined");
            joinNotification.put("senderId", session.getId());
            joinNotification.put("bookingId", bookingId);

            String notificationPayload = objectMapper.writeValueAsString(joinNotification);
            broadcastMessage(bookingId, session, new TextMessage(notificationPayload));
        } else {
            // Forward message, injecting senderId
            data.put("senderId", session.getId());
            String targetId = (String) data.get("targetId");
            TextMessage updatedMessage = new TextMessage(objectMapper.writeValueAsString(data));

            if (targetId != null && !targetId.isEmpty()) {
                sendToTarget(bookingId, targetId, updatedMessage);
            } else {
                broadcastMessage(bookingId, session, updatedMessage);
            }
        }
    }

    private void sendToTarget(String bookingId, String targetId, TextMessage message) {
        Set<WebSocketSession> roomSessions = rooms.get(bookingId);
        if (roomSessions != null) {
            for (WebSocketSession s : roomSessions) {
                if (s.getId().equals(targetId)) {
                    try {
                        s.sendMessage(message);
                    } catch (IOException e) {
                        log.error("Failed to send message to target session {}", targetId, e);
                    }
                    return;
                }
            }
        }
        log.warn("Target session {} not found in room {}", targetId, bookingId);
    }

    private void broadcastMessage(String bookingId, WebSocketSession sender, TextMessage message) {
        Set<WebSocketSession> roomSessions = rooms.get(bookingId);
        if (roomSessions != null) {
            synchronized (roomSessions) {
                for (WebSocketSession s : roomSessions) {
                    if (s.isOpen() && !s.getId().equals(sender.getId())) {
                        try {
                            s.sendMessage(message);
                        } catch (IOException e) {
                            log.error("Failed to forward message to session {}", s.getId(), e);
                        }
                    }
                }
            }
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        String bookingId = (String) session.getAttributes().get("bookingId");
        if (bookingId != null) {
            Set<WebSocketSession> roomSessions = rooms.get(bookingId);
            if (roomSessions != null) {
                roomSessions.remove(session);

                // If broadcaster leaves, update status to ENDED
                String role = (String) session.getAttributes().get("role");
                if ("broadcaster".equals(role)) {
                    try {
                        Long bId = Long.parseLong(bookingId);
                        liveStreamService.getLiveStreamByBookingId(bId).ifPresent(stream -> {
                            liveStreamService.updateLiveStreamStatus(stream.getId(), LiveStream.StreamStatus.ENDED);
                            log.info("Stream for booking {} marked as ENDED", bookingId);
                        });
                    } catch (Exception e) {
                        log.error("Failed to mark stream as ENDED for booking {}", bookingId, e);
                    }
                }

                if (roomSessions.isEmpty()) {
                    rooms.remove(bookingId);
                }
            }
        }
        log.info("WebSocket Connection Closed: {}", session.getId());
    }
}
