package com.example.camerabooking.dto;

import lombok.Data;

@Data
public class StudioRequest {
    private String name;
    private String companyCode;
    private String adminName;
    private String adminEmail;
    private String adminPassword;
    private String adminMobile;
}
