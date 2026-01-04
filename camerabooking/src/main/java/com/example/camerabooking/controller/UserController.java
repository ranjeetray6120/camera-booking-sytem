package com.example.camerabooking.controller;

import com.example.camerabooking.model.User;
import com.example.camerabooking.service.UserService;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class UserController {

    private static final Logger logger = LoggerFactory.getLogger(UserController.class);

    @Autowired
    private UserService userService;

    @Autowired
    private com.example.camerabooking.util.JwtUtil jwtUtil;

    @Autowired
    private com.example.camerabooking.service.CustomUserDetailsService userDetailsService;

    @Autowired
    private com.example.camerabooking.service.RefreshTokenService refreshTokenService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        try {
            // Public registration is ALWAYS for Customers in the Master DB
            user.setRole(com.example.camerabooking.model.User.Role.CUSTOMER);
            return ResponseEntity.ok(userService.registerUser(user));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("error", e.getMessage()));
        }
    }

    @GetMapping("/exists/{email}")
    public ResponseEntity<Boolean> existsByEmail(@PathVariable String email) {
        return ResponseEntity.ok(userService.existsByEmail(email));
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<Optional<User>> findByEmail(@PathVariable String email) {
        return ResponseEntity.ok(userService.findByEmail(email));
    }

    @GetMapping("/all")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Optional<User>> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Void> updateUserById(@PathVariable Long id, @RequestBody User user) {
        userService.updateUserById(id, user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        try {
            logger.info("Login attempt for email: {} with companyCode: {}", user.getEmail(), user.getCompanyCode());

            // No need to set Tenant Context anymore - Single DB

            User authenticatedUser = userService.authenticateUser(user);

            if (authenticatedUser != null) {
                logger.info("User {} authenticated successfully. Role: {}", authenticatedUser.getEmail(),
                        authenticatedUser.getRole());
                final org.springframework.security.core.userdetails.UserDetails userDetails = userDetailsService
                        .loadUserByUsername(authenticatedUser.getEmail());

                // Embed Company Code in JWT safely
                Map<String, Object> claims = new HashMap<>();
                if (authenticatedUser.getCompanyCode() != null) {
                    claims.put("companyCode", authenticatedUser.getCompanyCode());
                }

                final String jwt = jwtUtil.generateToken(claims, userDetails);
                logger.debug("JWT generated for user {}", authenticatedUser.getEmail());

                // Create Refresh Token
                com.example.camerabooking.model.RefreshToken refreshToken = refreshTokenService
                        .createRefreshToken(authenticatedUser.getId());

                Map<String, Object> response = new HashMap<>();
                response.put("userId", authenticatedUser.getId());
                response.put("email", authenticatedUser.getEmail());
                response.put("name", authenticatedUser.getName());
                response.put("role", authenticatedUser.getRole().name());
                response.put("companyCode", authenticatedUser.getCompanyCode());
                response.put("token", jwt);
                response.put("refreshToken", refreshToken.getToken());

                return ResponseEntity.ok(response);
            }

            logger.warn("Authentication failed for user: {}", user.getEmail());
            // If authentication fails
            Map<String, String> errorResponse = new HashMap<>();
            errorResponse.put("message", "Invalid email or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse);

        } catch (Exception e) {
            logger.error("Error during authentication for user {}: ", user.getEmail(), e);
            throw e; // Rethrow to let GlobalExceptionHandler handle it
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshToken(@RequestBody com.example.camerabooking.dto.TokenRefreshRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(com.example.camerabooking.model.RefreshToken::getUser)
                .map(user -> {
                    String token = jwtUtil.generateToken(user.getEmail());
                    return ResponseEntity
                            .ok(new com.example.camerabooking.dto.TokenRefreshResponse(token, requestRefreshToken));
                })
                .orElseThrow(() -> new com.example.camerabooking.exception.TokenRefreshException(requestRefreshToken,
                        "Refresh token is not in database!"));
    }

    // ✅ Step 1: Send OTP to email
    @PostMapping("/send-otp")
    public ResponseEntity<Map<String, String>> sendOtp(@RequestParam String email) {
        try {
            userService.sendResetPasswordEmail(email);
            return ResponseEntity.ok(Collections.singletonMap("message", "OTP sent to your email."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("error", e.getMessage()));
        }
    }

    // ✅ Step 2: Verify OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<Map<String, Object>> verifyOtp(@RequestParam String email, @RequestParam String otp) {
        boolean isValid = userService.verifyOtp(email, otp);
        Map<String, Object> response = new HashMap<>();
        response.put("valid", isValid);
        response.put("message", isValid ? "OTP verified" : "Invalid or expired OTP");
        return ResponseEntity.ok(response);
    }

    // ✅ Step 3: Reset password using OTP
    @PostMapping("/reset-password-with-otp")
    public ResponseEntity<Map<String, String>> resetPasswordWithOtp(
            @RequestParam String email,
            @RequestParam String otp,
            @RequestParam String newPassword) {

        try {
            userService.resetPasswordWithOtp(email, otp, newPassword);
            return ResponseEntity.ok(Collections.singletonMap("message", "Password reset successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Collections.singletonMap("error", e.getMessage()));
        }
    }

    @GetMapping("/admins")
    public ResponseEntity<List<User>> getAllAdmins() {
        return ResponseEntity.ok(userService.getAllAdmins());
    }

    @GetMapping("/customers")
    public ResponseEntity<List<User>> getAllCustomers() {
        return ResponseEntity.ok(userService.getAllCustomers());
    }
}
