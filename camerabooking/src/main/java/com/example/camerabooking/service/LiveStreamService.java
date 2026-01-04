package com.example.camerabooking.service;

import com.example.camerabooking.model.LiveStream;

import java.util.Optional;

public interface LiveStreamService {
    LiveStream createLiveStream(Long bookingId, LiveStream liveStream);

    Optional<LiveStream> getLiveStreamByBookingId(Long bookingId);

    LiveStream updateLiveStreamStatus(Long id, LiveStream.StreamStatus status);

    java.util.List<LiveStream> getAllStreamsByStatus(LiveStream.StreamStatus status);

    void deleteLiveStream(Long id);
}
