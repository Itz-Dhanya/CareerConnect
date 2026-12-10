package com.careerconnect.service;

import com.careerconnect.dto.OpportunityRequest;
import com.careerconnect.entity.Opportunity;
import com.careerconnect.repository.OpportunityRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OpportunityService {

    private final OpportunityRepository repository;

    public OpportunityService(
            OpportunityRepository repository) {
        this.repository = repository;
    }

    public List<Opportunity> getAllOpportunities() {
        return repository.findAll();
    }

    public Opportunity getOpportunityById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Opportunity not found"));
    }

    public Opportunity createOpportunity(
            OpportunityRequest request) {

        Opportunity opportunity = new Opportunity();

        opportunity.setTitle(request.title());
        opportunity.setCompany(request.company());
        opportunity.setLocation(request.location());
        opportunity.setType(request.type());
        opportunity.setDescription(request.description());
        opportunity.setEligibility(request.eligibility());
        opportunity.setApplicationLink(request.applicationLink());

        return repository.save(opportunity);
    }
}
