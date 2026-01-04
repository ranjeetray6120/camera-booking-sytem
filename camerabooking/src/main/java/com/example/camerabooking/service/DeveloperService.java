package com.example.camerabooking.service;

import com.example.camerabooking.dto.StudioRequest;
import com.example.camerabooking.model.Company;
import com.example.camerabooking.model.User;
import com.example.camerabooking.repository.CompanyRepository;
import com.example.camerabooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DeveloperService {

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<Company> getAllStudios() {
        return companyRepository.findAll();
    }

    public com.example.camerabooking.dto.DeveloperStats getStats() {
        long total = companyRepository.count();
        long active = companyRepository.findAll().stream().filter(Company::isActive).count();

        return com.example.camerabooking.dto.DeveloperStats.builder()
                .totalStudios(total)
                .activeStudios(active)
                .inactiveStudios(total - active)
                .totalCustomers(userRepository.count())
                .build();
    }

    public void toggleStudioStatus(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Studio not found"));
        company.setActive(!company.isActive());
        companyRepository.save(company);
    }

    @Transactional
    public void createStudio(StudioRequest request) {
        // 1. Validate if company code exists
        if (companyRepository.findByCompanyCode(request.getCompanyCode()).isPresent()) {
            throw new RuntimeException("Studio Code already exists!");
        }

        // 2. Validate if admin email already exists
        if (userRepository.existsByEmail(request.getAdminEmail())) {
            throw new RuntimeException("Admin Email already registered in the system!");
        }

        // 3. Create Company Entity
        Company company = new Company();
        company.setName(request.getName());
        company.setCompanyCode(request.getCompanyCode());
        company.setDbUrl("LOCAL"); // No longer used, but kept for not breaking entity validation if any
        company.setDbUsername("LOCAL");
        company.setDbPassword("LOCAL");
        company.setAdminEmail(request.getAdminEmail());

        companyRepository.save(company);

        // 4. Create Admin User for this Company
        User tenantAdmin = new User();
        tenantAdmin.setName(request.getAdminName());
        tenantAdmin.setEmail(request.getAdminEmail());
        tenantAdmin.setPassword(passwordEncoder.encode(request.getAdminPassword()));
        tenantAdmin.setRole(User.Role.ADMIN);
        tenantAdmin.setMobileNumber(request.getAdminMobile());
        tenantAdmin.setCompanyCode(request.getCompanyCode());

        userRepository.save(tenantAdmin);
    }

    @Transactional
    public void deleteStudio(Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Studio not found"));

        // Delete Admin and associated data?
        // For now, simpler delete. In production we might want to cascade or soft
        // delete.
        companyRepository.delete(company);
    }
}
