package com.example.camerabooking.impl;

import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.UserRepository;
import com.example.camerabooking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private com.example.camerabooking.service.EmailService emailService;

    @Override
    public User registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    @Override
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    @Override
    public void updateUserById(Long id, User user) {
        Optional<User> existingUser = userRepository.findById(id);
        existingUser.ifPresent(u -> {
            u.setName(user.getName());
            u.setEmail(user.getEmail());
            u.setRole(user.getRole());
            if (user.getPassword() != null && !user.getPassword().isEmpty()) {
                u.setPassword(passwordEncoder.encode(user.getPassword()));
            }
            userRepository.save(u);
        });
    }

    @Override
    public void deleteUserById(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public User authenticateUser(User user) {
        System.out.println("DEBUG: authenticateUser for " + user.getEmail());

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isEmpty()) {
            System.out.println("DEBUG: User NOT found in DB: " + user.getEmail());
            return null;
        }

        if (passwordEncoder.matches(user.getPassword(), existingUser.get().getPassword())) {
            System.out.println("DEBUG: Password matched for: " + user.getEmail());
            return existingUser.get();
        } else {
            System.out.println("DEBUG: Password MISMATCH for: " + user.getEmail());
            return null;
        }
    }

    @Override
    public void sendResetPasswordEmail(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            throw new RuntimeException("Email not found. Please register or check your email.");
        }

        User user = userOpt.get();

        // Generate 6-digit OTP
        String otp = String.valueOf(new Random().nextInt(900000) + 100000);
        user.setOtpCode(otp);
        user.setOtpExpiry(LocalDateTime.now().plusMinutes(5));
        userRepository.save(user);

        // Delegate to EmailService
        emailService.sendOtpEmail(email, user.getName(), otp);
    }

    @Override
    public boolean verifyOtp(String email, String otp) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            return user.getOtpCode() != null &&
                    user.getOtpCode().equals(otp) &&
                    user.getOtpExpiry() != null &&
                    user.getOtpExpiry().isAfter(LocalDateTime.now());
        }
        return false;
    }

    @Override
    public void resetPasswordWithOtp(String email, String otp, String newPassword) {
        if (!verifyOtp(email, otp)) {
            throw new RuntimeException("Invalid or Expired OTP");
        }
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setPassword(passwordEncoder.encode(newPassword));
            user.setOtpCode(null); // Clear OTP after use
            user.setOtpExpiry(null);
            userRepository.save(user);
        }
    }

    @Override
    public List<User> getAllAdmins() {
        return userRepository.findByRole(User.Role.ADMIN);
    }

    @Override
    public List<User> getAllCustomers() {
        return userRepository.findByRole(User.Role.CUSTOMER);
    }
}
