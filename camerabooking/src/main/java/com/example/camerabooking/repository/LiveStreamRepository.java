package com.example.camerabooking.repository;

import com.example.camerabooking.model.LiveStream;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LiveStreamRepository extends JpaRepository<LiveStream, Long> {
    Optional<LiveStream> findByBookingId(Long bookingId);

    java.util.List<LiveStream> findByStatus(LiveStream.StreamStatus status);
}
