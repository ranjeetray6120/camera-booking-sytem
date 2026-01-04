package com.example.camerabooking.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminStats {
    private long totalBookings;
    private long pendingBookings;
    private long approvedBookings;
    private long completedBookings;

    private long totalPhotographers;
    private long activePhotographers;

    // Future: Revenue, Stream Stats
}
