package com.example.camerabooking.repository;

import com.example.camerabooking.model.ChatMessage;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByRoomIdOrderByTimestampDesc(Long roomId, Pageable pageable);

    List<ChatMessage> findByBookingIdOrderByTimestampDesc(Long bookingId, Pageable pageable);
}
