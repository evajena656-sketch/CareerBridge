
package com.careerbridge.careerbridgebackend.service;

import com.careerbridge.careerbridgebackend.entity.Organization;
import com.careerbridge.careerbridgebackend.repository.OrganizationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OrganizationService {

    private final OrganizationRepository organizationRepository;

    public OrganizationService(OrganizationRepository organizationRepository) {
        this.organizationRepository = organizationRepository;
    }

    public List<Organization> getAllOrganizations() {
        return organizationRepository.findAll();
    }

    public Organization saveOrganization(Organization organization) {
        return organizationRepository.save(organization);
    }
}
