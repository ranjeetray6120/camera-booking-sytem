package com.example.camerabooking.controller;

import com.example.camerabooking.model.ChatRoom;
import com.example.camerabooking.repository.ChatRoomRepository;
import com.example.camerabooking.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat-rooms")
@CrossOrigin(origins = "*")
public class ChatRoomController {

    @Autowired
    private ChatRoomRepository chatRoomRepository;

    @Autowired
    private ChatService chatService;

    @GetMapping
    public List<ChatRoom> getAllRooms(@RequestParam(required = false) String username) {
        List<ChatRoom> allRooms = chatRoomRepository.findAll();
        if (username == null)
            return allRooms;

        return allRooms.stream()
                .filter(room -> !room.isPrivate() ||
                        room.getCreatedBy().equalsIgnoreCase(username) ||
                        room.getAuthorizedUsers().stream().anyMatch(u -> u.equalsIgnoreCase(username)))
                .toList();
    }

    @PostMapping
    public ResponseEntity<?> createRoom(@RequestBody ChatRoom chatRoom) {
        if (chatRoomRepository.findByName(chatRoom.getName()).isPresent()) {
            return ResponseEntity.badRequest().body("Room name already exists");
        }
        return ResponseEntity.ok(chatService.createRoom(chatRoom));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChatRoom> getRoomById(@PathVariable Long id) {
        return chatRoomRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/validate")
    public ResponseEntity<Boolean> validateAccess(@PathVariable Long id,
            @RequestParam String username,
            @RequestParam(required = false) String password) {
        return ResponseEntity.ok(chatService.authorizeJoin(id, username, password));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id, @RequestParam String username) {
        return chatRoomRepository.findById(id)
                .map(room -> {
                    if (room.getCreatedBy().equals(username)) {
                        chatRoomRepository.delete(room);
                        return ResponseEntity.ok().build();
                    }
                    return ResponseEntity.status(403).body("Only admin can delete room");
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> updateRoom(@PathVariable Long id, @RequestParam String username,
            @RequestBody ChatRoom update) {
        return chatRoomRepository.findById(id)
                .map(room -> {
                    if (room.getCreatedBy().equals(username)) {
                        if (update.getName() != null)
                            room.setName(update.getName());
                        if (update.getDescription() != null)
                            room.setDescription(update.getDescription());
                        return ResponseEntity.ok(chatRoomRepository.save(room));
                    }
                    return ResponseEntity.status(403).body("Only admin can update room");
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
