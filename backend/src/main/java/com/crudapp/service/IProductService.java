package com.crudapp.service;

import com.crudapp.dto.ProductDTO;
import java.util.List;

public interface IProductService {

    /**
     * Get all products
     */
    List<ProductDTO> getAllProducts();

    /**
     * Get product by ID
     */
    ProductDTO getProductById(Long id);

    /**
     * Create a new product
     */
    ProductDTO createProduct(ProductDTO productDTO);

    /**
     * Update an existing product
     */
    ProductDTO updateProduct(Long id, ProductDTO productDTO);

    /**
     * Delete a product
     */
    void deleteProduct(Long id);

    /**
     * Search products by name
     */
    List<ProductDTO> searchProductsByName(String searchTerm);

    /**
     * Get low stock products
     */
    List<ProductDTO> getLowStockProducts(Integer threshold);

    /**
     * Get product statistics
     */
    ProductStatisticsDTO getStatistics();
}
