package com.example.camerabooking.config;

import com.example.camerabooking.service.BookingService;
import com.example.camerabooking.websocket.StreamWebSocketHandler;
import com.example.camerabooking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
@RequiredArgsConstructor
public class WebSocketConfig implements WebSocketConfigurer {
    private final SignalingSocketHandler signalingSocketHandler;
    private final BookingService bookingService;
    private final JwtHandshakeInterceptor jwtHandshakeInterceptor;

    @Bean
    public StreamWebSocketHandler streamWebSocketHandler() {
        return new StreamWebSocketHandler(bookingService);
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(signalingSocketHandler, "/signal")
                .addInterceptors(jwtHandshakeInterceptor)
                .setAllowedOrigins("*");

        registry.addHandler(streamWebSocketHandler(), "/ws")
                .addInterceptors(jwtHandshakeInterceptor)
                .setAllowedOrigins("*");
    }
}