
package com.careerbridge.careerbridgebackend.repository;

import com.careerbridge.careerbridgebackend.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
}
