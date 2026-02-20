package com.farmgrocery.farmgrocery.repository;

import com.farmgrocery.farmgrocery.model.Address;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for address persistence operations.
 */
@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {
    /**
     * Returns user addresses sorted by newest first.
     */
    List<Address> findByUserIdOrderByIdDesc(Long userId);
}
