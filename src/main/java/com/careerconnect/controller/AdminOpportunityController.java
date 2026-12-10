
package com.careerconnect.controller;

import com.careerconnect.entity.Opportunity;
import com.careerconnect.repository.OpportunityRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/opportunities")
public class AdminOpportunityController {

    private final OpportunityRepository opportunityRepository;

    public AdminOpportunityController(
            OpportunityRepository opportunityRepository) {
        this.opportunityRepository = opportunityRepository;
    }

    // View all opportunities
    @GetMapping
    public List<Opportunity> getAllOpportunities() {
        return opportunityRepository.findAll();
    }

    // Add opportunity
    @PostMapping
    public Opportunity addOpportunity(
            @RequestBody Opportunity opportunity) {

        return opportunityRepository.save(opportunity);
    }

    // Update opportunity
    @PutMapping("/{id}")
    public ResponseEntity<Opportunity> updateOpportunity(
            @PathVariable Long id,
            @RequestBody Opportunity updatedOpportunity) {

        return opportunityRepository.findById(id)
                .map(opportunity -> {

                    opportunity.setTitle(updatedOpportunity.getTitle());
                    opportunity.setCompany(updatedOpportunity.getCompany());
                    opportunity.setType(updatedOpportunity.getType());
                    opportunity.setDescription(updatedOpportunity.getDescription());
                    opportunity.setLocation(updatedOpportunity.getLocation());
                    opportunity.setDeadline(updatedOpportunity.getDeadline());
                    opportunity.setEligibility(updatedOpportunity.getEligibility());
                    opportunity.setApplicationLink(updatedOpportunity.getApplicationLink());

                    return ResponseEntity.ok(
                            opportunityRepository.save(opportunity));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete opportunity
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOpportunity(
            @PathVariable Long id) {

        if (!opportunityRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        opportunityRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}

