package com.example.camerabooking.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "photographers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Photographer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String mobile;

    private String email;

    @Builder.Default
    @Column(nullable = false)
    private boolean active = true;

    @Column(name = "company_code", nullable = false)
    private String companyCode;

    // Can add list of bookings if bidirectional needed
}
