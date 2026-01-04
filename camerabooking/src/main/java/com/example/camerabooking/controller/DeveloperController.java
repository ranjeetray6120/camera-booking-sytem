package com.example.camerabooking.controller;

import com.example.camerabooking.dto.StudioRequest;
import com.example.camerabooking.service.DeveloperService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/developer")
@CrossOrigin(origins = "http://localhost:5173")
public class DeveloperController {

    @Autowired
    private DeveloperService developerService;

    @Autowired
    private com.example.camerabooking.service.ActivityService activityService;

    // Only DEVELOPER role should access this (will enforce via SecurityConfig later
    // or PreAuthorize)
    @PostMapping("/studios")
    public ResponseEntity<?> createStudio(@RequestBody StudioRequest request) {
        try {
            developerService.createStudio(request);
            return ResponseEntity.ok("Studio created successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating studio: " + e.getMessage());
        }
    }

    @GetMapping("/studios")
    public ResponseEntity<?> getAllStudios() {
        return ResponseEntity.ok(developerService.getAllStudios());
    }

    @PutMapping("/studios/{id}/status")
    public ResponseEntity<?> toggleStudioStatus(@PathVariable Long id) {
        try {
            developerService.toggleStudioStatus(id);
            return ResponseEntity.ok("Studio status updated");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating status: " + e.getMessage());
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok(developerService.getStats());
    }

    @GetMapping("/activities")
    public ResponseEntity<?> getRecentActivities() {
        return ResponseEntity
                .ok(activityService.getRecentActivitiesByRole(com.example.camerabooking.model.User.Role.DEVELOPER, 20));
    }

    @DeleteMapping("/studios/{id}")
    public ResponseEntity<?> deleteStudio(@PathVariable Long id) {
        try {
            developerService.deleteStudio(id);
            return ResponseEntity.ok("Studio deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error deleting studio: " + e.getMessage());
        }
    }
}
