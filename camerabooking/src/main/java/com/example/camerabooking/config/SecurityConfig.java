package com.example.camerabooking.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.cors.CorsConfigurationSource;

import java.util.List;
import java.util.logging.Logger;

@Configuration
@EnableWebSecurity
@org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity
public class SecurityConfig {

        private static final Logger LOGGER = Logger.getLogger(SecurityConfig.class.getName());

        @org.springframework.beans.factory.annotation.Autowired
        private JwtAuthenticationFilter jwtAuthFilter;

        @org.springframework.beans.factory.annotation.Autowired
        private RateLimitFilter rateLimitFilter;

        @org.springframework.beans.factory.annotation.Value("${app.cors.allowed-origins:http://localhost:5173}")
        private String[] allowedOrigins;

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
                LOGGER.info("Configuring security...");

                http
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                                .csrf(csrf -> csrf.disable()) // CSRF disabled because we use Stateless JWT Auth (risk
                                                              // reduced)
                                .authorizeHttpRequests(auth -> auth
                                                .requestMatchers("/api/auth/**", "/api/users/**").permitAll()
                                                // Chat Rooms specific endpoints - Public read access might be desired
                                                // but review if sensitive
                                                .requestMatchers("/api/chat-rooms/**", "/api/chat/history/**",
                                                                "/api/webrtc/**")
                                                .permitAll()
                                                // Public booking details for viewers
                                                .requestMatchers("/api/bookings/public/**").permitAll()
                                                // Public Studio List
                                                .requestMatchers("/api/public/studios").permitAll()
                                                // Secured endpoints
                                                .requestMatchers("/api/bookings/**").authenticated()
                                                .requestMatchers("/api/developer/**").authenticated()
                                                .requestMatchers("/api/admin/**").authenticated()
                                                .requestMatchers("/api/photographer/**").authenticated()
                                                // WebSocket endpoints
                                                .requestMatchers("/ws/**", "/signal/**", "/chat/**").permitAll()
                                                // Static resources
                                                .requestMatchers("/viewer.html", "/static/**", "/public/**",
                                                                "/resources/**")
                                                .permitAll()
                                                // Swagger / Actuator
                                                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                                                .requestMatchers("/actuator/**").permitAll()
                                                .anyRequest().authenticated())
                                .addFilterBefore(rateLimitFilter,
                                                org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class)
                                .addFilterBefore(jwtAuthFilter,
                                                org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class)
                                .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

                return http.build();
        }

        @Bean
        public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration)
                        throws Exception {
                return authenticationConfiguration.getAuthenticationManager();
        }

        @Bean
        public PasswordEncoder passwordEncoder() {
                return new BCryptPasswordEncoder();
        }

        @Bean
        public CorsConfigurationSource corsConfigurationSource() {
                CorsConfiguration configuration = new CorsConfiguration();

                configuration.setAllowedOrigins(List.of(allowedOrigins));
                configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
                configuration.setAllowedHeaders(List.of("*"));
                configuration.setExposedHeaders(List.of("Authorization", "Access-Control-Allow-Origin"));
                configuration.setAllowCredentials(true);

                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
                source.registerCorsConfiguration("/**", configuration);
                return source;
        }
}
