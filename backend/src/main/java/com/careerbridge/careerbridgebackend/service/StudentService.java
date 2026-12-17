package com.careerbridge.careerbridgebackend.service;

import com.careerbridge.careerbridgebackend.entity.Student;
import com.careerbridge.careerbridgebackend.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentService(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {

        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Register new student
    public Student saveStudent(Student student) {

        if (studentRepository.findByEmail(student.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered!");
        }

        String encodedPassword =
                passwordEncoder.encode(student.getPasswordHash());

        student.setPasswordHash(encodedPassword);

        return studentRepository.save(student);
    }

    // Get student by email
    public Student getStudentByEmail(String email) {
        return studentRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));
    }

    // Update student profile
    public Student updateProfile(String email, Student updatedData) {

        Student student = getStudentByEmail(email);

        student.setFullName(updatedData.getFullName());
        student.setCollege(updatedData.getCollege());
        student.setCourse(updatedData.getCourse());
        student.setGraduationYear(updatedData.getGraduationYear());

        student.setAbout(updatedData.getAbout());
        student.setEducation(updatedData.getEducation());
        student.setSkills(updatedData.getSkills());
        student.setAchievements(updatedData.getAchievements());

        student.setGrowth(updatedData.getGrowth());

        return studentRepository.save(student);
    }

    // Upload / update profile photo path
    public Student updateProfilePhoto(String email, String photoPath) {

        Student student = getStudentByEmail(email);

        student.setProfilePhotoPath(photoPath);

        return studentRepository.save(student);
    }

    // Remove profile photo path
    public Student removeProfilePhoto(String email) {

        Student student = getStudentByEmail(email);

        student.setProfilePhotoPath(null);

        return studentRepository.save(student);
    }
}