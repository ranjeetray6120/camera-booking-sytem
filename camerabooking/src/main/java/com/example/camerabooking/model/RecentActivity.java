package com.example.camerabooking.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.util.Date;

@Entity
@Table(name = "recent_activities")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecentActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String action;

    @Column(nullable = false)
    private String userName;

    private Long userId;

    @Enumerated(EnumType.STRING)
    private User.Role userRole;

    @Column(nullable = false)
    private String type; // e.g., BOOKING, STREAM, SYSTEM, USER

    @Column(name = "company_code")
    private String companyCode;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Date createdAt;
}
