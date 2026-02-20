package com.farmgrocery.farmgrocery.repository;

import com.farmgrocery.farmgrocery.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for order persistence operations.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * Returns all orders for a user sorted by newest first.
     */
    List<Order> findByUserIdOrderByCreatedAtDesc(String userId);
}
