package com.farmgrocery.farmgrocery.controller;

import com.farmgrocery.farmgrocery.dto.BestSellerRequest;
import com.farmgrocery.farmgrocery.dto.StockRequest;
import com.farmgrocery.farmgrocery.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

/**
 * Exposes product APIs for public browsing and seller management.
 */
@RestController
@RequestMapping("/api/product")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    /**
     * Creates a new product with metadata and optional image files.
     */
    @PostMapping("/add")
    public ResponseEntity<?> addProduct(
            @RequestPart("productData") String productData,
            @RequestPart("images") MultipartFile[] images
    ) {
        return productService.addProduct(productData, images);
    }

    /**
     * Returns all products.
     */
    @GetMapping("/list")
    public ResponseEntity<?> getAllProducts() {
        return productService.getAllProducts();
    }

    /**
     * Returns one product by id.
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    /**
     * Updates stock status for a product.
     */
    @PostMapping("/stock")
    public ResponseEntity<?> updateStock(@RequestBody StockRequest request) {
        return productService.updateStock(request.getId(), request.isInStock());
    }

    /**
     * Updates best-seller status for a product.
     */
    @PostMapping("/bestseller")
    public ResponseEntity<?> toggleBestSeller(@RequestBody BestSellerRequest request) {
        return productService.toggleBestSeller(request.getId(), request.isBestSeller());
    }

    /**
     * Updates product metadata and optionally replaces image set.
     */
    @PostMapping("/update")
    public ResponseEntity<?> updateProduct(
            @RequestPart("productData") String productData,
            @RequestPart(value = "images", required = false) MultipartFile[] images
    ) {
        return productService.updateProduct(productData, images);
    }
}
