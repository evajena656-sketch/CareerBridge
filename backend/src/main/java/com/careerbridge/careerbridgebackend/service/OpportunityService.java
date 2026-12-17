
package com.careerbridge.careerbridgebackend.service;

import com.careerbridge.careerbridgebackend.entity.Opportunity;
import com.careerbridge.careerbridgebackend.repository.OpportunityRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class OpportunityService {

    private final OpportunityRepository opportunityRepository;

    public OpportunityService(OpportunityRepository opportunityRepository) {
        this.opportunityRepository = opportunityRepository;
    }

    public List<Opportunity> getAllOpportunities() {
        return opportunityRepository.findAll();
    }

    public Opportunity saveOpportunity(Opportunity opportunity) {
        return opportunityRepository.save(opportunity);
    }
}
