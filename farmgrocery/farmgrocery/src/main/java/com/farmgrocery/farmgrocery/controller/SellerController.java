package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.config.JwtUtil;
import com.farmgrocery.farmgrocery.dto.LoginRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Exposes seller authentication endpoints.
 */
@RestController
@RequestMapping("/api/seller")
public class SellerController {

    private final JwtUtil jwtUtil;

    @Value("${seller.email}")
    private String sellerEmail;

    @Value("${seller.password}")
    private String sellerPassword;

    public SellerController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    /**
     * Authenticates seller credentials and returns seller JWT.
     */
    @PostMapping("/login")
    public ResponseEntity<?> sellerLogin(@RequestBody LoginRequest request) {
        if (request.getEmail().equals(sellerEmail) && request.getPassword().equals(sellerPassword)) {
            String token = jwtUtil.generateToken(0L, "SELLER");
            return ResponseEntity.ok(Map.of("success", true, "token", token, "role", "SELLER"));
        }

        return ResponseEntity.status(401).body(
                Map.of("success", false, "message", "Invalid Seller Credentials")
        );
    }

    /**
     * Checks whether current session belongs to a seller.
     */
    @GetMapping("/is-auth")
    public ResponseEntity<?> isSellerAuth() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication == null || !authentication.isAuthenticated()) {
                return ResponseEntity.ok(Map.of("success", false, "message", "Seller not authenticated"));
            }

            boolean isSeller = authentication.getAuthorities().stream()
                    .anyMatch(auth -> auth.getAuthority().equals("ROLE_SELLER"));

            if (isSeller) {
                return ResponseEntity.ok(Map.of("success", true, "message", "Seller authenticated"));
            }

            return ResponseEntity.status(403).body(Map.of("success", false, "message", "User is not a seller"));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("success", false, "message", "An error occurred"));
        }
    }

    /**
     * Clears current security context.
     */
    @GetMapping("/logout")
    public ResponseEntity<?> sellerLogout() {
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("success", true, "message", "Logged Out"));
    }
}
