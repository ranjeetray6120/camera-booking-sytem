package com.example.camerabooking.controller;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/media")
@Slf4j
public class MediaController {

    @GetMapping("/session/{bookingId}")
    public ResponseEntity<List<Map<String, Object>>> getSessionMedia(@PathVariable String bookingId) {
        log.info("Fetching media for booking: {}", bookingId);
        List<Map<String, Object>> media = new ArrayList<>();

        // Mock data for the AI selection UI
        Map<String, Object> photo1 = new HashMap<>();
        photo1.put("id", 1);
        photo1.put("rawUrl", "/images/wedding-raw.png");
        photo1.put("enhancedUrl", "/images/wedding-enhanced.png");
        photo1.put("status", "COMPLETED");
        photo1.put("aiScore", 0.98);

        media.add(photo1);
        return ResponseEntity.ok(media);
    }

    @GetMapping("/status/{bookingId}")
    public ResponseEntity<Map<String, Object>> getAIProcessingStatus(@PathVariable String bookingId) {
        log.info("Checking AI status for booking: {}", bookingId);
        Map<String, Object> status = new HashMap<>();
        status.put("bookingId", bookingId);
        status.put("progress", 85);
        status.put("state", "PROCESSING");
        status.put("message", "AI is performing cinematic color grading...");

        return ResponseEntity.ok(status);
    }

    @PostMapping("/approve/{bookingId}")
    public ResponseEntity<Map<String, String>> approveMedia(@PathVariable String bookingId) {
        log.info("Media approved for booking: {}", bookingId);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Selection approved. Preparing final gallery.");
        return ResponseEntity.ok(response);
    }
}
