package com.farmgrocery.farmgrocery.service;

import com.farmgrocery.farmgrocery.model.Address;
import com.farmgrocery.farmgrocery.model.User;
import com.farmgrocery.farmgrocery.repository.AddressRepository;
import com.farmgrocery.farmgrocery.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Handles address creation and retrieval for users.
 */
@Service
public class AddressService {

    private final UserRepository userRepository;
    private final AddressRepository addressRepository;

    public AddressService(UserRepository userRepository, AddressRepository addressRepository) {
        this.userRepository = userRepository;
        this.addressRepository = addressRepository;
    }

    /**
     * Adds a validated address for the given user.
     */
    public ResponseEntity<?> addAddress(Long userId, Map<String, Object> address) {
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "User not found"));
            }

            Address addressEntity = new Address();
            addressEntity.setUserId(userId);
            addressEntity.setFirstName(getString(address.get("firstName")));
            addressEntity.setLastName(getString(address.get("lastName")));
            addressEntity.setEmail(getString(address.get("email")));
            addressEntity.setStreet(getString(address.get("street")));
            addressEntity.setCity(getString(address.get("city")));
            addressEntity.setState(getString(address.get("state")));
            addressEntity.setZipcode(getString(address.get("zipcode")));
            addressEntity.setCountry(getString(address.get("country")));
            addressEntity.setPhone(getString(address.get("phone")));

            if (isBlank(addressEntity.getStreet()) || isBlank(addressEntity.getCity())
                    || isBlank(addressEntity.getState()) || isBlank(addressEntity.getCountry())) {
                return ResponseEntity.badRequest().body(
                        Map.of("success", false, "message", "Address fields are incomplete")
                );
            }

            addressRepository.save(addressEntity);
            return ResponseEntity.ok(Map.of("success", true, "message", "Address added successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error adding address: " + e.getMessage())
            );
        }
    }

    /**
     * Returns all addresses for the given user sorted by newest first.
     */
    public ResponseEntity<?> getAddresses(Long userId) {
        try {
            Optional<User> userOptional = userRepository.findById(userId);
            if (userOptional.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "User not found"));
            }

            List<Address> addresses = addressRepository.findByUserIdOrderByIdDesc(userId);
            return ResponseEntity.ok(Map.of("success", true, "addresses", addresses));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Error fetching addresses: " + e.getMessage())
            );
        }
    }

    /**
     * Converts a nullable value to a trimmed string.
     */
    private String getString(Object value) {
        return value == null ? "" : String.valueOf(value).trim();
    }

    /**
     * Returns true when the value is null or blank.
     */
    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
