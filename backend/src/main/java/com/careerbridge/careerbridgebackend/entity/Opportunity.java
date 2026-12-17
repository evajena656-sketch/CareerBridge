package com.careerbridge.careerbridgebackend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "opportunities")
public class Opportunity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "opportunity_id")
    private Integer opportunityId;

    @Column(nullable = false)
    private String title;

    private String description;

    private String type;

    private String location;

    private LocalDate deadline;

    @Column(name = "admin_id")
    private Integer adminId;

    @Column(name = "organization_id")
    private Integer organizationId;

    @Column(name = "category_id")
    private Integer categoryId;

    public Opportunity() {
    }
}