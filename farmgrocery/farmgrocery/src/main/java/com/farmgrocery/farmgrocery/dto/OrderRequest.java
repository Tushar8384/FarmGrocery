package com.farmgrocery.farmgrocery.dto;

import java.util.List;

/**
 * Request payload for order placement operations.
 */
public class OrderRequest {

    private Long userId;
    private Address address;
    private List<OrderItem> items;

    public Long getUserId() {
        return userId;
    }

    public Address getAddress() {
        return address;
    }

    public List<OrderItem> getItems() {
        return items;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setAddress(Address address) {
        this.address = address;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    /**
     * Item payload containing product id and quantity.
     */
    public static class OrderItem {

        private Long product;
        private Integer quantity;

        public Long getProduct() {
            return product;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setProduct(Long product) {
            this.product = product;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }

    /**
     * Address payload supplied during checkout.
     */
    public static class Address {

        private String firstName;
        private String lastName;
        private String email;
        private String street;
        private String city;
        private String state;
        private String zipcode;
        private String country;
        private String phone;

        public String getFirstName() {
            return firstName;
        }

        public void setFirstName(String firstName) {
            this.firstName = firstName;
        }

        public String getLastName() {
            return lastName;
        }

        public void setLastName(String lastName) {
            this.lastName = lastName;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getStreet() {
            return street;
        }

        public void setStreet(String street) {
            this.street = street;
        }

        public String getCity() {
            return city;
        }

        public void setCity(String city) {
            this.city = city;
        }

        public String getState() {
            return state;
        }

        public void setState(String state) {
            this.state = state;
        }

        public String getZipcode() {
            return zipcode;
        }

        public void setZipcode(String zipcode) {
            this.zipcode = zipcode;
        }

        public String getCountry() {
            return country;
        }

        public void setCountry(String country) {
            this.country = country;
        }

        public String getPhone() {
            return phone;
        }

        public void setPhone(String phone) {
            this.phone = phone;
        }
    }
}
