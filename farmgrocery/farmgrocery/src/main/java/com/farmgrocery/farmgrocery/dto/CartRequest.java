package com.farmgrocery.farmgrocery.dto;

import java.util.Map;

/**
 * Request payload for replacing a user's cart.
 */
public class CartRequest {

    private Long userId;
    private Map<Long, Map<String, Integer>> cartItems;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Map<Long, Map<String, Integer>> getCartItems() {
        return cartItems;
    }

    public void setCartItems(Map<Long, Map<String, Integer>> cartItems) {
        this.cartItems = cartItems;
    }
}
