# Spring Boot Backend API

Enterprise-grade REST API for Product Management built with Spring Boot, following SOLID principles and FAANG patterns.

## Architecture

### Project Structure

```
src/
├── main/java/com/crudapp/
│   ├── CrudAppApplication.java       # Main entry point
│   ├── config/                       # Configuration classes
│   │   ├── CorsConfig.java
│   │   └── ModelMapperConfig.java
│   ├── controller/                   # REST Controllers
│   │   └── ProductController.java
│   ├── service/                      # Business Logic
│   │   ├── IProductService.java      # Service interface
│   │   ├── impl/
│   │   │   └── ProductServiceImpl.java
│   │   └── ProductStatisticsDTO.java
│   ├── repository/                   # Data Access
│   │   └── ProductRepository.java
│   ├── entity/                       # JPA Entities
│   │   └── Product.java
│   ├── dto/                          # Data Transfer Objects
│   │   ├── ProductDTO.java
│   │   └── ApiResponse.java
│   ├── exception/                    # Custom Exceptions
│   │   ├── ResourceNotFoundException.java
│   │   ├── InvalidRequestException.java
│   │   └── GlobalExceptionHandler.java
│   └── util/                         # Utilities
└── resources/
    └── application.properties         # Configuration
```

### Design Patterns

1. **Layered Architecture**
   - Clear separation of concerns
   - Independent layers can be tested
   - Easy to maintain and extend

2. **Dependency Injection**
   - Spring IoC Container
   - Constructor injection for required dependencies
   - Loose coupling between classes

3. **Service Abstraction**
   - Interface-based services
   - Easy to mock for testing
   - Multiple implementations possible

4. **DTO Pattern**
   - Separation of API contract from database model
   - Validation at API boundary
   - Flexibility to change database without breaking API

5. **Repository Pattern**
   - Abstract data access logic
   - Easy to switch implementations
   - Spring Data JPA handles boilerplate

6. **Global Exception Handling**
   - Centralized error handling with @RestControllerAdvice
   - Consistent error response format
   - Proper HTTP status codes

## Configuration

### Application Properties

Located in `src/main/resources/application.properties`:

```properties
# Server
server.port=8080
server.servlet.context-path=/api

# Database (H2 - Development)
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=false

# CORS
app.cors.allowed-origins=http://localhost:4200
app.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
```

### Database Schema

**Products Table:**
```sql
CREATE TABLE products (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DOUBLE NOT NULL,
    quantity INT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP
);
```

## API Endpoints

### Get All Products
```
GET /api/products
```

**Response:**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Laptop",
      "description": "High-performance laptop",
      "price": 999.99,
      "quantity": 10,
      "createdAt": "2024-01-15T10:30:00",
      "updatedAt": "2024-01-15T10:30:00"
    }
  ]
}
```

### Get Product by ID
```
GET /api/products/{id}
```

### Create Product
```
POST /api/products
Content-Type: application/json

{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "quantity": 10
}
```

### Update Product
```
PUT /api/products/{id}
Content-Type: application/json

{
  "name": "Updated Laptop",
  "description": "Updated description",
  "price": 1099.99,
  "quantity": 15
}
```

### Delete Product
```
DELETE /api/products/{id}
```

### Search Products
```
GET /api/products/search?q=laptop
```

### Get Low Stock Products
```
GET /api/products/stock/low?threshold=10
```

### Get Statistics
```
GET /api/products/statistics
```

**Response:**
```json
{
  "success": true,
  "message": "Product statistics retrieved successfully",
  "data": {
    "totalProducts": 5,
    "totalQuantity": 50,
    "totalInventoryValue": 4999.95,
    "averagePrice": 999.99,
    "maxPrice": 1299.99,
    "minPrice": 299.99
  }
}
```

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "errors": {
    "field": "error message"
  },
  "timestamp": 1234567890
}
```

### HTTP Status Codes
- **200 OK**: Successful GET
- **201 Created**: Successful POST
- **400 Bad Request**: Invalid input
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

## Data Validation

### Backend Validation (ProductDTO)

```java
@NotBlank(message = "Product name is required")
@Size(min = 3, max = 255)
private String name;

@NotNull(message = "Price is required")
@Positive(message = "Price must be positive")
private Double price;

@NotNull(message = "Quantity is required")
@PositiveOrZero(message = "Quantity cannot be negative")
private Integer quantity;
```

## Running the Application

### Development
```bash
mvn spring-boot:run
```

### Build Production JAR
```bash
mvn clean package
```

### Run JAR
```bash
java -jar target/crudapp-1.0.0.jar
```

## Testing

### Unit Tests
```bash
mvn test
```

### Integration Tests
Create tests in `src/test/java/com/crudapp/`

Example:
```java
@SpringBootTest
class ProductServiceImplTest {
    
    @Autowired
    private ProductService productService;
    
    @Test
    void testCreateProduct() {
        // Test implementation
    }
}
```

## Logging

Logging is configured in `application.properties`:

```properties
logging.level.root=INFO
logging.level.com.crudapp=DEBUG
logging.level.org.springframework.web=DEBUG
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %msg%n
```

## Performance Considerations

1. **Database Indexing**
   - Create indexes on frequently queried fields
   - Add index on product name for search

2. **Pagination**
   - Consider adding pagination for large datasets
   - Spring Data JPA supports `Page<T>` and `Pageable`

3. **Caching**
   - Use Spring Cache abstraction
   - Cache frequently accessed data

4. **Lazy Loading**
   - Use @Lazy annotation for related entities
   - Avoid N+1 query problems

## Security Considerations

1. **Input Validation**
   - Always validate user input
   - Use constrain annotations on DTOs

2. **SQL Injection**
   - Spring Data JPA prevents SQL injection
   - Always use parameterized queries

3. **CORS**
   - Configure CORS for frontend origin
   - Restrict HTTP methods as needed

4. **Rate Limiting** (Optional enhancement)
   - Implement rate limiting for API endpoints
   - Use libraries like Resilience4j

## Database Migration

For production, consider using Flyway or Liquibase:

```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
```

Create migration files in `src/main/resources/db/migration/`

## Monitoring & Metrics

Consider adding Spring Boot Actuator:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

Access metrics at: `http://localhost:8080/admin/actuator`

## Dependencies

- **Spring Boot Starter Web**: REST API framework
- **Spring Boot Starter Data JPA**: ORM framework
- **Lombok**: Reduce boilerplate code
- **ModelMapper**: DTO conversion
- **Spring Boot Starter Validation**: Input validation
- **H2 Database**: Development database
- **Spring Boot Starter Logging**: Logging framework

## Code Quality

### SOLID Principles Implemented

1. **Single Responsibility**
   - Each class has one reason to change
   - ProductService handles business logic only

2. **Open/Closed**
   - Open for extension via interfaces
   - ProductRepository extensible

3. **Liskov Substitution**
   - Services implement interfaces
   - Can switch implementations easily

4. **Interface Segregation**
   - IProductService has focused methods
   - Clients depend only on what they use

5. **Dependency Inversion**
   - Depend on abstractions (interfaces)
   - Spring IoC handles concrete implementations

## Future Enhancements

1. Add authentication and authorization
2. Implement pagination for list endpoints
3. Add advanced search filters
4. Implement caching strategy
5. Add API documentation with Swagger/OpenAPI
6. Implement rate limiting
7. Add audit logging
8. Implement soft deletes
9. Add batch operations
10. Implement event-driven architecture

## References

- [Spring Boot Official Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [Jakarta Bean Validation](https://beanvalidation.org/)
- [Google Java Style Guide](https://google.github.io/styleguide/javaguide.html)

