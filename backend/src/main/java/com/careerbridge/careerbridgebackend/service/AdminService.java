package com.careerbridge.careerbridgebackend.service;

import com.careerbridge.careerbridgebackend.entity.Admin;
import com.careerbridge.careerbridgebackend.repository.AdminRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminService(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }

    public Admin saveAdmin(Admin admin) {

        if (adminRepository.findByEmail(admin.getEmail()).isPresent()) {
            throw new RuntimeException("Admin email already registered!");
        }

        String encodedPassword =
                passwordEncoder.encode(admin.getPasswordHash());

        admin.setPasswordHash(encodedPassword);

        return adminRepository.save(admin);
    }
}