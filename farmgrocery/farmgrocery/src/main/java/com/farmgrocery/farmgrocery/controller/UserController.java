package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.dto.LoginRequest;
import com.farmgrocery.farmgrocery.dto.RegisterRequest;
import com.farmgrocery.farmgrocery.service.UserService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Exposes user authentication and session endpoints.
 */
@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    @Value("${seller.email}")
    private String sellerEmail;

    @Value("${seller.password}")
    private String sellerPassword;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    /**
     * Registers a new user account.
     */
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        if (request.getName() == null || request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body("Missing details");
        }
        return userService.register(request.getName(), request.getEmail(), request.getPassword());
    }

    /**
     * Authenticates a user and returns JWT payload.
     */
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body("Email and password required");
        }
        return userService.login(request.getEmail(), request.getPassword());
    }

    /**
     * Validates user authentication and returns profile details.
     */
    @GetMapping("/is-auth")
    public ResponseEntity<?> isUserAuth() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication == null || !authentication.isAuthenticated()
                    || authentication.getPrincipal().equals("anonymousUser")) {
                return ResponseEntity.ok(Map.of("success", false, "message", "User not authenticated"));
            }

            String userId = (String) authentication.getPrincipal();
            return userService.getUserById(Long.parseLong(userId));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("success", false, "message", "User not authenticated"));
        }
    }

    /**
     * Clears current security context.
     */
    @GetMapping("/logout")
    public ResponseEntity<?> logoutUser() {
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("success", true, "message", "Logged out successfully"));
    }
}
