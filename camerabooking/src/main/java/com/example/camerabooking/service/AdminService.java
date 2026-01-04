package com.example.camerabooking.service;

import com.example.camerabooking.dto.AdminStats;
import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.BookingStatus;
import com.example.camerabooking.model.Photographer;
import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.BookingRepository;
import com.example.camerabooking.repository.PhotographerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.camerabooking.dto.AnalyticsDTO;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AdminService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PhotographerRepository photographerRepository;

    @Autowired
    private com.example.camerabooking.service.ActivityService activityService;

    @Autowired
    private com.example.camerabooking.repository.UserRepository userRepository;

    @Autowired
    private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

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

    public AdminStats getDashboardStats() {
        String companyCode = getCurrentCompanyCode();
        if (companyCode == null)
            return AdminStats.builder().build();

        return AdminStats.builder()
                .totalBookings(bookingRepository.countByCompanyCode(companyCode))
                .pendingBookings(bookingRepository.countByStatusAndCompanyCode(BookingStatus.PENDING, companyCode))
                .approvedBookings(bookingRepository.countByStatusAndCompanyCode(BookingStatus.APPROVED, companyCode))
                .completedBookings(
                        bookingRepository.findByStatusAndCompanyCode(BookingStatus.COMPLETED, companyCode).size())
                .totalPhotographers(photographerRepository.findByCompanyCode(companyCode).size()) // countBy not
                                                                                                  // strictly needed if
                                                                                                  // small list
                .activePhotographers(photographerRepository.findByActiveTrueAndCompanyCode(companyCode).size())
                .build();
    }

    // --- Booking Management ---
    public List<Booking> getAllBookings() {
        String companyCode = getCurrentCompanyCode();
        return bookingRepository.findByCompanyCode(companyCode);
    }

    public Booking getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
        // Optional: Validate booking.companyCode matches getCurrentCompanyCode() for
        // strict security
        return booking;
    }

    public Booking updateBookingStatus(Long id, BookingStatus status) {
        Booking booking = getBookingById(id);
        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Booking assignPhotographer(Long bookingId, Long photographerId) {
        Booking booking = getBookingById(bookingId);
        Photographer photographer = photographerRepository.findById(photographerId)
                .orElseThrow(() -> new RuntimeException("Photographer not found"));

        booking.setPhotographer(photographer);
        booking.setStatus(BookingStatus.APPROVED);
        return bookingRepository.save(booking);
    }

    public Booking updateBooking(Long id, Booking bookingDetails) {
        Booking booking = getBookingById(id);
        booking.setCustomerName(bookingDetails.getCustomerName());
        booking.setCustomerEmail(bookingDetails.getCustomerEmail());
        booking.setCustomerMobile(bookingDetails.getCustomerMobile());
        booking.setBookingDate(bookingDetails.getBookingDate());
        booking.setEventType(bookingDetails.getEventType());
        booking.setEventAddress(bookingDetails.getEventAddress());
        booking.setNotes(bookingDetails.getNotes());
        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id) {
        Booking booking = getBookingById(id);
        bookingRepository.delete(booking);
    }

    public Booking createBooking(Booking booking) {
        if (booking.getStatus() == null) {
            booking.setStatus(BookingStatus.APPROVED);
        }
        if (booking.getCompanyCode() == null) {
            booking.setCompanyCode(getCurrentCompanyCode());
        }
        return bookingRepository.save(booking);
    }

    // --- Photographer Management ---
    public List<Photographer> getAllPhotographers() {
        return photographerRepository.findByCompanyCode(getCurrentCompanyCode());
    }

    public Photographer addPhotographer(Photographer photographer) {
        String companyCode = getCurrentCompanyCode();
        photographer.setCompanyCode(companyCode);

        // 1. Create Photographer Entity
        Photographer savedPhotographer = photographerRepository.save(photographer);

        // 2. Create User Entity (Login Creds)
        try {
            // Check existence
            if (userRepository.findByEmail(photographer.getEmail() != null ? photographer.getEmail()
                    : photographer.getMobile() + "@studio.com").isEmpty()) {

                com.example.camerabooking.model.User user = new com.example.camerabooking.model.User();
                user.setName(photographer.getName());
                user.setEmail(photographer.getEmail() != null ? photographer.getEmail()
                        : photographer.getMobile() + "@studio.com");
                user.setMobileNumber(photographer.getMobile());
                user.setPassword(passwordEncoder.encode("password")); // Default password
                user.setRole(com.example.camerabooking.model.User.Role.PHOTOGRAPHER);
                user.setCompanyCode(companyCode);

                userRepository.save(user);

                // Log Activity
                com.example.camerabooking.model.User currentUser = userRepository.findByEmail(
                        org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication()
                                .getName())
                        .orElse(null);
                if (currentUser != null) {
                    activityService.logActivity(currentUser, "Added new photographer: " + photographer.getName(),
                            "USER");
                }
            }
        } catch (Exception e) {
            System.err.println("Failed to create user for photographer: " + e.getMessage());
        }

        return savedPhotographer;
    }

    public Photographer updatePhotographerStatus(Long id, boolean active) {
        Photographer photographer = photographerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Photographer not found"));
        photographer.setActive(active);
        return photographerRepository.save(photographer);
    }

    public Photographer updatePhotographer(Long id, Photographer details) {
        Photographer photographer = photographerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Photographer not found"));
        photographer.setName(details.getName());
        photographer.setEmail(details.getEmail());
        photographer.setMobile(details.getMobile());
        photographer.setActive(details.isActive());
        return photographerRepository.save(photographer);
    }

    public void deletePhotographer(Long id) {
        Photographer photographer = photographerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Photographer not found"));
        photographerRepository.delete(photographer);
    }

    public AnalyticsDTO getAnalytics() {
        String companyCode = getCurrentCompanyCode();
        if (companyCode == null)
            return AnalyticsDTO.builder().build();

        List<AnalyticsDTO.ChartData> growth = bookingRepository.getBookingGrowth(companyCode).stream()
                .map(obj -> new AnalyticsDTO.ChartData(obj[0].toString(), (Long) obj[1]))
                .collect(Collectors.toList());

        List<AnalyticsDTO.PieChartData> distribution = bookingRepository.getEventDistribution(companyCode).stream()
                .map(obj -> new AnalyticsDTO.PieChartData(obj[0].toString(), (Long) obj[1]))
                .collect(Collectors.toList());

        // Simple activity for now
        List<AnalyticsDTO.ChartData> activity = List.of(
                new AnalyticsDTO.ChartData("Web", (long) growth.size()),
                new AnalyticsDTO.ChartData("App", (long) (growth.size() * 1.5)));

        return AnalyticsDTO.builder()
                .bookingGrowth(growth)
                .eventDistribution(distribution)
                .studioActivity(activity)
                .build();
    }
}
