package com.example.camerabooking.service;

import com.example.camerabooking.config.CustomUserDetails;
import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        System.out.println("DEBUG: loadUserByUsername for " + email);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("DEBUG: User not found!");
                    return new UsernameNotFoundException("User not found with email: " + email);
                });

        System.out.println("DEBUG: User found: " + user.getId());
        return new CustomUserDetails(user);
    }
}
