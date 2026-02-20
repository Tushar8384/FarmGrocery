package com.farmgrocery.farmgrocery.repository;

import com.farmgrocery.farmgrocery.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for user persistence operations.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Finds a user by unique email.
     */
    Optional<User> findByEmail(String email);
}
