package com.example.camerabooking.controller;

import com.example.camerabooking.model.LiveStream;
import com.example.camerabooking.service.LiveStreamService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/streams")
@RequiredArgsConstructor
@Slf4j
public class LiveStreamController {

    private final LiveStreamService liveStreamService;

    @PostMapping("/booking/{bookingId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_PHOTOGRAPHER')")
    public ResponseEntity<LiveStream> createLiveStream(@PathVariable Long bookingId,
            @RequestBody LiveStream liveStream) {
        return ResponseEntity.ok(liveStreamService.createLiveStream(bookingId, liveStream));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<java.util.List<LiveStream>> getStreamsByStatus(
            @RequestParam(required = false, defaultValue = "LIVE") LiveStream.StreamStatus status) {
        return ResponseEntity.ok(liveStreamService.getAllStreamsByStatus(status));
    }

    @GetMapping("/booking/{bookingId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_PHOTOGRAPHER', 'ROLE_CUSTOMER')")
    public ResponseEntity<LiveStream> getLiveStream(@PathVariable Long bookingId) {
        return liveStreamService.getLiveStreamByBookingId(bookingId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_PHOTOGRAPHER')")
    public ResponseEntity<LiveStream> updateStatus(@PathVariable Long id,
            @RequestParam LiveStream.StreamStatus status) {
        return ResponseEntity.ok(liveStreamService.updateLiveStreamStatus(id, status));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN')")
    public ResponseEntity<Void> deleteStream(@PathVariable Long id) {
        liveStreamService.deleteLiveStream(id);
        return ResponseEntity.ok().build();
    }
}
