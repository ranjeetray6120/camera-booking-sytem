package com.example.camerabooking.impl;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.BookingStatus;
import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.BookingRepository;
import com.example.camerabooking.service.BookingService;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class BookingServiceImpl implements BookingService {

    @Autowired
    private com.example.camerabooking.service.UserService userService;

    @Autowired
    private com.example.camerabooking.service.EmailService emailService;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private com.example.camerabooking.service.NotificationService notificationService;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Autowired
    private com.example.camerabooking.service.ActivityService activityService;

    @Autowired
    private com.example.camerabooking.repository.UserRepository userRepository;

    private String getCurrentCompanyCode() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof User) {
            return ((User) principal).getCompanyCode();
        } else if (principal instanceof org.springframework.security.core.userdetails.UserDetails) {
            // Fallback: try to find user by username/email
            String email = ((org.springframework.security.core.userdetails.UserDetails) principal).getUsername();
            return userRepository.findByEmail(email).map(User::getCompanyCode).orElse(null);
        }
        return null;
    }

    @Override
    public List<Booking> getAllBookings() {
        String companyCode = getCurrentCompanyCode();
        log.info("Fetching all bookings for company: {}", companyCode);
        if (companyCode == null)
            return java.util.Collections.emptyList();
        return bookingRepository.findByCompanyCode(companyCode);
    }

    @Override
    public Optional<Booking> getBookingById(Long id) {
        log.info("Fetching booking with ID: {}", id);
        return bookingRepository.findById(id);
        // Note: Strict isolation might require ensuring the booking belongs to current
        // company
        // but explicit ID fetch sometimes crosses boundaries for valid use cases (or
        // assumes ID is unguessable)
    }

    @Override
    public Booking createBooking(Booking booking) {
        log.info("Creating new booking: {}", booking);

        // 0. Set Company Code
        // If booking is created by Admin, use their company code.
        // If public booking, it must come from the request/controller (which we default
        // to existing logic or passed in DTO).
        // For now, assuming companyCode is set or we default to context.
        if (booking.getCompanyCode() == null) {
            String ctxCompany = getCurrentCompanyCode();
            if (ctxCompany != null) {
                booking.setCompanyCode(ctxCompany);
            } else {
                // Public/External booking - Controller MUST have set it from URL/Header
                // If not, we have a problem.
                log.warn("Booking created without Company Code! This might fail if nullable=false.");
            }
        }

        // 1. Handle Customer ID (Auto-Register if missing)
        if (booking.getCustomerId() == null) {
            Optional<com.example.camerabooking.model.User> existingUser = userService
                    .findByEmail(booking.getCustomerEmail());

            if (existingUser.isPresent()) {
                booking.setCustomerId(existingUser.get().getId());
            } else {
                // Register new "Walk-in" Customer
                log.info("Customer email not found, registering new Walk-in user: {}", booking.getCustomerEmail());
                com.example.camerabooking.model.User newUser = new com.example.camerabooking.model.User();
                newUser.setName(booking.getCustomerName());
                newUser.setEmail(booking.getCustomerEmail());
                newUser.setMobileNumber(booking.getCustomerMobile());
                newUser.setRole(com.example.camerabooking.model.User.Role.CUSTOMER);
                newUser.setPassword(passwordEncoder.encode("Welcome123")); // Default password for walk-ins
                // Customer is global, but maybe link to this company initially?
                // newUser.setCompanyCode(booking.getCompanyCode()); // Optional: bind customer
                // to studio

                com.example.camerabooking.model.User savedUser = userService.registerUser(newUser);
                booking.setCustomerId(savedUser.getId());
            }
        }

        Booking savedBooking = bookingRepository.save(booking);

        // Send Email Confirmation (Async)
        if (savedBooking.getCustomerEmail() != null && !savedBooking.getCustomerEmail().isEmpty()) {
            try {
                emailService.sendBookingConfirmation(savedBooking.getCustomerEmail(), savedBooking.getCustomerName(),
                        savedBooking);
            } catch (Exception e) {
                log.error("Failed to send booking confirmation email", e);
            }
        }

        // Real-time Notification
        notificationService.sendNotification(
                savedBooking.getCustomerId(),
                "Booking Request Received!",
                "Your booking for " + savedBooking.getEventType() + " is under review.",
                com.example.camerabooking.model.Notification.NotificationType.INFO,
                "/my-bookings");

        // Notify Admins of this Studio
        notificationService.sendNotificationToRoleAndCompany(
                com.example.camerabooking.model.User.Role.ADMIN,
                savedBooking.getCompanyCode(), // Use saved booking's code
                "New Booking Request",
                "New booking from " + savedBooking.getCustomerName() + " for " + savedBooking.getEventType(),
                com.example.camerabooking.model.Notification.NotificationType.INFO,
                "/admin/bookings");

        // Log Activity
        try {
            String email = SecurityContextHolder.getContext().getAuthentication().getName();
            userRepository.findByEmail(email).ifPresent(u -> {
                activityService.logActivity(u, "Created new booking for " + savedBooking.getEventType(), "BOOKING");
            });
        } catch (Exception e) {
            log.warn("Activity logout failed for creation: {}", e.getMessage());
        }

        return savedBooking;
    }

    @Override
    public Booking updateBookingStatus(Long id, BookingStatus status) {
        Optional<Booking> optionalBooking = bookingRepository.findById(id);
        if (optionalBooking.isPresent()) {
            Booking booking = optionalBooking.get();
            booking.setStatus(status);
            log.info("Updating booking ID {} to status {}", id, status);
            Booking updatedBooking = bookingRepository.save(booking);

            // Send Email if Approved/Rejected
            if (booking.getCustomerEmail() != null) {
                try {
                    if (status == BookingStatus.APPROVED) {
                        emailService.sendBookingConfirmation(booking.getCustomerEmail(), booking.getCustomerName(),
                                updatedBooking);
                    } else if (status == BookingStatus.REJECTED) {
                        emailService.sendBookingRejection(booking.getCustomerEmail(), booking.getCustomerName(),
                                updatedBooking);
                    }
                } catch (Exception e) {
                    log.error("Failed to send booking status email", e);
                }
            }

            // Real-time Notification
            notificationService.sendNotification(
                    booking.getCustomerId(),
                    "Booking Update: " + status,
                    "Your booking for " + booking.getEventType() + " has been " + status.toString().toLowerCase() + ".",
                    status == BookingStatus.APPROVED
                            ? com.example.camerabooking.model.Notification.NotificationType.SUCCESS
                            : com.example.camerabooking.model.Notification.NotificationType.WARNING,
                    "/my-bookings");

            // Notify Admins of this Studio (Status Update)
            notificationService.sendNotificationToRoleAndCompany(
                    com.example.camerabooking.model.User.Role.ADMIN,
                    booking.getCompanyCode(),
                    "Booking Status Updated",
                    "Booking #" + id + " updated to " + status + " by " + booking.getCustomerName(),
                    com.example.camerabooking.model.Notification.NotificationType.INFO,
                    "/admin/bookings");

            // Log Activity
            try {
                String email = SecurityContextHolder.getContext().getAuthentication().getName();
                userRepository.findByEmail(email).ifPresent(u -> {
                    activityService.logActivity(u, "Booking #" + id + " status updated to " + status, "BOOKING");
                });
            } catch (Exception e) {
                log.warn("Activity logout failed for status update: {}", e.getMessage());
            }

            return updatedBooking;
        } else {
            log.warn("Booking ID {} not found", id);
            return null;
        }
    }

    @Override
    public void deleteBooking(Long id) {
        log.warn("Deleting booking with ID: {}", id);
        bookingRepository.deleteById(id);
    }

    @Override
    public List<Booking> getBookingsByUser(Long userId) {
        log.info("Fetching bookings for user ID: {}", userId);

        String userEmail = null;
        try {
            Optional<com.example.camerabooking.model.User> userOpt = userService.getUserById(userId);
            if (userOpt.isPresent()) {
                userEmail = userOpt.get().getEmail();
            } else {
                return java.util.Collections.emptyList();
            }
        } catch (Exception e) {
            log.error("Error resolving user email for ID {}", userId, e);
            return java.util.Collections.emptyList();
        }

        // Just fetch by email. If multiple companies, it finds all.
        // Since we are Single DB now, this is trivial.
        return bookingRepository.findByCustomerEmail(userEmail);
    }

    @Override
    public List<Booking> getBookingsByStatus(BookingStatus status) {
        String companyCode = getCurrentCompanyCode();
        log.info("Fetching bookings with status: {} for company: {}", status, companyCode);
        return bookingRepository.findByStatusAndCompanyCode(status, companyCode);
    }

}
