package com.farmgrocery.farmgrocery.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.farmgrocery.farmgrocery.model.User;
import com.farmgrocery.farmgrocery.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Manages cart operations for users.
 *
 * <p>The cart is stored as JSON in the user record and converted to map structures when
 * processing API requests.</p>
 */
@Service
public class CartService {

    private final UserRepository userRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public CartService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Returns the cart payload for a user.
     */
    public ResponseEntity<?> getCart(Long userId) {
        Optional<User> optionalUser = userRepository.findById(userId);
        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        User user = optionalUser.get();
        if (user.getCartItems() == null || user.getCartItems().isEmpty()) {
            return ResponseEntity.ok("{}");
        }

        try {
            Map cartMap = objectMapper.readValue(user.getCartItems(), Map.class);
            return ResponseEntity.ok(cartMap);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Failed to read cart data");
        }
    }

    /**
     * Replaces the entire cart for a user with the provided map.
     */
    public ResponseEntity<?> updateCart(Long userId, Map<Long, Map<String, Integer>> cartItems) {
        Optional<User> optionalUser = userRepository.findById(userId);
        if (optionalUser.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        User user = optionalUser.get();
        try {
            String cartJson = objectMapper.writeValueAsString(cartItems);
            user.setCartItems(cartJson);
            userRepository.save(user);
            return ResponseEntity.ok("Cart updated");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error updating cart");
        }
    }

    /**
     * Increments quantity of a product-size combination by one.
     */
    public ResponseEntity<?> addToCart(Long userId, Long itemId, String size) {
        Optional<User> userOptional = userRepository.findById(userId);
        if (userOptional.isEmpty()) {
            return ResponseEntity.badRequest().body("User not found");
        }

        User user = userOptional.get();
        Map<String, Map<String, Integer>> cartMap;

        try {
            if (user.getCartItems() == null) {
                cartMap = new HashMap<>();
            } else {
                cartMap = objectMapper.readValue(
                        user.getCartItems(),
                        new TypeReference<Map<String, Map<String, Integer>>>() {
                        }
                );
            }

            String productId = String.valueOf(itemId);
            if (!cartMap.containsKey(productId)) {
                cartMap.put(productId, new HashMap<>());
            }

            Map<String, Integer> sizeMap = cartMap.get(productId);
            if (sizeMap.containsKey(size)) {
                sizeMap.put(size, sizeMap.get(size) + 1);
            } else {
                sizeMap.put(size, 1);
            }

            String updatedJson = objectMapper.writeValueAsString(cartMap);
            user.setCartItems(updatedJson);
            userRepository.save(user);

            return ResponseEntity.ok("Added to cart");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Cart error");
        }
    }

    /**
     * Decrements quantity of a product-size combination by one.
     * Removes empty map entries when quantity reaches zero.
     */
    public ResponseEntity<?> reduceCart(Long userId, Long itemId, String size) {
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isEmpty()) {
                return ResponseEntity.badRequest().body("User not found");
            }

            User user = userOptional.get();
            if (user.getCartItems() == null || user.getCartItems().isEmpty()) {
                return ResponseEntity.badRequest().body("Cart is empty");
            }

            Map<String, Map<String, Integer>> cartMap = objectMapper.readValue(
                    user.getCartItems(),
                    new TypeReference<Map<String, Map<String, Integer>>>() {
                    }
            );

            String productId = String.valueOf(itemId);
            if (!cartMap.containsKey(productId)) {
                return ResponseEntity.badRequest().body("Item not in cart");
            }

            Map<String, Integer> sizeMap = cartMap.get(productId);
            if (!sizeMap.containsKey(size)) {
                return ResponseEntity.badRequest().body("Size not found");
            }

            int quantity = sizeMap.get(size);
            if (quantity > 1) {
                sizeMap.put(size, quantity - 1);
            } else {
                sizeMap.remove(size);
                if (sizeMap.isEmpty()) {
                    cartMap.remove(productId);
                }
            }

            String updatedJson = objectMapper.writeValueAsString(cartMap);
            user.setCartItems(updatedJson);
            userRepository.save(user);

            return ResponseEntity.ok("Quantity reduced");
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error reducing cart");
        }
    }
}
