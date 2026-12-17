package com.careerbridge.careerbridgebackend.repository;

import com.careerbridge.careerbridgebackend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    Optional<Student> findByEmail(String email);
}