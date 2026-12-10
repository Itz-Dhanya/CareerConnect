
package com.careerconnect.controller;

import com.careerconnect.dto.ApplicationRequest;
import com.careerconnect.entity.Application;
import com.careerconnect.service.ApplicationService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(
            ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Submit application
    @PostMapping
    public ResponseEntity<Application> submitApplication(
            @Valid @RequestBody ApplicationRequest request,
            Authentication authentication) {

        Application application =
                applicationService.submitApplication(
                        request,
                        authentication.getName());

        return ResponseEntity.ok(application);
    }

    // View my applications
    @GetMapping("/my")
    public ResponseEntity<List<Application>> getMyApplications(
            Authentication authentication) {

        return ResponseEntity.ok(
                applicationService.getMyApplications(
                        authentication.getName()));
    }

    // View application by ID
    @GetMapping("/{id}")
    public ResponseEntity<Application> getApplicationById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                applicationService.getApplicationById(
                        id,
                        authentication.getName()));
    }
}

