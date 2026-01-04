package com.example.camerabooking.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "companies")
@Data
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String companyCode;

    @Column(nullable = false)
    private String dbUrl;

    @Column(nullable = false)
    private String dbUsername;

    @Column(nullable = false)
    private String dbPassword;

    @Column(nullable = false)
    private String adminEmail; // Store admin email for reference

    @Column(nullable = false)
    private boolean active = true;

    private Double rating;
    private String location;
    private String tags; // Comma separated tags
}
