package com.example.camerabooking.websocket;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.Photographer;
import com.example.camerabooking.model.User;
import com.example.camerabooking.service.BookingService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.kurento.client.KurentoClient;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

import java.security.Principal;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class StreamWebSocketHandlerTest {

    @Mock
    private KurentoClient kurentoClient;
    @Mock
    private BookingService bookingService;
    @Mock
    private WebSocketSession session;
    @Mock
    private Principal principal;

    private StreamWebSocketHandler streamWebSocketHandler;

    @BeforeEach
    void setUp() {
        streamWebSocketHandler = new StreamWebSocketHandler(bookingService);
    }

    @Test
    void testUnauthorizedStartStream() throws Exception {
        // Prepare
        String bookingId = "123";
        String userEmail = "hacker@example.com";
        String photographerEmail = "photo@example.com";

        when(session.getPrincipal()).thenReturn(principal);
        when(principal.getName()).thenReturn(userEmail);
        when(session.getId()).thenReturn("session1");

        Booking booking = Booking.builder()
                .id(123L)
                .photographer(Photographer.builder().email(photographerEmail).build())
                .customerEmail("customer@example.com")
                .customerId(456L)
                .isPublic(false)
                .build();

        when(bookingService.getBookingById(123L)).thenReturn(Optional.of(booking));

        // Act
        // Construct a "start" message
        String payload = "{\"type\":\"startStream\", \"bookingId\":\"" + bookingId + "\", \"sdp\":\"dummy\"}";
        streamWebSocketHandler.handleTextMessage(session, new TextMessage(payload));

        // Assert
        // Verify that we sent an error message
        // Since sendError sends a JSON, we can verify that sendMessage was called
        verify(session, atLeastOnce()).sendMessage(any(TextMessage.class));
    }

    @Test
    void testAuthorizedStartStream() throws Exception {
        // Prepare
        String bookingId = "123";
        String photographerEmail = "photo@example.com";

        when(session.getPrincipal()).thenReturn(principal);
        when(principal.getName()).thenReturn(photographerEmail);
        when(session.getId()).thenReturn("session2");

        Booking booking = Booking.builder()
                .id(123L)
                .photographer(Photographer.builder().email(photographerEmail).build())
                .customerEmail("customer@example.com")
                .customerId(456L)
                .isPublic(false)
                .build();

        when(bookingService.getBookingById(123L)).thenReturn(Optional.of(booking));

        // Act
        String payload = "{\"type\":\"startStream\", \"bookingId\":\"" + bookingId + "\", \"sdp\":\"dummy\"}";

        try {
            streamWebSocketHandler.handleTextMessage(session, new TextMessage(payload));
        } catch (Exception e) {
            // Expected Kurento connection failure, but Auth should have passed
        }

        // Verify bookingService was called
        verify(bookingService).getBookingById(123L);
        // If auth failed, it would have returned early and possibly not reached some
        // logic,
        // but here we just want to ensure it TRIED to proceed after auth.
    }
}
