package com.farmgrocery.farmgrocery.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Order entity containing item snapshots, address snapshot, and payment state.
 */
@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // storing as String (same like Node)
    private String userId;

    private Double amount;

    @Embedded
    private OrderAddress address;

    private String status = "Order Processing";

    private String paymentType;

    private boolean isPaid = false;

    @ElementCollection
    @CollectionTable(name = "order_items", joinColumns = @JoinColumn(name = "order_id"))
    private List<OrderItemSnapshot> items = new ArrayList<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    /**
     * Sets creation/update timestamps when a new order is inserted.
     */
    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    /**
     * Refreshes update timestamp on each order update.
     */
    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // -------- Getters & Setters --------

    public Long getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public Double getAmount() {
        return amount;
    }

    public OrderAddress getAddress() {
        return address;
    }

    public String getStatus() {
        return status;
    }

    public String getPaymentType() {
        return paymentType;
    }

    public boolean isPaid() {
        return isPaid;
    }

    public List<OrderItemSnapshot> getItems() {
        return items;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public void setAddress(OrderAddress address) {
        this.address = address;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setPaymentType(String paymentType) {
        this.paymentType = paymentType;
    }

    public void setPaid(boolean paid) {
        isPaid = paid;
    }

    public void setItems(List<OrderItemSnapshot> items) {
        this.items = items;
    }
}
