
package com.careerbridge.careerbridgebackend.repository;

import com.careerbridge.careerbridgebackend.entity.Opportunity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OpportunityRepository extends JpaRepository<Opportunity, Integer> {
}
