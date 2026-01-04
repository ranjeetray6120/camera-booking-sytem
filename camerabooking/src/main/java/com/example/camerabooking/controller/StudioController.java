package com.example.camerabooking.controller;

import com.example.camerabooking.model.Company;
import com.example.camerabooking.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/public/studios")
@RequiredArgsConstructor
@Slf4j
public class StudioController {

    private final CompanyRepository companyRepository;

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllStudios() {
        log.info("Fetching all active studios");
        List<Company> companies = companyRepository.findAll();

        // Map to simple response to avoid exposing sensitive DB creds
        List<Map<String, Object>> response = companies.stream()
                .filter(Company::isActive)
                .map(c -> {
                    Map<String, Object> map = new java.util.HashMap<>();
                    map.put("id", c.getId());
                    map.put("name", c.getName());
                    map.put("companyCode", c.getCompanyCode());
                    map.put("adminEmail", c.getAdminEmail());
                    map.put("rating", c.getRating() != null ? c.getRating() : 4.9);
                    map.put("location", c.getLocation() != null ? c.getLocation() : "Downtown");
                    map.put("tags", c.getTags() != null ? c.getTags().split(",")
                            : new String[] { "4K Video", "AC", "Vocal Booth" });
                    return map;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }
}
