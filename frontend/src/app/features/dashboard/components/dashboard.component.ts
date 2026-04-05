import { CommonModule } from "@angular/common";
import { Component, type OnInit } from "@angular/core";
import type { ProductStatistics } from "../../../core/models/statistics.model";
import type { ProductService } from "../../../core/services/product.service";

@Component({
	selector: "app-dashboard",
	standalone: true,
	imports: [CommonModule],
	template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <h1>Product Statistics Dashboard</h1>
        <button class="btn btn-primary" (click)="refreshStatistics()">Refresh</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon total-products">📦</div>
          <div class="stat-content">
            <h3>Total Products</h3>
            <p class="stat-value">{{ statistics?.totalProducts || 0 }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon total-quantity">📊</div>
          <div class="stat-content">
            <h3>Total Quantity</h3>
            <p class="stat-value">{{ statistics?.totalQuantity || 0 }} units</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon inventory-value">💰</div>
          <div class="stat-content">
            <h3>Inventory Value</h3>
            <p class="stat-value">\${{ statistics?.totalInventoryValue | number:'1.2-2' || 0 }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon average-price">💵</div>
          <div class="stat-content">
            <h3>Average Price</h3>
            <p class="stat-value">\${{ statistics?.averagePrice | number:'1.2-2' || 0 }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon max-price">📈</div>
          <div class="stat-content">
            <h3>Max Price</h3>
            <p class="stat-value">\${{ statistics?.maxPrice | number:'1.2-2' || 0 }}</p>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon min-price">📉</div>
          <div class="stat-content">
            <h3>Min Price</h3>
            <p class="stat-value">\${{ statistics?.minPrice | number:'1.2-2' || 0 }}</p>
          </div>
        </div>
      </div>

      <div class="message" *ngIf="message" [ngClass]="messageType">
        {{ message }}
      </div>
    </div>
  `,
	styles: [
		`
    .dashboard-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 30px 20px;
    }
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 40px;
      border-bottom: 2px solid #007bff;
      padding-bottom: 20px;
    }
    h1 {
      margin: 0;
      color: #333;
      font-size: 32px;
    }
    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.3s ease;
      background-color: #007bff;
      color: white;
    }
    .btn:hover {
      background-color: #0056b3;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    .stat-card {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .stat-icon {
      font-size: 40px;
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }
    .total-products {
      background-color: #e3f2fd;
    }
    .total-quantity {
      background-color: #f3e5f5;
    }
    .inventory-value {
      background-color: #e8f5e9;
    }
    .average-price {
      background-color: #fff3e0;
    }
    .max-price {
      background-color: #fce4ec;
    }
    .min-price {
      background-color: #e0f2f1;
    }
    .stat-content h3 {
      margin: 0;
      color: #666;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .stat-value {
      margin: 8px 0 0 0;
      font-size: 24px;
      font-weight: 700;
      color: #333;
    }
    .message {
      padding: 12px;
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
  `,
	],
})
export class DashboardComponent implements OnInit {
	statistics: ProductStatistics | null = null;
	message: string = "";
	messageType: string = "";
	loading: boolean = false;

	constructor(private productService: ProductService) {}

	ngOnInit(): void {
		this.loadStatistics();
	}

	loadStatistics(): void {
		this.loading = true;
		this.productService.getStatistics().subscribe({
			next: (response) => {
				this.statistics = response.data || null;
				this.loading = false;
			},
			error: (error) => {
				this.showMessage("Error loading statistics", "error");
				this.loading = false;
			},
		});
	}

	refreshStatistics(): void {
		this.loadStatistics();
	}

	private showMessage(message: string, type: string): void {
		this.message = message;
		this.messageType = type;
		setTimeout(() => {
			this.message = "";
		}, 3000);
	}
}
