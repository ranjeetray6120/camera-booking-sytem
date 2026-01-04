package com.example.camerabooking.impl;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.service.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @org.springframework.beans.factory.annotation.Value("${spring.mail.username}")
    private String fromEmail;

    @Override
    @Async
    public void sendOtpEmail(String to, String name, String otp) {
        String subject = "🔐 Your OTP for Camera Booking Password Reset";
        String content = String.format(
                """
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; background-color: #f9f9f9;">
                            <h2 style="color: #333;">Password Reset Request</h2>
                            <p>Hi <strong>%s</strong>,</p>
                            <p>We received a request to reset your password. Use the OTP below to complete the process:</p>
                            <div style="text-align: center; margin: 20px 0;">
                                <span style="display: inline-block; font-size: 24px; font-weight: bold; color: #fff; background-color: #007bff; padding: 10px 20px; border-radius: 5px; letter-spacing: 2px;">%s</span>
                            </div>
                            <p>This OTP is valid for 10 minutes. Please do not share it with anyone.</p>
                            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                            <p style="font-size: 12px; color: #777;">If you did not request a password reset, please ignore this email.</p>
                        </div>
                        """,
                name, otp);
        sendHtmlEmail(to, subject, content);
    }

    @Override
    @Async
    public void sendBookingConfirmation(String to, String name, Booking booking) {
        String subject = "📸 Booking Confirmed: " + booking.getEventType();
        String content = String.format(
                """
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #28a745; border-radius: 10px; background-color: #f0fff4;">
                            <h2 style="color: #28a745;">Booking Confirmed! ✅</h2>
                            <p>Hi <strong>%s</strong>,</p>
                            <p>Your booking has been successfully confirmed. We are excited to capture your special moments!</p>
                            <div style="background-color: #fff; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 5px solid #28a745;">
                                <p><strong>📅 Date:</strong> %s</p>
                                <p><strong>📍 Location:</strong> %s</p>
                                <p><strong>💰 Total Amount:</strong> %s</p>
                                <p><strong>� Name:</strong> %s</p>
                            </div>
                            <p>We will contact you shortly with more details.</p>
                            <hr style="border: none; border-top: 1px solid #c3e6cb; margin: 20px 0;">
                            <p style="font-size: 12px; color: #777;">Thank you for choosing Camera Booking.</p>
                        </div>
                        """,
                name, booking.getBookingDate(), booking.getEventAddress(), booking.getTotalAmount(),
                booking.getCustomerName());
        sendHtmlEmail(to, subject, content);
    }

    @Override
    @Async
    public void sendBookingRejection(String to, String name, Booking booking) {
        String subject = "❌ Booking Update: " + booking.getEventType();
        String content = String.format(
                """
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #dc3545; border-radius: 10px; background-color: #fff5f5;">
                            <h2 style="color: #dc3545;">Booking Request Declined</h2>
                            <p>Hi <strong>%s</strong>,</p>
                            <p>We regret to inform you that your booking request for <strong>%s</strong> has been declined.</p>
                            <div style="background-color: #fff; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 5px solid #dc3545;">
                                <p><strong>📅 Date:</strong> %s</p>
                                <p><strong>📍 Location:</strong> %s</p>
                                <p><strong>� Name:</strong> %s</p>
                            </div>
                            <p>This may be due to unavailability of photographers or venue constraints on the selected date.</p>
                            <p>Please feel free to try booking for a different date or contact us for more information.</p>
                            <hr style="border: none; border-top: 1px solid #f5c6cb; margin: 20px 0;">
                            <p style="font-size: 12px; color: #777;">Camera Booking Info Team</p>
                        </div>
                        """,
                name, booking.getEventType(), booking.getBookingDate(), booking.getEventAddress(),
                booking.getCustomerName());
        sendHtmlEmail(to, subject, content);
    }

    private void sendHtmlEmail(String to, String subject, String htmlContent) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true); // true = HTML
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send email: " + e.getMessage());
        }
    }
}
