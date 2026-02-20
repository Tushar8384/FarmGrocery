package com.farmgrocery.farmgrocery.dto;

/**
 * Request payload for decrementing a product-size item in cart.
 */
public class ReduceCartRequest {

    private Long userId;
    private Long itemId;
    private String size;

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }
}
