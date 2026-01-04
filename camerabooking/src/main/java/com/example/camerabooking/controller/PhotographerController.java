package com.example.camerabooking.controller;

import com.example.camerabooking.service.PhotographerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/photographer")
@CrossOrigin(origins = "http://localhost:5173")
public class PhotographerController {

    @Autowired
    private PhotographerService photographerService;

    @Autowired
    private com.example.camerabooking.service.ActivityService activityService;

    @Autowired
    private com.example.camerabooking.repository.UserRepository userRepository;

    @GetMapping("/bookings")
    public ResponseEntity<?> getAssignedBookings(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            return ResponseEntity.ok(photographerService.getAssignedBookings(userDetails.getUsername()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/activities")
    public ResponseEntity<?> getRecentActivities(@AuthenticationPrincipal UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
                .map(user -> ResponseEntity.ok(activityService.getRecentActivitiesByUser(user.getId(), 10)))
                .orElse(ResponseEntity.notFound().build());
    }
}
