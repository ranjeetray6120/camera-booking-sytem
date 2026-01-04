package com.example.camerabooking.service;

import com.example.camerabooking.model.RecentActivity;
import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.RecentActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ActivityService {

    private final RecentActivityRepository activityRepository;

    public void logActivity(User user, String action, String type) {
        RecentActivity activity = RecentActivity.builder()
                .userId(user.getId())
                .userName(user.getName())
                .userRole(user.getRole())
                .companyCode(user.getCompanyCode())
                .action(action)
                .type(type)
                .build();
        activityRepository.save(activity);
    }

    public List<RecentActivity> getRecentActivitiesByCompany(String companyCode, int limit) {
        return activityRepository.findByCompanyCodeOrderByCreatedAtDesc(companyCode, PageRequest.of(0, limit));
    }

    public List<RecentActivity> getRecentActivitiesByUser(Long userId, int limit) {
        return activityRepository.findByUserIdOrderByCreatedAtDesc(userId, PageRequest.of(0, limit));
    }

    public List<RecentActivity> getRecentActivitiesByRole(User.Role role, int limit) {
        return activityRepository.findByUserRoleOrderByCreatedAtDesc(role, PageRequest.of(0, limit));
    }
}
