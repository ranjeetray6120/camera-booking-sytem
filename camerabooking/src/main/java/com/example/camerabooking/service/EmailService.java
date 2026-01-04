package com.example.camerabooking.service;

import com.example.camerabooking.model.Booking;

public interface EmailService {
    void sendOtpEmail(String to, String name, String otp);

    void sendBookingConfirmation(String to, String name, Booking booking);

    void sendBookingRejection(String to, String name, Booking booking);
}
