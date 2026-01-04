package com.example.camerabooking.controller;

import com.example.camerabooking.model.ChatMessage;
import com.example.camerabooking.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentSkipListSet;

@Controller
public class ChatController {

    @Autowired
    private ChatService chatService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    private final Map<String, Set<String>> activeParticipants = new ConcurrentHashMap<>();

    // --- History Endpoints ---
    @GetMapping("/api/chat/history/room/{roomId}")
    @ResponseBody
    public List<ChatMessage> getRoomHistory(@PathVariable Long roomId) {
        System.out.println("DEBUG: Fetching history for Room ID: " + roomId);
        return chatService.getRoomHistory(roomId);
    }

    @GetMapping("/api/chat/history/booking/{bookingId}")
    @ResponseBody
    public List<ChatMessage> getBookingHistory(@PathVariable Long bookingId) {
        System.out.println("DEBUG: Fetching history for Booking ID: " + bookingId);
        return chatService.getBookingHistory(bookingId);
    }

    // --- Stream Chat Handlers ---
    @MessageMapping("/chat/{bookingId}/sendMessage")
    @SendTo("/topic/stream/{bookingId}")
    public ChatMessage sendMessage(@DestinationVariable Long bookingId, @Payload ChatMessage chatMessage,
            SimpMessageHeaderAccessor headerAccessor) {
        chatMessage.setTimestamp(LocalDateTime.now());
        chatService.saveMessage(chatMessage);
        return chatMessage;
    }

    @MessageMapping("/chat/{bookingId}/addUser")
    @SendTo("/topic/stream/{bookingId}")
    public ChatMessage addUser(@DestinationVariable Long bookingId, @Payload ChatMessage chatMessage,
            SimpMessageHeaderAccessor headerAccessor) {
        String key = "booking_" + bookingId;

        // Store user in session or just active participants
        if (headerAccessor != null && headerAccessor.getSessionAttributes() != null) {
            headerAccessor.getSessionAttributes().put("username", chatMessage.getSender());
            headerAccessor.getSessionAttributes().put("contextKey", key);
        }

        activeParticipants.computeIfAbsent(key, k -> new ConcurrentSkipListSet<>())
                .add(chatMessage.getSender());

        chatMessage.setType(ChatMessage.MessageType.JOIN);
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessage.setContent(chatMessage.getSender() + " joined the stream!");
        chatMessage.setActiveViewers(activeParticipants.get(key));
        return chatMessage;
    }

    // --- Custom Room Handlers ---
    @MessageMapping("/room/{roomId}/sendMessage")
    @SendTo("/topic/room/{roomId}")
    public ChatMessage sendRoomMessage(@DestinationVariable Long roomId, @Payload ChatMessage chatMessage,
            SimpMessageHeaderAccessor headerAccessor) {
        chatMessage.setTimestamp(LocalDateTime.now());
        chatService.saveMessage(chatMessage);
        return chatMessage;
    }

    @MessageMapping("/room/{roomId}/typing")
    @SendTo("/topic/room/{roomId}")
    public ChatMessage handleTyping(@DestinationVariable Long roomId, @Payload ChatMessage chatMessage) {
        return chatMessage;
    }

    @MessageMapping("/room/{roomId}/addUser")
    @SendTo("/topic/room/{roomId}")
    public ChatMessage addRoomUser(@DestinationVariable Long roomId, @Payload ChatMessage chatMessage,
            SimpMessageHeaderAccessor headerAccessor) {

        String key = "room_" + roomId;

        if (headerAccessor != null && headerAccessor.getSessionAttributes() != null) {
            headerAccessor.getSessionAttributes().put("username", chatMessage.getSender());
            headerAccessor.getSessionAttributes().put("contextKey", key);
        }

        activeParticipants.computeIfAbsent(key, k -> new ConcurrentSkipListSet<>())
                .add(chatMessage.getSender());

        chatMessage.setType(ChatMessage.MessageType.JOIN);
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessage.setContent(chatMessage.getSender() + " joined the room!");
        chatMessage.setActiveViewers(activeParticipants.get(key));
        return chatMessage;
    }

    // Admin Action: Remove User
    @MessageMapping("/room/{roomId}/removeUser")
    public void kickUser(@DestinationVariable Long roomId, @Payload Map<String, String> payload) {
        String targetUser = payload.get("username");
        String contextKey = "room_" + roomId;
        removeUser(contextKey, targetUser);

        ChatMessage kickMsg = ChatMessage.builder()
                .type(ChatMessage.MessageType.LEAVE)
                .content(targetUser + " was removed by admin")
                .sender("System")
                .roomId(roomId)
                .activeViewers(activeParticipants.get(contextKey))
                .build();

        messagingTemplate.convertAndSend("/topic/room/" + roomId, kickMsg);
    }

    public void removeUser(String contextKey, String username) {
        if (activeParticipants.containsKey(contextKey)) {
            activeParticipants.get(contextKey).remove(username);
        }
    }

    public Set<String> getActiveViewers(String contextKey) {
        return activeParticipants.getOrDefault(contextKey, java.util.Collections.emptySet());
    }
}
