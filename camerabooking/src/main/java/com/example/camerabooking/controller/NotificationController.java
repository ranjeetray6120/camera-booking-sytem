package com.example.camerabooking.controller;

import com.example.camerabooking.model.Notification;
import com.example.camerabooking.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Notification>> getNotifications(@PathVariable Long userId) {
        return ResponseEntity.ok(notificationService.getNotificationsForUser(userId));
    }

    @GetMapping("/user/{userId}/unread")
    public ResponseEntity<List<Notification>> getUnreadNotifications(@PathVariable Long userId) {
        return ResponseEntity.ok(notificationService.getUnreadNotificationsForUser(userId));
    }

    @PostMapping("/{id}/read")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/user/{userId}/read-all")
    public ResponseEntity<Void> markAllAsRead(@PathVariable Long userId) {
        notificationService.markAllAsRead(userId);
        return ResponseEntity.ok().build();
    }

    // Test Endpoint: Send to Role + Company
    @PostMapping("/send-test/role/{role}/company/{companyCode}")
    public ResponseEntity<Void> sendTestNotificationToRoleAndCompany(
            @PathVariable com.example.camerabooking.model.User.Role role,
            @PathVariable String companyCode,
            @RequestParam String title,
            @RequestParam String message) {
        notificationService.sendNotificationToRoleAndCompany(role, companyCode, title, message,
                com.example.camerabooking.model.Notification.NotificationType.INFO, "/dashboard");
        return ResponseEntity.ok().build();
    }
}
