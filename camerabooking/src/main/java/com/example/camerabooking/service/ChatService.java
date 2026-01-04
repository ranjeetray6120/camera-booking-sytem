package com.example.camerabooking.service;

import com.example.camerabooking.model.ChatMessage;
import com.example.camerabooking.model.ChatRoom;
import com.example.camerabooking.repository.ChatMessageRepository;
import com.example.camerabooking.repository.ChatRoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
public class ChatService {

    @Autowired
    private ChatRoomRepository chatRoomRepository;

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    public ChatRoom createRoom(ChatRoom room) {
        room.setRoomUid(UUID.randomUUID().toString().substring(0, 8));
        return chatRoomRepository.save(room);
    }

    public List<ChatMessage> getRoomHistory(Long roomId) {
        List<ChatMessage> history = chatMessageRepository.findByRoomIdOrderByTimestampDesc(roomId,
                PageRequest.of(0, 50));
        Collections.reverse(history);
        return history;
    }

    public List<ChatMessage> getBookingHistory(Long bookingId) {
        List<ChatMessage> history = chatMessageRepository.findByBookingIdOrderByTimestampDesc(bookingId,
                PageRequest.of(0, 50));
        Collections.reverse(history);
        return history;
    }

    public ChatMessage saveMessage(ChatMessage message) {
        return chatMessageRepository.save(message);
    }

    public boolean authorizeJoin(Long roomId, String username, String password) {
        ChatRoom room = chatRoomRepository.findById(roomId).orElse(null);
        if (room == null)
            return false;

        // Admin or authorized user
        if (room.getCreatedBy().equals(username) || room.getAuthorizedUsers().contains(username)) {
            return true;
        }

        // Private room with password
        if (room.isPrivate() && room.getPassword() != null) {
            return room.getPassword().equals(password);
        }

        // Public room
        return !room.isPrivate();
    }
}
