package com.farmgrocery.farmgrocery.dto;

/**
 * Request payload for changing product stock availability.
 */
public class StockRequest {

    private Long id;
    private boolean inStock;

    public Long getId() {
        return id;
    }

    public boolean isInStock() {
        return inStock;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setInStock(boolean inStock) {
        this.inStock = inStock;
    }
}
