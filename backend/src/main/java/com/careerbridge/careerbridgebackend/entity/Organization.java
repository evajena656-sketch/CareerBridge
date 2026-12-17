package com.careerbridge.careerbridgebackend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "organizations")
public class Organization {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "organization_id")
    private Integer organizationId;

    @Column(name = "organization_name", nullable = false)
    private String organizationName;

    private String email;

    private String website;

    private String description;

    public Organization() {
    }
}