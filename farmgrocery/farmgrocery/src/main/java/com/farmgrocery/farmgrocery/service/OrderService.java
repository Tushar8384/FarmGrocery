package com.farmgrocery.farmgrocery.service;

import java.util.*;

import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;

import com.farmgrocery.farmgrocery.dto.OrderRequest;
import com.farmgrocery.farmgrocery.model.Order;
import com.farmgrocery.farmgrocery.model.OrderAddress;
import com.farmgrocery.farmgrocery.model.OrderItemSnapshot;
import com.farmgrocery.farmgrocery.model.Product;
import com.farmgrocery.farmgrocery.model.User;
import com.farmgrocery.farmgrocery.repository.OrderRepository;
import com.farmgrocery.farmgrocery.repository.ProductRepository;
import com.farmgrocery.farmgrocery.repository.UserRepository;
import com.stripe.Stripe;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;

@Service
/**
 * Coordinates order creation, retrieval, status updates, and payment callbacks.
 */
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    @Value("${stripe.secret-key:}")
    private String stripeSecretKey;
    @Value("${frontend.url:http://localhost:5173}")
    private String frontendUrl;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    /**
     * Creates a cash-on-delivery order from request items and shipping address.
     */
    public ResponseEntity<?> placeOrderCOD(OrderRequest request) {

        try {
            if (request.getAddress() == null ||
                request.getItems() == null ||
                request.getItems().isEmpty()) {

                return ResponseEntity.ok(
                    Map.of("success", false, "message", "Invalid data")
                );
            }

            double amount = 0;
            List<OrderItemSnapshot> snapshots = new ArrayList<>();

            for (OrderRequest.OrderItem item : request.getItems()) {
                if (item.getProduct() == null || item.getQuantity() == null || item.getQuantity() <= 0) {
                    return ResponseEntity.ok(
                            Map.of("success", false, "message", "Invalid item data")
                    );
                }

                Product product =
                        productRepository.findById(item.getProduct())
                        .orElse(null);

                if (product == null) {
                    return ResponseEntity.ok(
                            Map.of("success", false, "message", "Product not found")
                    );
                }

                double unitPrice =
                        product.getOfferPrice() > 0 ? product.getOfferPrice() : product.getPrice();
                amount += unitPrice * item.getQuantity();

                OrderItemSnapshot snapshot = new OrderItemSnapshot();
                snapshot.setProductId(product.getId());
                snapshot.setProductName(product.getName());
                snapshot.setProductImage(
                        product.getImages() != null && !product.getImages().isEmpty()
                                ? product.getImages().get(0)
                                : null
                );
                snapshot.setUnitPrice(unitPrice);
                snapshot.setQuantity(item.getQuantity());
                snapshots.add(snapshot);
            }

            // Apply 2% tax to final amount.
            amount += Math.floor(amount * 0.02);

            Order order = new Order();
            order.setUserId(request.getUserId().toString());
            order.setItems(snapshots);
            order.setAmount(amount);
            order.setAddress(mapAddress(request.getAddress()));
            order.setPaymentType("COD");
            order.setPaid(false);

            orderRepository.save(order);

            return ResponseEntity.ok(
                Map.of("success", true,
                       "message", "Order Placed Successfully")
            );

        } catch (Exception e) {
            return ResponseEntity.ok(
                Map.of("success", false,
                       "message", e.getMessage())
            );
        }
    }

    /**
     * Creates an online-payment order and returns a Stripe checkout URL.
     */
    public ResponseEntity<?> placeOrderStripe(OrderRequest request, String origin) {
        try {
            if (request.getAddress() == null ||
                    request.getItems() == null ||
                    request.getItems().isEmpty()) {

                return ResponseEntity.ok(
                        Map.of("success", false, "message", "Invalid data")
                );
            }

            if (stripeSecretKey == null || stripeSecretKey.isBlank()) {
                return ResponseEntity.ok(
                        Map.of("success", false, "message", "Stripe is not configured")
                );
            }

            double amount = 0;
            List<OrderItemSnapshot> snapshots = new ArrayList<>();
            List<SessionCreateParams.LineItem> lineItems = new ArrayList<>();

            for (OrderRequest.OrderItem item : request.getItems()) {
                if (item.getProduct() == null || item.getQuantity() == null || item.getQuantity() <= 0) {
                    return ResponseEntity.ok(
                            Map.of("success", false, "message", "Invalid item data")
                    );
                }

                Product product = productRepository.findById(item.getProduct()).orElse(null);
                if (product == null) {
                    return ResponseEntity.ok(
                            Map.of("success", false, "message", "Product not found")
                    );
                }

                double unitPrice =
                        product.getOfferPrice() > 0 ? product.getOfferPrice() : product.getPrice();
                amount += unitPrice * item.getQuantity();

                OrderItemSnapshot snapshot = new OrderItemSnapshot();
                snapshot.setProductId(product.getId());
                snapshot.setProductName(product.getName());
                snapshot.setProductImage(
                        product.getImages() != null && !product.getImages().isEmpty()
                                ? product.getImages().get(0)
                                : null
                );
                snapshot.setUnitPrice(unitPrice);
                snapshot.setQuantity(item.getQuantity());
                snapshots.add(snapshot);

                long unitAmountWithTax = Math.round((unitPrice + (unitPrice * 0.02)) * 100);
                SessionCreateParams.LineItem lineItem =
                        SessionCreateParams.LineItem.builder()
                                .setQuantity(item.getQuantity().longValue())
                                .setPriceData(
                                        SessionCreateParams.LineItem.PriceData.builder()
                                                .setCurrency("inr")
                                                .setUnitAmount(unitAmountWithTax)
                                                .setProductData(
                                                        SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                                .setName(product.getName())
                                                                .build()
                                                )
                                                .build()
                                )
                                .build();
                lineItems.add(lineItem);
            }

            // Persist total with 2% tax.
            amount += Math.floor(amount * 0.02);

            Order order = new Order();
            order.setUserId(request.getUserId().toString());
            order.setItems(snapshots);
            order.setAmount(amount);
            order.setAddress(mapAddress(request.getAddress()));
            order.setPaymentType("Online");
            order.setPaid(false);
            orderRepository.save(order);

            Stripe.apiKey = stripeSecretKey;

            String safeOrigin = (origin != null && !origin.isBlank()) ? origin : frontendUrl;
            SessionCreateParams params = SessionCreateParams.builder()
                    .setMode(SessionCreateParams.Mode.PAYMENT)
                    .setSuccessUrl(safeOrigin + "/payment-success?orderId=" + order.getId() + "&userId=" + request.getUserId())
                    .setCancelUrl(safeOrigin + "/cart")
                    .putMetadata("orderId", String.valueOf(order.getId()))
                    .putMetadata("userId", String.valueOf(request.getUserId()))
                    .addAllLineItem(lineItems)
                    .build();

            Session session = Session.create(params);

            return ResponseEntity.ok(
                    Map.of("success", true, "url", session.getUrl())
            );
        } catch (Exception e) {
            return ResponseEntity.ok(
                    Map.of("success", false, "message", e.getMessage())
            );
        }
    }

    /**
     * Maps request address payload into the embedded order address snapshot.
     */
    private OrderAddress mapAddress(OrderRequest.Address source) {
        OrderAddress address = new OrderAddress();
        address.setFirstName(source.getFirstName());
        address.setLastName(source.getLastName());
        address.setEmail(source.getEmail());
        address.setStreet(source.getStreet());
        address.setCity(source.getCity());
        address.setState(source.getState());
        address.setZipcode(source.getZipcode());
        address.setCountry(source.getCountry());
        address.setPhone(source.getPhone());
        return address;
    }

    /**
     * Returns all orders for one user sorted by creation date descending.
     */
    public ResponseEntity<?> getUserOrders(String userId) {

        try {
            List<Order> orders =
                orderRepository.findByUserIdOrderByCreatedAtDesc(userId);

            return ResponseEntity.ok(
                Map.of("success", true,
                       "orders", orders)
            );

        } catch (Exception e) {
            return ResponseEntity.ok(
                Map.of("success", false,
                       "message", e.getMessage())
            );
        }
    }

    /**
     * Returns all orders for seller dashboard sorted by creation date descending.
     */
    public ResponseEntity<?> getAllOrders() {

        try {
            List<Order> orders =
                orderRepository.findAll(
                    Sort.by(Sort.Direction.DESC, "createdAt")
                );

            return ResponseEntity.ok(
                Map.of("success", true,
                       "orders", orders)
            );

        } catch (Exception e) {
            return ResponseEntity.ok(
                Map.of("success", false,
                       "message", e.getMessage())
            );
        }
    }

    /**
     * Updates seller-managed order status after validating allowed status values.
     */
    public ResponseEntity<?> updateOrderStatus(Long orderId, String status) {

        try {

            List<String> validStatuses = List.of(
                "Order Processing",
                "Out for Delivery",
                "Delivered",
                "Cannot Deliver to this Address"
            );

            if (!validStatuses.contains(status)) {
                return ResponseEntity.ok(
                    Map.of("success", false,
                           "message", "Invalid status")
                );
            }

            Order order = orderRepository.findById(orderId)
                    .orElse(null);

            if (order == null) {
                return ResponseEntity.ok(
                    Map.of("success", false,
                           "message", "Order not found")
                );
            }

            order.setStatus(status);
            orderRepository.save(order);

            return ResponseEntity.ok(
                Map.of("success", true,
                       "message", "Order status updated successfully",
                       "order", order)
            );

        } catch (Exception e) {
            return ResponseEntity.ok(
                Map.of("success", false,
                       "message", e.getMessage())
            );
        }
    }

    /**
     * Marks an order as paid after successful checkout and clears user cart.
     */
    public ResponseEntity<?> handlePaymentSuccess(Long orderId, String userId) {

        try {

            if (orderId == null || userId == null) {
                return ResponseEntity.ok(
                    Map.of("success", false,
                           "message", "Missing order or user ID")
                );
            }

            Order order = orderRepository.findById(orderId)
                    .orElse(null);

            if (order == null) {
                return ResponseEntity.ok(
                    Map.of("success", false,
                           "message", "Order not found")
                );
            }

            order.setPaid(true);
            orderRepository.save(order);

            // Clear persisted cart after successful payment.
            User user = userRepository
                    .findById(Long.parseLong(userId))
                    .orElse(null);

            if (user != null) {
                user.setCartItems("{}");
                userRepository.save(user);
            }

            return ResponseEntity.ok(
                Map.of("success", true,
                       "message", "Payment successful",
                       "order", order)
            );

        } catch (Exception e) {
            return ResponseEntity.ok(
                Map.of("success", false,
                       "message", e.getMessage())
            );
        }
    }
}
