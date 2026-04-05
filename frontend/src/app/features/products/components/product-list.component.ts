import { CommonModule } from "@angular/common";
import { Component, type OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import type { Router } from "@angular/router";
import type { Product } from "../../../core/models/product.model";
import type { ProductService } from "../../../core/services/product.service";

@Component({
	selector: "app-product-list",
	standalone: true,
	imports: [CommonModule, FormsModule],
	template: `
    <div class="container">
      <div class="header">
        <h1>Products Management</h1>
        <button class="btn btn-primary" (click)="navigateToCreate()">Add New Product</button>
      </div>

      <div class="search-section">
        <input 
          type="text" 
          placeholder="Search products..." 
          [(ngModel)]="searchTerm" 
          (keyup)="onSearch()"
          class="search-input"
        >
        <button class="btn btn-secondary" (click)="onSearch()">Search</button>
        <button class="btn btn-secondary" (click)="resetSearch()">Reset</button>
      </div>

      <div class="message" *ngIf="message" [ngClass]="messageType">
        {{ message }}
      </div>

      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td>{{ product.id }}</td>
              <td>{{ product.name }}</td>
              <td>{{ product.description | slice:0:50 }}...</td>
              <td>\${{ product.price | number:'1.2-2' }}</td>
              <td>{{ product.quantity }}</td>
              <td>{{ product.createdAt | date:'short' }}</td>
              <td>
                <button class="btn btn-sm btn-warning" (click)="navigateToEdit(product.id!)">Edit</button>
                <button class="btn btn-sm btn-danger" (click)="deleteProduct(product.id!)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div *ngIf="products.length === 0" class="no-data">
        No products found
      </div>
    </div>
  `,
	styles: [
		`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }
    h1 {
      margin: 0;
      color: #333;
    }
    .search-section {
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
    }
    .search-input {
      flex: 1;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }
    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
    }
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    .btn-primary:hover {
      background-color: #0056b3;
    }
    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }
    .btn-secondary:hover {
      background-color: #545b62;
    }
    .btn-warning {
      background-color: #ffc107;
      color: black;
    }
    .btn-warning:hover {
      background-color: #e0a800;
    }
    .btn-danger {
      background-color: #dc3545;
      color: white;
    }
    .btn-danger:hover {
      background-color: #c82333;
    }
    .btn-sm {
      padding: 5px 10px;
      font-size: 12px;
      margin-right: 5px;
    }
    .message {
      padding: 12px;
      margin-bottom: 20px;
      border-radius: 4px;
    }
    .success {
      background-color: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }
    .error {
      background-color: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
    .table-responsive {
      overflow-x: auto;
      margin-bottom: 20px;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      background-color: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .table th {
      background-color: #f8f9fa;
      padding: 12px;
      text-align: left;
      font-weight: 600;
      border-bottom: 2px solid #dee2e6;
    }
    .table td {
      padding: 12px;
      border-bottom: 1px solid #dee2e6;
    }
    .table tbody tr:hover {
      background-color: #f8f9fa;
    }
    .no-data {
      text-align: center;
      padding: 40px;
      color: #999;
      font-size: 16px;
    }
  `,
	],
})
export class ProductListComponent implements OnInit {
	products: Product[] = [];
	searchTerm: string = "";
	message: string = "";
	messageType: string = "";
	loading: boolean = false;

	constructor(
		private productService: ProductService,
		private router: Router,
	) {}

	ngOnInit(): void {
		this.loadProducts();
	}

	loadProducts(): void {
		this.loading = true;
		this.productService.getAllProducts().subscribe({
			next: (response) => {
				this.products = response.data || [];
				this.loading = false;
			},
			error: (error) => {
				this.showMessage("Error loading products", "error");
				this.loading = false;
			},
		});
	}

	onSearch(): void {
		if (this.searchTerm.trim() === "") {
			this.loadProducts();
			return;
		}

		this.loading = true;
		this.productService.searchProducts(this.searchTerm).subscribe({
			next: (response) => {
				this.products = response.data || [];
				this.loading = false;
			},
			error: (error) => {
				this.showMessage("Error searching products", "error");
				this.loading = false;
			},
		});
	}

	resetSearch(): void {
		this.searchTerm = "";
		this.loadProducts();
	}

	deleteProduct(id: number): void {
		if (confirm("Are you sure you want to delete this product?")) {
			this.productService.deleteProduct(id).subscribe({
				next: (response) => {
					this.showMessage("Product deleted successfully", "success");
					this.loadProducts();
				},
				error: (error) => {
					this.showMessage("Error deleting product", "error");
				},
			});
		}
	}

	navigateToCreate(): void {
		this.router.navigate(["/products/create"]);
	}

	navigateToEdit(id: number): void {
		this.router.navigate(["/products/edit", id]);
	}

	private showMessage(message: string, type: string): void {
		this.message = message;
		this.messageType = type;
		setTimeout(() => {
			this.message = "";
		}, 3000);
	}
}
