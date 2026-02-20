package com.farmgrocery.farmgrocery.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.farmgrocery.farmgrocery.dto.ProductRequestDto;
import com.farmgrocery.farmgrocery.model.Product;
import com.farmgrocery.farmgrocery.repository.ProductRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Handles product management flows for seller operations.
 */
@Service
public class ProductService {

    private final Cloudinary cloudinary;
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository, Cloudinary cloudinary) {
        this.productRepository = productRepository;
        this.cloudinary = cloudinary;
    }

    /**
     * Creates a product from multipart form data and uploads provided images.
     */
    public ResponseEntity<?> addProduct(String productData, MultipartFile[] images) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            ProductRequestDto dto = objectMapper.readValue(productData, ProductRequestDto.class);

            List<String> imageUrls = new ArrayList<>();
            if (images != null) {
                for (MultipartFile file : images) {
                    Map<String, Object> uploadResult =
                            cloudinary.uploader().upload(file.getBytes(), ObjectUtils.emptyMap());
                    imageUrls.add(uploadResult.get("secure_url").toString());
                }
            }

            Product product = new Product();
            product.setName(dto.getName());
            product.setDescription(dto.getDescription());
            product.setPrice(dto.getPrice());
            product.setOfferPrice(dto.getOfferPrice());
            product.setWeight(dto.getWeight());
            product.setCategory(dto.getCategory());
            product.setInStock(dto.isInStock());
            product.setBestSeller(dto.isBestSeller());
            product.setImages(imageUrls);

            productRepository.save(product);
            return ResponseEntity.ok(Map.of("success", true, "message", "Product added successfully with images"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error adding product: " + e.getMessage())
            );
        }
    }

    /**
     * Fetches all products visible to clients.
     */
    public ResponseEntity<?> getAllProducts() {
        List<Product> products = productRepository.findAll();
        return ResponseEntity.ok(products);
    }

    /**
     * Fetches a single product by identifier.
     */
    public ResponseEntity<?> getProductById(Long id) {
        Optional<Product> product = productRepository.findById(id);
        if (product.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Product not found"));
        }
        return ResponseEntity.ok(product.get());
    }

    /**
     * Updates in-stock flag for a product.
     */
    public ResponseEntity<?> updateStock(Long id, boolean inStock) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (productOptional.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Product not found"));
        }

        Product product = productOptional.get();
        product.setInStock(inStock);
        productRepository.save(product);
        return ResponseEntity.ok(Map.of("success", true, "message", "Stock updated"));
    }

    /**
     * Updates best-seller flag for a product.
     */
    public ResponseEntity<?> toggleBestSeller(Long id, boolean isBestSeller) {
        Optional<Product> productOptional = productRepository.findById(id);
        if (productOptional.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Product not found"));
        }

        Product product = productOptional.get();
        product.setBestSeller(isBestSeller);
        productRepository.save(product);
        return ResponseEntity.ok(Map.of("success", true, "message", "Best seller status updated"));
    }

    /**
     * Updates existing product fields and replaces images when a new list is provided.
     */
    public ResponseEntity<?> updateProduct(String productData, MultipartFile[] images) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            ProductRequestDto dto = objectMapper.readValue(productData, ProductRequestDto.class);

            Optional<Product> optionalProduct = productRepository.findById(dto.getId());
            if (optionalProduct.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Product not found"));
            }

            Product product = optionalProduct.get();
            product.setName(dto.getName());
            product.setDescription(dto.getDescription());
            product.setPrice(dto.getPrice());
            product.setOfferPrice(dto.getOfferPrice());
            product.setWeight(dto.getWeight());
            product.setCategory(dto.getCategory());
            product.setInStock(dto.isInStock());
            product.setBestSeller(dto.isBestSeller());

            if (images != null && images.length > 0) {
                List<String> imageUrls = new ArrayList<>();
                for (MultipartFile file : images) {
                    Map<String, Object> uploadResult =
                            cloudinary.uploader().upload(file.getBytes(), ObjectUtils.emptyMap());
                    imageUrls.add(uploadResult.get("secure_url").toString());
                }
                product.setImages(imageUrls);
            }

            productRepository.save(product);
            return ResponseEntity.ok(Map.of("success", true, "message", "Product updated successfully"));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error updating product: " + e.getMessage())
            );
        }
    }
}
