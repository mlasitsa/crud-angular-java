package com.crudapp.service;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductStatisticsDTO {
    private Long totalProducts;
    private Integer totalQuantity;
    private Double totalInventoryValue;
    private Double averagePrice;
    private Double maxPrice;
    private Double minPrice;
}
