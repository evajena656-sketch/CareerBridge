
package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Opportunity;
import com.careerbridge.careerbridgebackend.service.OpportunityService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/opportunities")
@CrossOrigin(origins = "*")
public class OpportunityController {

    private final OpportunityService opportunityService;

    public OpportunityController(OpportunityService opportunityService) {
        this.opportunityService = opportunityService;
    }

    @GetMapping
    public List<Opportunity> getAllOpportunities() {
        return opportunityService.getAllOpportunities();
    }

    @PostMapping
    public Opportunity saveOpportunity(@RequestBody Opportunity opportunity) {
        return opportunityService.saveOpportunity(opportunity);
    }
}
