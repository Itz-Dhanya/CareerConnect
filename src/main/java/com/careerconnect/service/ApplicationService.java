
package com.careerconnect.service;

import com.careerconnect.dto.ApplicationRequest;
import com.careerconnect.entity.Application;
import com.careerconnect.entity.Opportunity;
import com.careerconnect.entity.User;
import com.careerconnect.repository.ApplicationRepository;
import com.careerconnect.repository.OpportunityRepository;
import com.careerconnect.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final OpportunityRepository opportunityRepository;
    private final UserRepository userRepository;

    public ApplicationService(
            ApplicationRepository applicationRepository,
            OpportunityRepository opportunityRepository,
            UserRepository userRepository) {

        this.applicationRepository = applicationRepository;
        this.opportunityRepository = opportunityRepository;
        this.userRepository = userRepository;
    }

    // Submit an application
    @Transactional
    public Application submitApplication(
            ApplicationRequest request,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Opportunity opportunity =
                opportunityRepository.findById(
                        request.opportunityId())
                .orElseThrow(() ->
                    new RuntimeException("Opportunity not found"));

        boolean alreadyApplied =
                applicationRepository
                .existsByUserIdAndOpportunityId(
                        user.getId(),
                        opportunity.getId());

        if (alreadyApplied) {
            throw new RuntimeException(
                    "You have already applied for this opportunity");
        }

        Application application = new Application();

        application.setUser(user);
        application.setOpportunity(opportunity);
        application.setAppliedAt(LocalDateTime.now());
        application.setStatus("PENDING");

        return applicationRepository.save(application);
    }

    // Get applications belonging to logged-in user
    public List<Application> getMyApplications(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        return applicationRepository.findByUserId(user.getId());
    }

    // Get one application belonging to logged-in user
    public Application getApplicationById(
            Long id, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Application application =
                applicationRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Application not found"));

        if (!application.getUser().getId().equals(user.getId())) {
            throw new RuntimeException(
                    "You are not allowed to view this application");
        }

        return application;
    }
}

