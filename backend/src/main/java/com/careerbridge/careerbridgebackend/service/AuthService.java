package com.careerbridge.careerbridgebackend.service;

import com.careerbridge.careerbridgebackend.entity.Student;
import com.careerbridge.careerbridgebackend.entity.Admin;
import com.careerbridge.careerbridgebackend.repository.StudentRepository;
import com.careerbridge.careerbridgebackend.repository.AdminRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private final StudentRepository studentRepository;
    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            StudentRepository studentRepository,
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        this.studentRepository = studentRepository;
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String login(String email, String password, String selectedRole) {

        if ("student".equalsIgnoreCase(selectedRole)) {

            Student student = studentRepository.findByEmail(email)
                    .orElseThrow(() ->
                            new RuntimeException("Student account not found"));

            if (!passwordEncoder.matches(password, student.getPasswordHash())) {
                throw new RuntimeException("Invalid email or password");
            }

            return "STUDENT";

        } else if ("admin".equalsIgnoreCase(selectedRole)) {

            Admin admin = adminRepository.findByEmail(email)
                    .orElseThrow(() ->
                            new RuntimeException("Admin account not found"));

            if (!passwordEncoder.matches(password, admin.getPasswordHash())) {
                throw new RuntimeException("Invalid email or password");
            }

            return "ADMIN";
        }

        throw new RuntimeException("Invalid role selected");
    }
}