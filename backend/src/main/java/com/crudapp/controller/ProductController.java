package com.crudapp.controller;

import com.crudapp.dto.ApiResponse;
import com.crudapp.dto.ProductDTO;
import com.crudapp.service.IProductService;
import com.crudapp.service.ProductStatisticsDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@Validated
@Slf4j
@CrossOrigin(origins = "http://localhost:4200", allowCredentials = "true")
public class ProductController {

    private final IProductService productService;

    /**
     * Get all products
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<ProductDTO>>> getAllProducts() {
        log.info("GET request: Fetch all products");
        List<ProductDTO> products = productService.getAllProducts();
        
        return ResponseEntity.ok(
            ApiResponse.<List<ProductDTO>>builder()
                .success(true)
                .message("Products retrieved successfully")
                .data(products)
                .build()
        );
    }

    /**
     * Get product by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDTO>> getProductById(
            @PathVariable @Positive(message = "Product ID must be positive") Long id) {
        
        log.info("GET request: Fetch product with id: {}", id);
        ProductDTO product = productService.getProductById(id);
        
        return ResponseEntity.ok(
            ApiResponse.<ProductDTO>builder()
                .success(true)
                .message("Product retrieved successfully")
                .data(product)
                .build()
        );
    }

    /**
     * Create a new product
     */
    @PostMapping
    public ResponseEntity<ApiResponse<ProductDTO>> createProduct(@Valid @RequestBody ProductDTO productDTO) {
        log.info("POST request: Create new product with name: {}", productDTO.getName());
        ProductDTO createdProduct = productService.createProduct(productDTO);
        
        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse.<ProductDTO>builder()
                .success(true)
                .message("Product created successfully")
                .data(createdProduct)
                .build()
        );
    }

    /**
     * Update an existing product
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDTO>> updateProduct(
            @PathVariable @Positive(message = "Product ID must be positive") Long id,
            @Valid @RequestBody ProductDTO productDTO) {
        
        log.info("PUT request: Update product with id: {}", id);
        ProductDTO updatedProduct = productService.updateProduct(id, productDTO);
        
        return ResponseEntity.ok(
            ApiResponse.<ProductDTO>builder()
                .success(true)
                .message("Product updated successfully")
                .data(updatedProduct)
                .build()
        );
    }

    /**
     * Delete a product
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(
            @PathVariable @Positive(message = "Product ID must be positive") Long id) {
        
        log.info("DELETE request: Delete product with id: {}", id);
        productService.deleteProduct(id);
        
        return ResponseEntity.ok(
            ApiResponse.<Void>builder()
                .success(true)
                .message("Product deleted successfully")
                .build()
        );
    }

    /**
     * Search products by name
     */
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<ProductDTO>>> searchProducts(
            @RequestParam(name = "q") String searchTerm) {
        
        log.info("GET request: Search products with term: {}", searchTerm);
        List<ProductDTO> products = productService.searchProductsByName(searchTerm);
        
        return ResponseEntity.ok(
            ApiResponse.<List<ProductDTO>>builder()
                .success(true)
                .message("Products found: " + products.size())
                .data(products)
                .build()
        );
    }

    /**
     * Get low stock products
     */
    @GetMapping("/stock/low")
    public ResponseEntity<ApiResponse<List<ProductDTO>>> getLowStockProducts(
            @RequestParam(name = "threshold", required = false) Integer threshold) {
        
        log.info("GET request: Get low stock products with threshold: {}", threshold);
        List<ProductDTO> products = productService.getLowStockProducts(threshold != null ? threshold : 10);
        
        return ResponseEntity.ok(
            ApiResponse.<List<ProductDTO>>builder()
                .success(true)
                .message("Low stock products retrieved: " + products.size())
                .data(products)
                .build()
        );
    }

    /**
     * Get product statistics
     */
    @GetMapping("/statistics")
    public ResponseEntity<ApiResponse<ProductStatisticsDTO>> getStatistics() {
        log.info("GET request: Fetch product statistics");
        ProductStatisticsDTO statistics = productService.getStatistics();
        
        return ResponseEntity.ok(
            ApiResponse.<ProductStatisticsDTO>builder()
                .success(true)
                .message("Product statistics retrieved successfully")
                .data(statistics)
                .build()
        );
    }
}
