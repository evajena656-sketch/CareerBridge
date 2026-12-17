package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Student;
import com.careerbridge.careerbridgebackend.service.StudentService;

import jakarta.servlet.http.HttpSession;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/students/profile/photo")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class ProfilePhotoController {

    private final StudentService studentService;

    private final Path uploadDir =
            Paths.get("uploads", "profile-photos").toAbsolutePath();

    public ProfilePhotoController(StudentService studentService) {
        this.studentService = studentService;
    }

    private String getEmail(HttpSession session) {
        Object role = session.getAttribute("userRole");
        Object email = session.getAttribute("userEmail");

        if (role == null || email == null ||
                !"STUDENT".equalsIgnoreCase(role.toString())) {
            return null;
        }

        return email.toString();
    }

    @PostMapping
    public ResponseEntity<?> uploadPhoto(
            @RequestParam("file") MultipartFile file,
            HttpSession session) {

        String email = getEmail(session);

        if (email == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }

        if (file.isEmpty() || file.getSize() > 5 * 1024 * 1024) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Image must be under 5 MB"));
        }

        String extension;

        switch (file.getContentType() == null ? "" : file.getContentType()) {
            case "image/jpeg" -> extension = ".jpg";
            case "image/png" -> extension = ".png";
            case "image/webp" -> extension = ".webp";
            case "image/gif" -> extension = ".gif";
            default -> {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Unsupported image format"));
            }
        }

        try {
            Files.createDirectories(uploadDir);

            Student student = studentService.getStudentByEmail(email);

            String oldPhoto = student.getProfilePhotoPath();
            String fileName = UUID.randomUUID() + extension;

            Path destination = uploadDir.resolve(fileName);
            Files.copy(file.getInputStream(), destination);

            studentService.updateProfilePhoto(email, fileName);

            if (oldPhoto != null && !oldPhoto.isBlank()) {
                Files.deleteIfExists(uploadDir.resolve(oldPhoto).normalize());
            }

            return ResponseEntity.ok(Map.of(
                    "message", "Profile photo uploaded successfully",
                    "photoUrl", "/api/students/profile/photo"
            ));

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "Photo upload failed"));
        }
    }

    @GetMapping
    public ResponseEntity<?> getPhoto(HttpSession session) {
        String email = getEmail(session);

        if (email == null) {
            return ResponseEntity.status(401).build();
        }

        try {
            Student student = studentService.getStudentByEmail(email);
            String fileName = student.getProfilePhotoPath();

            if (fileName == null || fileName.isBlank()) {
                return ResponseEntity.notFound().build();
            }

            Path photoPath = uploadDir.resolve(fileName).normalize();

            if (!photoPath.startsWith(uploadDir) ||
                    !Files.exists(photoPath)) {
                return ResponseEntity.notFound().build();
            }

            Resource resource = new UrlResource(photoPath.toUri());

            String contentType = Files.probeContentType(photoPath);
            if (contentType == null) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping
    public ResponseEntity<?> removePhoto(HttpSession session) {
        String email = getEmail(session);

        if (email == null) {
            return ResponseEntity.status(401)
                    .body(Map.of("message", "Please login first"));
        }

        try {
            Student student = studentService.getStudentByEmail(email);
            String oldPhoto = student.getProfilePhotoPath();

            studentService.removeProfilePhoto(email);

            if (oldPhoto != null && !oldPhoto.isBlank()) {
                Path oldPath = uploadDir.resolve(oldPhoto).normalize();

                if (oldPath.startsWith(uploadDir)) {
                    Files.deleteIfExists(oldPath);
                }
            }

            return ResponseEntity.ok(
                    Map.of("message", "Profile photo removed successfully")
            );

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("message", "Could not remove photo"));
        }
    }
}