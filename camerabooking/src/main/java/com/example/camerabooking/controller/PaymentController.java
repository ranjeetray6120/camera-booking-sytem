package com.example.camerabooking.controller;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.service.BookingService;
import com.example.camerabooking.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;
    private final BookingService bookingService;

    @PostMapping("/create-link/{bookingId}")
    public ResponseEntity<?> createPaymentLink(@PathVariable Long bookingId) {
        Optional<Booking> booking = bookingService.getBookingById(bookingId);
        if (booking.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        String link = paymentService.generatePaymentLink(booking.get());
        return ResponseEntity.ok(Map.of("paymentLink", link));
    }

    // Webhook or Callback placeholder
    @PostMapping("/callback")
    public ResponseEntity<?> paymentCallback(@RequestBody Map<String, Object> payload) {
        return ResponseEntity.ok("Payment Processed");
    }
}
