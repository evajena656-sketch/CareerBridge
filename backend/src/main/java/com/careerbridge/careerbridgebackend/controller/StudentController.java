package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Student;
import com.careerbridge.careerbridgebackend.service.StudentService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<?> getAllStudents() {
        return ResponseEntity.ok(
                studentService.getAllStudents().stream()
                        .map(this::profileResponse)
                        .toList()
        );
    }

    @PostMapping
    public ResponseEntity<?> saveStudent(@RequestBody Student student) {
        try {
            Student saved = studentService.saveStudent(student);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(profileResponse(saved));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(HttpSession session) {

        String email = getStudentEmail(session);

        if (email == null) {
            return unauthorized();
        }

        try {
            return ResponseEntity.ok(
                    profileResponse(studentService.getStudentByEmail(email))
            );

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @RequestBody Student updatedData,
            HttpSession session) {

        String email = getStudentEmail(session);

        if (email == null) {
            return unauthorized();
        }

        try {
            Student updated =
                    studentService.updateProfile(email, updatedData);

            return ResponseEntity.ok(profileResponse(updated));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    private String getStudentEmail(HttpSession session) {

        Object role = session.getAttribute("userRole");
        Object email = session.getAttribute("userEmail");

        if (role == null || email == null ||
                !"STUDENT".equalsIgnoreCase(role.toString())) {
            return null;
        }

        return email.toString();
    }

    private ResponseEntity<?> unauthorized() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of(
                        "message",
                        "Please login as a student first"
                ));
    }

    private Map<String, Object> profileResponse(Student student) {

        Map<String, Object> response = new HashMap<>();

        response.put("studentId", student.getStudentId());
        response.put("fullName", student.getFullName());
        response.put("email", student.getEmail());
        response.put("college", student.getCollege());
        response.put("course", student.getCourse());
        response.put("graduationYear", student.getGraduationYear());
        response.put("about", student.getAbout());
        response.put("education", student.getEducation());
        response.put("skills", student.getSkills());
        response.put("achievements", student.getAchievements());
        response.put("growth", student.getGrowth());
        response.put("profilePhotoPath", student.getProfilePhotoPath());

        return response;
    }
}