package com.example.camerabooking.config;

public class AppConstants {
    private AppConstants() {
        // Prevent instantiation
    }

    public static final String TOPIC_STREAM_PREFIX = "/topic/stream/";
    public static final String TOPIC_ROOM_PREFIX = "/topic/room/";

    public static final String ROLE_ADMIN = "ROLE_ADMIN";
    public static final String ROLE_PHOTOGRAPHER = "ROLE_PHOTOGRAPHER";
    public static final String ROLE_CUSTOMER = "ROLE_CUSTOMER";

    public static final String HEADER_AUTH = "Authorization";
    public static final String BEARER_PREFIX = "Bearer ";
}
