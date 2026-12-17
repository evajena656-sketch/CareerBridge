
package com.careerbridge.careerbridgebackend.controller;

import com.careerbridge.careerbridgebackend.entity.Application;
import com.careerbridge.careerbridgebackend.service.ApplicationService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @GetMapping
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    @PostMapping
    public Application saveApplication(@RequestBody Application application) {
        return applicationService.saveApplication(application);
    }
}
