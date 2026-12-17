package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Student;
import com.careerbridge.careerbridgebackend.service.AuthService;
import com.careerbridge.careerbridgebackend.service.StudentService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class AuthController {

    private final AuthService authService;
    private final StudentService studentService;

    public AuthController(
            AuthService authService,
            StudentService studentService) {

        this.authService = authService;
        this.studentService = studentService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody Map<String, Object> request) {

        try {
            String name = String.valueOf(
                    request.getOrDefault("fullName", "")).trim();

            String email = String.valueOf(
                    request.getOrDefault("email", "")).trim();

            String password = String.valueOf(
                    request.getOrDefault("password", ""));

            String course = String.valueOf(
                    request.getOrDefault("course", "")).trim();

            String graduationYearValue = String.valueOf(
                    request.getOrDefault("graduationYear", "")).trim();

            if (name.isBlank() || email.isBlank()
                    || password.isBlank() || course.isBlank()
                    || graduationYearValue.isBlank()) {

                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message",
                            "All required fields must be filled"
                        ));
            }

            if (password.length() < 8) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message",
                            "Password must be at least 8 characters"
                        ));
            }

            int graduationYear;

            try {
                graduationYear = Integer.parseInt(graduationYearValue);
            } catch (NumberFormatException exception) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                            "message",
                            "Invalid graduation year"
                        ));
            }

            Student student = new Student();
            student.setFullName(name);
            student.setEmail(email);
            student.setPasswordHash(password);
            student.setCourse(course);
            student.setGraduationYear(graduationYear);

            studentService.saveStudent(student);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of(
                        "message",
                        "Student registered successfully"
                    ));

        } catch (RuntimeException exception) {

            return ResponseEntity.badRequest()
                    .body(Map.of(
                        "message",
                        exception.getMessage()
                    ));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request,
            HttpSession session) {

        try {
            String email = request.get("email");
            String password = request.get("password");
            String role = request.get("role");

            if (email == null || password == null || role == null
                    || email.isBlank() || password.isBlank()
                    || role.isBlank()) {

                return ResponseEntity.badRequest()
                        .body(Map.of("message", "All fields are required"));
            }

            String verifiedRole =
                    authService.login(email, password, role);

            session.setAttribute("userRole", verifiedRole);
            session.setAttribute("userEmail", email);

            return ResponseEntity.ok(Map.of(
                    "message", "Login successful",
                    "role", verifiedRole
            ));

        } catch (RuntimeException exception) {

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", exception.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpSession session) {

        Object role = session.getAttribute("userRole");
        Object email = session.getAttribute("userEmail");

        if (role == null || email == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Please login first"));
        }

        return ResponseEntity.ok(Map.of(
                "role", role,
                "email", email
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {

        session.invalidate();

        return ResponseEntity.ok(Map.of(
                "message", "Logged out successfully"
        ));
    }
}