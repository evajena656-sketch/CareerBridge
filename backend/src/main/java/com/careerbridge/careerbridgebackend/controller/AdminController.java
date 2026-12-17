package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Admin;
import com.careerbridge.careerbridgebackend.service.AdminService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admins")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    private boolean isAdmin(HttpSession session) {
        Object role = session.getAttribute("userRole");
        return role != null && "ADMIN".equalsIgnoreCase(role.toString());
    }

    @GetMapping
    public ResponseEntity<?> getAllAdmins(HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", "Admin access only"));
        }

        List<Admin> admins = adminService.getAllAdmins();

        List<Map<String, Object>> response = admins.stream()
                .map(admin -> Map.<String, Object>of(
                        "adminId", admin.getAdminId(),
                        "fullName", admin.getFullName(),
                        "email", admin.getEmail(),
                        "role", admin.getRole()
                ))
                .toList();

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<?> saveAdmin(
            @RequestBody Admin admin,
            HttpSession session) {

        if (!isAdmin(session)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("message", "Admin access only"));
        }

        try {
            Admin savedAdmin = adminService.saveAdmin(admin);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("message", "Admin created successfully"));

        } catch (RuntimeException exception) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", exception.getMessage()));
        }
    }
}