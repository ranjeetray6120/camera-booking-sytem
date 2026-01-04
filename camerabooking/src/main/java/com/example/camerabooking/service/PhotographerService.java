package com.example.camerabooking.service;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.Photographer;
import com.example.camerabooking.repository.BookingRepository;
import com.example.camerabooking.repository.PhotographerRepository;
import com.example.camerabooking.repository.UserRepository;
import com.example.camerabooking.model.User;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class PhotographerService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PhotographerRepository photographerRepository;

    @Autowired
    private UserRepository userRepository;

    private String getCurrentCompanyCode() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (principal instanceof User) {
            return ((User) principal).getCompanyCode();
        } else if (principal instanceof org.springframework.security.core.userdetails.UserDetails) {
            String email = ((org.springframework.security.core.userdetails.UserDetails) principal).getUsername();
            return userRepository.findByEmail(email).map(User::getCompanyCode).orElse(null);
        }
        return null;
    }

    public List<Booking> getAssignedBookings(String userEmail) {
        String companyCode = getCurrentCompanyCode();

        // Find photographer profile for this specific user/email in this specific
        // company
        Photographer photographer = photographerRepository.findByEmailAndCompanyCode(userEmail, companyCode)
                .orElseThrow(() -> new RuntimeException("Photographer profile not found for email: " + userEmail));

        // Direct fetch
        return bookingRepository.findByPhotographer(photographer);
    }

    public void updateStreamStatus(Long bookingId, boolean isLive) {
        // Placeholder for stream logic
    }
}
