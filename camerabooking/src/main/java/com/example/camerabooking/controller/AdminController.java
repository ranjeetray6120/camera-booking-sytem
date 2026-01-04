package com.example.camerabooking.controller;

import com.example.camerabooking.model.Booking; // Ensure this import is correct
import com.example.camerabooking.model.BookingStatus;
import com.example.camerabooking.model.Photographer;
import com.example.camerabooking.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend access
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private com.example.camerabooking.service.ActivityService activityService;

    @Autowired
    private com.example.camerabooking.repository.UserRepository userRepository;

    // --- Dashboard ---
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/analytics")
    public ResponseEntity<?> getAnalytics() {
        return ResponseEntity.ok(adminService.getAnalytics());
    }

    @GetMapping("/activities")
    public ResponseEntity<?> getRecentActivities() {
        // Use authenticated user's company code
        String companyCode = getCurrentUserCompanyCode();
        if (companyCode != null) {
            return ResponseEntity.ok(activityService.getRecentActivitiesByCompany(companyCode, 10));
        } else {
            return ResponseEntity.badRequest().body("No company code found for admin");
        }
    }

    // Helper to get current user company code
    private String getCurrentUserCompanyCode() {
        String email = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication()
                .getName();
        return userRepository.findByEmail(email).map(com.example.camerabooking.model.User::getCompanyCode).orElse(null);
    }

    // --- Bookings ---
    @GetMapping("/bookings")
    public ResponseEntity<?> getAllBookings() {
        return ResponseEntity.ok(adminService.getAllBookings());
    }

    @GetMapping("/bookings/{id}")
    public ResponseEntity<?> getBooking(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(adminService.getBookingById(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/bookings/{id}/status")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long id, @RequestParam BookingStatus status) {
        try {
            return ResponseEntity.ok(adminService.updateBookingStatus(id, status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/bookings/{id}/assign")
    public ResponseEntity<?> assignPhotographer(@PathVariable Long id, @RequestParam Long photographerId) {
        try {
            return ResponseEntity.ok(adminService.assignPhotographer(id, photographerId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/bookings/{id}")
    public ResponseEntity<?> updateBooking(@PathVariable Long id, @RequestBody Booking booking) {
        try {
            return ResponseEntity.ok(adminService.updateBooking(id, booking));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/bookings/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable Long id) {
        try {
            adminService.deleteBooking(id);
            return ResponseEntity.ok("Booking deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // --- Photographers ---
    @GetMapping("/photographers")
    public ResponseEntity<?> getAllPhotographers() {
        return ResponseEntity.ok(adminService.getAllPhotographers());
    }

    @PostMapping("/photographers")
    public ResponseEntity<?> addPhotographer(@RequestBody Photographer photographer) {
        return ResponseEntity.ok(adminService.addPhotographer(photographer));
    }

    @PutMapping("/photographers/{id}/status")
    public ResponseEntity<?> togglePhotographerStatus(@PathVariable Long id, @RequestParam boolean active) {
        try {
            return ResponseEntity.ok(adminService.updatePhotographerStatus(id, active));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/photographers/{id}")
    public ResponseEntity<?> updatePhotographer(@PathVariable Long id, @RequestBody Photographer photographer) {
        try {
            return ResponseEntity.ok(adminService.updatePhotographer(id, photographer));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/photographers/{id}")
    public ResponseEntity<?> deletePhotographer(@PathVariable Long id) {
        try {
            adminService.deletePhotographer(id);
            return ResponseEntity.ok("Photographer deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
