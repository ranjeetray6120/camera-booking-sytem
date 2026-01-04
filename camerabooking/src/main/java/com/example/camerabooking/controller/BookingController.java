package com.example.camerabooking.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.BookingStatus;
import com.example.camerabooking.service.BookingService;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@Slf4j
public class BookingController {

    private final BookingService bookingService;

    /**
     * Get all bookings (ADMIN only)
     */
    @GetMapping
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Booking>> getAllBookings() {
        log.info("Fetching all bookings");
        List<Booking> bookings = bookingService.getAllBookings();
        return ResponseEntity.ok(bookings);
    }

    /**
     * Get a booking by ID
     */
    @GetMapping("/{id}")
    @org.springframework.security.access.prepost.PreAuthorize("isAuthenticated()")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        log.info("Fetching booking with ID: {}", id);
        return bookingService.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get public booking details (For Viewers)
     */
    @GetMapping("/public/{id}")
    public ResponseEntity<java.util.Map<String, Object>> getPublicBookingDetails(@PathVariable Long id) {
        log.info("Fetching public booking details for ID: {}", id);
        return bookingService.getBookingById(id)
                .map(booking -> {
                    java.util.Map<String, Object> response = new java.util.HashMap<>();
                    response.put("id", booking.getId());
                    response.put("eventType", booking.getEventType());
                    response.put("customerName", booking.getCustomerName());
                    response.put("date", booking.getBookingDate());
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Create a new booking
     */
    @PostMapping
    @org.springframework.security.access.prepost.PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_CUSTOMER')")
    public ResponseEntity<Booking> createBooking(@RequestBody Booking booking) {
        log.info("Creating a new booking: {}", booking);
        Booking newBooking = bookingService.createBooking(booking);
        return ResponseEntity.ok(newBooking);
    }

    /**
     * Update booking status
     */
    @PatchMapping("/{id}/status")
    @org.springframework.security.access.prepost.PreAuthorize("hasAnyRole('ADMIN', 'PHOTOGRAPHER')")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long id, @RequestParam String status) {
        log.info("Updating status for booking ID: {} to {}", id, status);
        try {
            BookingStatus bookingStatus = BookingStatus.valueOf(status.toUpperCase());
            Booking updatedBooking = bookingService.updateBookingStatus(id, bookingStatus);
            return ResponseEntity.ok(updatedBooking);
        } catch (IllegalArgumentException e) {
            log.error("Invalid booking status: {}", status);
            return ResponseEntity.badRequest().body("Invalid booking status: " + status);
        }
    }

    /**
     * Delete a booking (ADMIN only)
     */
    @DeleteMapping("/{id}")
    @org.springframework.security.access.prepost.PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteBooking(@PathVariable Long id) {
        log.info("Deleting booking with ID: {}", id);
        bookingService.deleteBooking(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * Get all bookings for a specific user
     */
    @GetMapping("/user/{userId}")
    @org.springframework.security.access.prepost.PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Booking>> getBookingsByUser(@PathVariable Long userId) {
        log.info("Fetching bookings for user ID: {}", userId);
        List<Booking> userBookings = bookingService.getBookingsByUser(userId);
        return ResponseEntity.ok(userBookings);
    }

    /**
     * Get all bookings by status
     */
    @GetMapping("/status/{status}")
    @org.springframework.security.access.prepost.PreAuthorize("hasAnyRole('ADMIN', 'PHOTOGRAPHER')")
    public ResponseEntity<List<Booking>> getBookingsByStatus(@PathVariable BookingStatus status) {
        log.info("Fetching bookings with status: {}", status);
        List<Booking> statusBookings = bookingService.getBookingsByStatus(status);
        return ResponseEntity.ok(statusBookings);
    }
}