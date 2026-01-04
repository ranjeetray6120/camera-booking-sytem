package com.example.camerabooking.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DeveloperStats {
    private long totalStudios;
    private long activeStudios;
    private long inactiveStudios;
    private long totalCustomers; // Placeholder for now
}
