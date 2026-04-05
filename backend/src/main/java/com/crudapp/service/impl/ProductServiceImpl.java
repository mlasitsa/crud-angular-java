package com.crudapp.service.impl;

import com.crudapp.dto.ProductDTO;
import com.crudapp.entity.Product;
import com.crudapp.exception.InvalidRequestException;
import com.crudapp.exception.ResourceNotFoundException;
import com.crudapp.repository.ProductRepository;
import com.crudapp.service.IProductService;
import com.crudapp.service.ProductStatisticsDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
@Slf4j
public class ProductServiceImpl implements IProductService {

    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> getAllProducts() {
        log.info("Fetching all products");
        return productRepository.findAll()
                .stream()
                .map(product -> modelMapper.map(product, ProductDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDTO getProductById(Long id) {
        log.info("Fetching product with id: {}", id);
        validateProductId(id);
        
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        
        return modelMapper.map(product, ProductDTO.class);
    }

    @Override
    public ProductDTO createProduct(ProductDTO productDTO) {
        log.info("Creating new product with name: {}", productDTO.getName());
        
        validateProductDTO(productDTO);
        
        // Check for duplicate product name
        if (productRepository.findByNameIgnoreCase(productDTO.getName()).isPresent()) {
            throw new InvalidRequestException("Product with name '" + productDTO.getName() + "' already exists");
        }
        
        Product product = modelMapper.map(productDTO, Product.class);
        Product savedProduct = productRepository.save(product);
        
        log.info("Product created successfully with id: {}", savedProduct.getId());
        return modelMapper.map(savedProduct, ProductDTO.class);
    }

    @Override
    public ProductDTO updateProduct(Long id, ProductDTO productDTO) {
        log.info("Updating product with id: {}", id);
        
        validateProductId(id);
        validateProductDTO(productDTO);
        
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        
        // Check if name is being changed and if it already exists
        if (!existingProduct.getName().equalsIgnoreCase(productDTO.getName()) &&
            productRepository.findByNameIgnoreCase(productDTO.getName()).isPresent()) {
            throw new InvalidRequestException("Product with name '" + productDTO.getName() + "' already exists");
        }
        
        existingProduct.setName(productDTO.getName());
        existingProduct.setDescription(productDTO.getDescription());
        existingProduct.setPrice(productDTO.getPrice());
        existingProduct.setQuantity(productDTO.getQuantity());
        
        Product updatedProduct = productRepository.save(existingProduct);
        
        log.info("Product updated successfully with id: {}", id);
        return modelMapper.map(updatedProduct, ProductDTO.class);
    }

    @Override
    public void deleteProduct(Long id) {
        log.info("Deleting product with id: {}", id);
        
        validateProductId(id);
        
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found with id: " + id);
        }
        
        productRepository.deleteById(id);
        log.info("Product deleted successfully with id: {}", id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> searchProductsByName(String searchTerm) {
        log.info("Searching products with search term: {}", searchTerm);
        
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            throw new InvalidRequestException("Search term cannot be empty");
        }
        
        return productRepository.searchByName(searchTerm)
                .stream()
                .map(product -> modelMapper.map(product, ProductDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDTO> getLowStockProducts(Integer threshold) {
        log.info("Fetching low stock products with threshold: {}", threshold);
        
        if (threshold == null || threshold < 0) {
            threshold = 10;
        }
        
        return productRepository.findLowStockProducts(threshold)
                .stream()
                .map(product -> modelMapper.map(product, ProductDTO.class))
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ProductStatisticsDTO getStatistics() {
        log.info("Fetching product statistics");
        
        List<Product> allProducts = productRepository.findAll();
        
        if (allProducts.isEmpty()) {
            return ProductStatisticsDTO.builder()
                    .totalProducts(0L)
                    .totalQuantity(0)
                    .totalInventoryValue(0.0)
                    .averagePrice(0.0)
                    .maxPrice(0.0)
                    .minPrice(0.0)
                    .build();
        }
        
        long totalProducts = allProducts.size();
        int totalQuantity = allProducts.stream()
                .mapToInt(Product::getQuantity)
                .sum();
        
        double totalInventoryValue = allProducts.stream()
                .mapToDouble(p -> p.getPrice() * p.getQuantity())
                .sum();
        
        double averagePrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .average()
                .orElse(0.0);
        
        double maxPrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .max()
                .orElse(0.0);
        
        double minPrice = allProducts.stream()
                .mapToDouble(Product::getPrice)
                .min()
                .orElse(0.0);
        
        return ProductStatisticsDTO.builder()
                .totalProducts(totalProducts)
                .totalQuantity(totalQuantity)
                .totalInventoryValue(totalInventoryValue)
                .averagePrice(averagePrice)
                .maxPrice(maxPrice)
                .minPrice(minPrice)
                .build();
    }

    private void validateProductId(Long id) {
        if (id == null || id <= 0) {
            throw new InvalidRequestException("Invalid product ID");
        }
    }

    private void validateProductDTO(ProductDTO productDTO) {
        if (productDTO == null) {
            throw new InvalidRequestException("Product data cannot be null");
        }
        
        if (productDTO.getName() == null || productDTO.getName().trim().isEmpty()) {
            throw new InvalidRequestException("Product name is required");
        }
        
        if (productDTO.getPrice() == null || productDTO.getPrice() <= 0) {
            throw new InvalidRequestException("Product price must be greater than 0");
        }
        
        if (productDTO.getQuantity() == null || productDTO.getQuantity() < 0) {
            throw new InvalidRequestException("Product quantity cannot be negative");
        }
    }
}
