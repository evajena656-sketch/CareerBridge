
package com.careerbridge.careerbridgebackend.repository;

import com.careerbridge.careerbridgebackend.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<Application, Integer> {
}
