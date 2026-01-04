package com.example.camerabooking.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/webrtc")
public class WebRtcConfigController {

    @Value("${app.webrtc.stun.server}")
    private String stunServer;

    @Value("${app.webrtc.turn.server}")
    private String turnServer;

    @Value("${app.webrtc.turn.username}")
    private String turnUsername;

    @Value("${app.webrtc.turn.credential}")
    private String turnCredential;

    @GetMapping("/config")
    public ResponseEntity<Map<String, Object>> getWebRtcConfig() {
        Map<String, Object> config = new HashMap<>();
        List<Map<String, String>> iceServers = new ArrayList<>();

        // Add STUN server
        if (stunServer != null && !stunServer.isEmpty()) {
            Map<String, String> stun = new HashMap<>();
            stun.put("urls", stunServer);
            iceServers.add(stun);
        }

        // Add TURN server if configured
        if (turnServer != null && !turnServer.isEmpty()) {
            Map<String, String> turn = new HashMap<>();
            turn.put("urls", turnServer);
            turn.put("username", turnUsername);
            turn.put("credential", turnCredential);
            iceServers.add(turn);
        }

        config.put("iceServers", iceServers);
        return ResponseEntity.ok(config);
    }
}
