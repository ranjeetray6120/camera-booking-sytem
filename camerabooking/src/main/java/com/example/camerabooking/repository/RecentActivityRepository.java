package com.example.camerabooking.repository;

import com.example.camerabooking.model.RecentActivity;
import com.example.camerabooking.model.User;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecentActivityRepository extends JpaRepository<RecentActivity, Long> {
    List<RecentActivity> findByCompanyCodeOrderByCreatedAtDesc(String companyCode, Pageable pageable);

    List<RecentActivity> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);

    List<RecentActivity> findByUserRoleOrderByCreatedAtDesc(User.Role role, Pageable pageable);
}
