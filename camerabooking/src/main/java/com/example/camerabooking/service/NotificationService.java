package com.example.camerabooking.service;

import com.example.camerabooking.model.Notification;
import com.example.camerabooking.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final com.example.camerabooking.repository.UserRepository userRepository;

    public void sendNotification(Long userId, String title, String message, Notification.NotificationType type,
            String link) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setLink(link);

        notificationRepository.save(notification);

        // Push via WebSocket
        // Destination: /topic/notifications/{userId}
        messagingTemplate.convertAndSend("/topic/notifications/" + userId, notification);
        messagingTemplate.convertAndSend("/topic/notifications/" + userId, notification);
        log.info("Notification pushed to user {}: {}", userId, title);
    }

    public void sendNotificationToRoleAndCompany(com.example.camerabooking.model.User.Role role, String companyCode,
            String title, String message, Notification.NotificationType type, String link) {
        List<com.example.camerabooking.model.User> users = userRepository.findByRoleAndCompanyCode(role, companyCode);
        log.info("Sending notification to {} users with role {} in company {}", users.size(), role, companyCode);
        for (com.example.camerabooking.model.User user : users) {
            sendNotification(user.getId(), title, message, type, link);
        }
    }

    public void broadcastLiveAlert(String companyCode, String title, String message, String link) {
        // Find all users in company to notify them about live stream
        List<com.example.camerabooking.model.User> users = userRepository.findByCompanyCode(companyCode);
        log.info("Broadcasting LIVE alert to {} users in company {}", users.size(), companyCode);
        for (com.example.camerabooking.model.User user : users) {
            sendNotification(user.getId(), title, message, Notification.NotificationType.LIVE, link);
        }
    }

    public List<Notification> getNotificationsForUser(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<Notification> getUnreadNotificationsForUser(Long userId) {
        return notificationRepository.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId);
    }

    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }

    public void markAllAsRead(Long userId) {
        List<Notification> unread = notificationRepository.findByUserIdAndIsReadFalseOrderByCreatedAtDesc(userId);
        unread.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(unread);
    }
}
