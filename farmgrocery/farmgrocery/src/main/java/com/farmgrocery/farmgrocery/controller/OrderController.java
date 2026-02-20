package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.dto.OrderRequest;
import com.farmgrocery.farmgrocery.service.OrderService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Exposes order placement, tracking, and seller order-management endpoints.
 */
@RestController
@RequestMapping("/api/order")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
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
     * Places a cash-on-delivery order for the authenticated user.
     */
    @PostMapping("/cod")
    public ResponseEntity<?> placeOrderCOD(@RequestBody OrderRequest request) {
        Long userId = getUserIdFromAuth();
        if (userId == null) {
            return ResponseEntity.status(401).body(Map.of("success", false, "message", "User not authenticated"));
        }

        request.setUserId(userId);
        return orderService.placeOrderCOD(request);
    }

    /**
     * Creates a Stripe checkout session for the authenticated user.
     */
    @PostMapping("/stripe")
    public ResponseEntity<?> placeOrderStripe(@RequestBody OrderRequest request, HttpServletRequest httpRequest) {
        Long userId = getUserIdFromAuth();
        if (userId == null) {
            return ResponseEntity.status(401).body(Map.of("success", false, "message", "User not authenticated"));
        }

        request.setUserId(userId);
        String origin = httpRequest.getHeader("Origin");
        return orderService.placeOrderStripe(request, origin);
    }

    /**
     * Returns orders for the authenticated user.
     */
    @GetMapping("/user")
    public ResponseEntity<?> getUserOrders() {
        try {
            Long userId = getUserIdFromAuth();
            if (userId == null) {
                return ResponseEntity.status(401).body(Map.of("success", false, "message", "User not authenticated"));
            }

            return orderService.getUserOrders(String.valueOf(userId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error fetching orders: " + e.getMessage())
            );
        }
    }

    /**
     * Returns all orders for seller dashboards.
     */
    @GetMapping("/seller")
    public ResponseEntity<?> getAllOrders() {
        return orderService.getAllOrders();
    }

    /**
     * Updates status for a specific order.
     */
    @PutMapping("/status/{orderId}")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long orderId, @RequestBody Map<String, String> body) {
        String status = body.get("status");
        return orderService.updateOrderStatus(orderId, status);
    }

    /**
     * Callback endpoint used after successful Stripe payment.
     */
    @GetMapping("/payment-success")
    public ResponseEntity<?> handlePaymentSuccess(@RequestParam Long orderId, @RequestParam String userId) {
        return orderService.handlePaymentSuccess(orderId, userId);
    }
}
