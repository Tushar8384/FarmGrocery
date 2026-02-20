package com.farmgrocery.farmgrocery.service;

import com.farmgrocery.farmgrocery.config.JwtUtil;
import com.farmgrocery.farmgrocery.model.User;
import com.farmgrocery.farmgrocery.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

/**
 * Handles user registration, authentication, and profile lookup.
 */
@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public UserService(UserRepository userRepository, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
        this.jwtUtil = jwtUtil;
    }

    /**
     * Registers a new user with a hashed password.
     */
    public ResponseEntity<?> register(String name, String email, String password) {
        if (name == null || email == null || password == null) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Missing details"));
        }

        Optional<User> existingUser = userRepository.findByEmail(email);
        if (existingUser.isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "User already exists"));
        }

        String hashedPassword = passwordEncoder.encode(password);

        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(hashedPassword);
        user.setRole("USER");

        userRepository.save(user);
        return ResponseEntity.ok(Map.of("success", true, "message", "User registered successfully"));
    }

    /**
     * Authenticates a user and returns JWT plus profile payload.
     */
    public ResponseEntity<?> login(String email, String password) {
        if (email == null || password == null) {
            return ResponseEntity.badRequest().body("Email and password required");
        }

        Optional<User> userOptional = userRepository.findByEmail(email);
        if (userOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("Invalid email or password");
        }

        User user = userOptional.get();
        boolean isMatch = passwordEncoder.matches(password, user.getPassword());
        if (!isMatch) {
            return ResponseEntity.badRequest().body("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getId(), user.getRole());
        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "token", token,
                        "userId", user.getId(),
                        "user", Map.of(
                                "_id", user.getId(),
                                "name", user.getName(),
                                "email", user.getEmail(),
                                "role", user.getRole(),
                                "cartItems", user.getCartItems() != null ? user.getCartItems() : "{}"
                        )
                )
        );
    }

    /**
     * Returns user profile details for authenticated sessions.
     */
    public ResponseEntity<?> getUserById(Long userId) {
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isEmpty()) {
                return ResponseEntity.ok(Map.of("success", false, "message", "User not found"));
            }

            User user = userOptional.get();
            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "user", Map.of(
                                    "_id", user.getId(),
                                    "name", user.getName(),
                                    "email", user.getEmail(),
                                    "role", user.getRole(),
                                    "cartItems", user.getCartItems() != null ? user.getCartItems() : "{}"
                            )
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("success", false, "message", "Error fetching user"));
        }
    }
}
