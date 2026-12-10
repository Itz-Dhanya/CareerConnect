package com.careerconnect.controller;

import com.careerconnect.dto.AdminApplicationResponse;
import com.careerconnect.entity.Application;
import com.careerconnect.repository.ApplicationRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/admin/applications")
public class AdminApplicationController {

    private final ApplicationRepository applicationRepository;

    public AdminApplicationController(
            ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    // View all applications
    @GetMapping
    public List<AdminApplicationResponse> getAllApplications() {

        return applicationRepository.findAll()
            .stream()
            .map(application -> new AdminApplicationResponse(
                application.getId(),
                application.getUser().getName(),
                application.getUser().getEmail(),
                application.getOpportunity().getTitle(),
                application.getAppliedAt(),
                application.getStatus()
            ))
            .toList();
    }

    // Update application status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateApplicationStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        Set<String> allowedStatuses = Set.of(
            "PENDING",
            "REVIEWED",
            "ACCEPTED",
            "REJECTED"
        );

        if (status == null ||
                !allowedStatuses.contains(status)) {
            return ResponseEntity.badRequest()
                .body(Map.of(
                    "message",
                    "Invalid application status"
                ));
        }

        return applicationRepository.findById(id)
            .map(application -> {
                application.setStatus(status);

                Application saved =
                    applicationRepository.save(application);

                return ResponseEntity.ok(
                    Map.of(
                        "id", saved.getId(),
                        "status", saved.getStatus(),
                        "message", "Application status updated successfully"
                    )
                );
            })
            .orElse(ResponseEntity.notFound().build());
    }
}

