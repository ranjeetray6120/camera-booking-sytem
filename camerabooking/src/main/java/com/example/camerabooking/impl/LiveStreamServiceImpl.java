package com.example.camerabooking.impl;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.LiveStream;
import com.example.camerabooking.repository.BookingRepository;
import com.example.camerabooking.repository.LiveStreamRepository;
import com.example.camerabooking.service.LiveStreamService;
import com.example.camerabooking.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class LiveStreamServiceImpl implements LiveStreamService {

    private final LiveStreamRepository liveStreamRepository;
    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;
    private final com.example.camerabooking.service.ActivityService activityService;
    private final com.example.camerabooking.repository.UserRepository userRepository;

    @Override
    public LiveStream createLiveStream(Long bookingId, LiveStream liveStream) {
        log.info("Creating Live Stream for Booking ID: {}", bookingId);

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Check if stream already exists
        if (liveStreamRepository.findByBookingId(bookingId).isPresent()) {
            throw new RuntimeException("Live Stream already exists for this booking");
        }

        liveStream.setBooking(booking);
        return liveStreamRepository.save(liveStream);
    }

    @Override
    public Optional<LiveStream> getLiveStreamByBookingId(Long bookingId) {
        return liveStreamRepository.findByBookingId(bookingId);
    }

    @Override
    public LiveStream updateLiveStreamStatus(Long id, LiveStream.StreamStatus status) {
        LiveStream stream = liveStreamRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Live Stream not found"));

        stream.setStatus(status);
        LiveStream saved = liveStreamRepository.save(stream);

        if (status == LiveStream.StreamStatus.LIVE) {
            // Get Company Code from Booking
            String companyCode = stream.getBooking().getCompanyCode();

            notificationService.broadcastLiveAlert(
                    companyCode,
                    "🔴 LIVE: " + stream.getBooking().getEventType(),
                    stream.getBooking().getCustomerName() + "'s session is now live! Click to watch.",
                    "/watch/" + stream.getBooking().getId());
        }

        // Log Activity
        try {
            String currentUserEmail = org.springframework.security.core.context.SecurityContextHolder.getContext()
                    .getAuthentication().getName();
            userRepository.findByEmail(currentUserEmail).ifPresent(currentUser -> {
                activityService.logActivity(currentUser,
                        "Stream status updated to " + status + " for " + stream.getBooking().getEventType(),
                        "STREAM");
            });
        } catch (Exception e) {
            log.error("Failed to log stream activity: {}", e.getMessage());
        }

        return saved;
    }

    @Override
    public java.util.List<LiveStream> getAllStreamsByStatus(LiveStream.StreamStatus status) {
        return liveStreamRepository.findByStatus(status);
    }

    @Override
    public void deleteLiveStream(Long id) {
        liveStreamRepository.deleteById(id);
    }
}
