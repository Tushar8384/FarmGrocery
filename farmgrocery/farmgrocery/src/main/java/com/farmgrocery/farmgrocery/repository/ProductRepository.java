package com.farmgrocery.farmgrocery.repository;

import com.farmgrocery.farmgrocery.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for product persistence operations.
 */
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
}
