package com.example.camerabooking.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.sql.Timestamp;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "chat_rooms")
public class ChatRoom {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    private String password; // Optional password for private rooms

    @Column(name = "created_by")
    private String createdBy; // Admin of the room

    @Column(name = "room_uid", unique = true)
    private String roomUid; // Friendly unique ID

    @Column(name = "is_private")
    private boolean isPrivate = false;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "chat_room_members", joinColumns = @JoinColumn(name = "room_id"))
    @Column(name = "username")
    private java.util.Set<String> authorizedUsers = new java.util.HashSet<>();

    @CreationTimestamp
    @Column(name = "created_at")
    private Timestamp createdAt;
}
