package com.example.camerabooking.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsDTO {
    private List<ChartData> bookingGrowth;
    private List<PieChartData> eventDistribution;
    private List<ChartData> studioActivity;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class ChartData {
        private String label;
        private Long value;
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class PieChartData {
        private String name;
        private Long value;
    }
}
