import { CommonModule } from "@angular/common";
import { Component, type OnInit } from "@angular/core";
import {
	type FormBuilder,
	type FormGroup,
	FormsModule,
	ReactiveFormsModule,
	Validators,
} from "@angular/forms";
import type { ActivatedRoute, Router } from "@angular/router";
import type { Product } from "../../../core/models/product.model";
import type { ProductService } from "../../../core/services/product.service";

@Component({
	selector: "app-product-form",
	standalone: true,
	imports: [CommonModule, FormsModule, ReactiveFormsModule],
	template: `
    <div class="form-container">
      <div class="form-header">
        <h1>{{ isEdit ? 'Edit Product' : 'Create New Product' }}</h1>
      </div>

      <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label for="name">Product Name *</label>
          <input 
            type="text" 
            id="name" 
            formControlName="name" 
            class="form-control"
            placeholder="Enter product name"
          >
          <div class="error-message" *ngIf="isFieldInvalid('name')">
            Product name is required
          </div>
        </div>

        <div class="form-group">
          <label for="description">Description</label>
          <textarea 
            id="description" 
            formControlName="description" 
            class="form-control" 
            rows="4"
            placeholder="Enter product description"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="price">Price *</label>
            <input 
              type="number" 
              id="price" 
              formControlName="price" 
              class="form-control"
              placeholder="0.00"
              step="0.01"
              min="0"
            >
            <div class="error-message" *ngIf="isFieldInvalid('price')">
              Price must be greater than 0
            </div>
          </div>

          <div class="form-group">
            <label for="quantity">Quantity *</label>
            <input 
              type="number" 
              id="quantity" 
              formControlName="quantity" 
              class="form-control"
              placeholder="0"
              min="0"
            >
            <div class="error-message" *ngIf="isFieldInvalid('quantity')">
              Quantity cannot be negative
            </div>
          </div>
        </div>

        <div class="message" *ngIf="message" [ngClass]="messageType">
          {{ message }}
        </div>

        <div class="button-group">
          <button type="submit" class="btn btn-primary" [disabled]="!productForm.valid || loading">
            {{ loading ? 'Processing...' : (isEdit ? 'Update Product' : 'Create Product') }}
          </button>
          <button type="button" class="btn btn-secondary" (click)="cancel()">
            Cancel
          </button>
        </div>
      </form>
    </div>
  `,
	styles: [
		`
    .form-container {
      max-width: 600px;
      margin: 40px auto;
      padding: 30px;
      background-color: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    .form-header {
      margin-bottom: 30px;
      border-bottom: 2px solid #007bff;
      padding-bottom: 15px;
    }
    h1 {
      margin: 0;
      color: #333;
      font-size: 24px;
    }
    .form-group {
      margin-bottom: 20px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: #333;
    }
    .form-control {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
    }
    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0,123,255,0.25);
    }
    .error-message {
      color: #dc3545;
      font-size: 12px;
      margin-top: 5px;
    }
    .message {
      padding: 12px;
      margin-bottom: 20px;
      border-radius: 4px;
      text-align: center;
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
    .button-group {
      display: flex;
      gap: 10px;
      margin-top: 30px;
    }
    .btn {
      flex: 1;
      padding: 12px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.3s ease;
    }
    .btn-primary {
      background-color: #007bff;
      color: white;
    }
    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }
    .btn-primary:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }
    .btn-secondary:hover {
      background-color: #545b62;
    }
  `,
	],
})
export class ProductFormComponent implements OnInit {
	productForm: FormGroup;
	isEdit: boolean = false;
	loading: boolean = false;
	message: string = "";
	messageType: string = "";
	productId: number | null = null;

	constructor(
		private fb: FormBuilder,
		private productService: ProductService,
		private route: ActivatedRoute,
		private router: Router,
	) {
		this.productForm = this.fb.group({
			name: ["", [Validators.required, Validators.minLength(3)]],
			description: [""],
			price: ["", [Validators.required, Validators.min(0.01)]],
			quantity: ["", [Validators.required, Validators.min(0)]],
		});
	}

	ngOnInit(): void {
		this.route.params.subscribe((params) => {
			if (params["id"]) {
				this.isEdit = true;
				this.productId = params["id"];
				this.loadProduct(this.productId);
			}
		});
	}

	loadProduct(id: number): void {
		this.loading = true;
		this.productService.getProductById(id).subscribe({
			next: (response) => {
				if (response.data) {
					this.productForm.patchValue(response.data);
				}
				this.loading = false;
			},
			error: (error) => {
				this.showMessage("Error loading product", "error");
				this.loading = false;
			},
		});
	}

	onSubmit(): void {
		if (this.productForm.invalid) return;

		this.loading = true;
		const product: Product = this.productForm.value;

		const operation =
			this.isEdit && this.productId
				? this.productService.updateProduct(this.productId, product)
				: this.productService.createProduct(product);

		operation.subscribe({
			next: (response) => {
				this.showMessage(
					this.isEdit
						? "Product updated successfully"
						: "Product created successfully",
					"success",
				);
				setTimeout(() => {
					this.router.navigate(["/products"]);
				}, 1000);
			},
			error: (error) => {
				this.showMessage("Error saving product", "error");
				this.loading = false;
			},
		});
	}

	cancel(): void {
		this.router.navigate(["/products"]);
	}

	isFieldInvalid(fieldName: string): boolean {
		const field = this.productForm.get(fieldName);
		return !!(field && field.invalid && (field.dirty || field.touched));
	}

	private showMessage(message: string, type: string): void {
		this.message = message;
		this.messageType = type;
		if (type === "error") {
			setTimeout(() => {
				this.message = "";
			}, 3000);
		}
	}
}
