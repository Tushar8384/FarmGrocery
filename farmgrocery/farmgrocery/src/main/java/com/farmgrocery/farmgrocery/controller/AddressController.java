package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.service.AddressService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Exposes address APIs for authenticated users.
 */
@RestController
@RequestMapping("/api/address")
public class AddressController {

    private final AddressService addressService;

    public AddressController(AddressService addressService) {
        this.addressService = addressService;
    }

    /**
     * Extracts authenticated user id from the security context.
     */
    private Long getUserIdFromAuth() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated()) {
                String userId = (String) authentication.getPrincipal();
                return Long.parseLong(userId);
            }
        } catch (Exception e) {
            return null;
        }
        return null;
    }

    /**
     * Adds a new address for the authenticated user.
     */
    @PostMapping("/add")
    public ResponseEntity<?> addAddress(@RequestBody Map<String, Object> request) {
        try {
            Long userId = getUserIdFromAuth();
            if (userId == null) {
                return ResponseEntity.status(401).body(
                        Map.of("success", false, "message", "User not authenticated")
                );
            }

            Map<String, Object> address = (Map<String, Object>) request.get("address");
            if (address == null) {
                return ResponseEntity.badRequest().body(
                        Map.of("success", false, "message", "Address data required")
                );
            }

            return addressService.addAddress(userId, address);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error adding address: " + e.getMessage())
            );
        }
    }

    /**
     * Returns all addresses for the authenticated user.
     */
    @GetMapping("/get")
    public ResponseEntity<?> getAddresses(@RequestBody(required = false) Map<String, Object> body) {
        try {
            Long userId = getUserIdFromAuth();
            if (userId == null) {
                return ResponseEntity.status(401).body(
                        Map.of("success", false, "message", "User not authenticated")
                );
            }
            return addressService.getAddresses(userId);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error fetching addresses: " + e.getMessage())
            );
        }
    }
}
