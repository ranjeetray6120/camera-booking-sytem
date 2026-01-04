package com.example.camerabooking.service;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.Payment;
import com.example.camerabooking.model.PaymentStatus;
import com.example.camerabooking.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;
import java.util.UUID;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    /**
     * Mock Payment processing. In real world, this would integrate with
     * Razorpay/Stripe.
     */
    public boolean processPayment(Booking booking, BigDecimal amount, String paymentMethod) {
        // Mock success
        System.out.println("Processing payment for Booking #" + booking.getId() + " Amount: " + amount);

        Payment payment = Payment.builder()
                .booking(booking)
                .amount(amount)
                .currency("INR")
                .paymentMethod(paymentMethod)
                .status(PaymentStatus.COMPLETED)
                .transactionId(UUID.randomUUID().toString())
                .paymentDate(new Date())
                .build();

        paymentRepository.save(payment);
        return true;
    }

    public String generatePaymentLink(Booking booking) {
        // Mock link
        return "https://payment.gateway.com/pay/" + booking.getId();
    }
}
