package com.farmgrocery.farmgrocery.dto;

/**
 * Request payload for toggling product best-seller status.
 */
public class BestSellerRequest {

    private Long id;
    private boolean isBestSeller;

    public Long getId() {
        return id;
    }

    public boolean isBestSeller() {
        return isBestSeller;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setBestSeller(boolean bestSeller) {
        isBestSeller = bestSeller;
    }
}
