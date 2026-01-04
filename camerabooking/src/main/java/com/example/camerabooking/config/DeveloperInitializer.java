package com.example.camerabooking.config;

import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DeveloperInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        String email = "developer@camera.com";

        if (!userRepository.existsByEmail(email)) {
            User developer = new User();
            developer.setName("Camera Developer");
            developer.setEmail(email);
            developer.setPassword(passwordEncoder.encode("password")); // Default password
            developer.setRole(User.Role.DEVELOPER);
            developer.setMobileNumber("8084167515"); // Dummy number

            userRepository.save(developer);
            System.out.println("✅ Default Developer Account Created: " + email);
        } else {
            System.out.println("ℹ️ Developer Account already exists.");
        }
    }
}
