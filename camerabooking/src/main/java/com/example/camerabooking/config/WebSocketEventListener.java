package com.example.camerabooking.config;

import com.example.camerabooking.model.ChatMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.time.LocalDateTime;

@Component
public class WebSocketEventListener {

    private static final Logger logger = LoggerFactory.getLogger(WebSocketEventListener.class);

    @Autowired
    private com.example.camerabooking.controller.ChatController chatController;

    @Autowired
    private SimpMessageSendingOperations messagingTemplate;

    @EventListener
    public void handleWebSocketConnectListener(SessionConnectedEvent event) {
        logger.info("Received a new web socket connection");
    }

    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());

        String username = (String) headerAccessor.getSessionAttributes().get("username");
        String contextKey = (String) headerAccessor.getSessionAttributes().get("contextKey");

        if (username != null && contextKey != null) {
            logger.info("User Disconnected : " + username + " from " + contextKey);

            chatController.removeUser(contextKey, username);

            ChatMessage chatMessage = new ChatMessage();
            chatMessage.setType(ChatMessage.MessageType.LEAVE);
            chatMessage.setSender(username);
            chatMessage.setTimestamp(LocalDateTime.now());
            chatMessage.setContent(username + " left.");
            chatMessage.setActiveViewers(chatController.getActiveViewers(contextKey));

            String destination;
            if (contextKey.startsWith("booking_")) {
                destination = "/topic/booking/" + contextKey.replace("booking_", "");
                chatMessage.setBookingId(Long.parseLong(contextKey.replace("booking_", "")));
            } else {
                destination = "/topic/room/" + contextKey.replace("room_", "");
                chatMessage.setRoomId(Long.parseLong(contextKey.replace("room_", "")));
            }

            messagingTemplate.convertAndSend(destination, chatMessage);
        }
    }
}
