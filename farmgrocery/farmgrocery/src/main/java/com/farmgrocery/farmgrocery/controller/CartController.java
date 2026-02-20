package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.dto.CartRequest;
import com.farmgrocery.farmgrocery.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Exposes cart endpoints for authenticated users.
 */
@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    /**
     * Extracts authenticated user id from security context.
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
     * Replaces the current cart for the authenticated user.
     */
    @PostMapping("/update")
    public ResponseEntity<?> updateCart(@RequestBody CartRequest request) {
        Long userId = getUserIdFromAuth();
        if (userId == null) {
            return ResponseEntity.status(401).body(Map.of("success", false, "message", "User not authenticated"));
        }

        if (request.getCartItems() == null) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Missing cart data"));
        }

        return cartService.updateCart(userId, request.getCartItems());
    }
}
