package com.careerbridge.careerbridgebackend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(
    name = "applications",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"student_id", "opportunity_id"}
        )
    }
)
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "application_id")
    private Integer applicationId;

    @Column(name = "student_id", nullable = false)
    private Integer studentId;

    @Column(name = "opportunity_id", nullable = false)
    private Integer opportunityId;

    @Column(name = "applied_date")
    private LocalDate appliedDate;

    private String status;

    public Application() {
    }
}