
package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Organization;
import com.careerbridge.careerbridgebackend.service.OrganizationService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/organizations")
@CrossOrigin(origins = "*")
public class OrganizationController {

    private final OrganizationService organizationService;

    public OrganizationController(OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @GetMapping
    public List<Organization> getAllOrganizations() {
        return organizationService.getAllOrganizations();
    }

    @PostMapping
    public Organization saveOrganization(@RequestBody Organization organization) {
        return organizationService.saveOrganization(organization);
    }
}
