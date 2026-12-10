package com.careerconnect.controller;

import com.careerconnect.dto.OpportunityRequest;
import com.careerconnect.entity.Opportunity;
import com.careerconnect.service.OpportunityService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/opportunities")
public class OpportunityController {

    private final OpportunityService service;

    public OpportunityController(
            OpportunityService service) {
        this.service = service;
    }

    // View all opportunities
    @GetMapping
    public ResponseEntity<List<Opportunity>> getAll() {
        return ResponseEntity.ok(
                service.getAllOpportunities());
    }

    // View opportunity by ID
    @GetMapping("/{id}")
    public ResponseEntity<Opportunity> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.getOpportunityById(id));
    }

    // Create opportunity
    @PostMapping
    public ResponseEntity<Opportunity> create(
            @Valid @RequestBody OpportunityRequest request) {

        return ResponseEntity.ok(
                service.createOpportunity(request));
    }
}
