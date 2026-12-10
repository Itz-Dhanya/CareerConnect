package com.careerconnect.repository;

import com.careerconnect.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository
        extends JpaRepository<Application, Long> {

    List<Application> findByUserId(Long userId);

    List<Application> findByOpportunityId(Long opportunityId);

    boolean existsByUserIdAndOpportunityId(Long id, Long id2);
}


