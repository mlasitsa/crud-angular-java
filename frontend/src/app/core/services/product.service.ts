import { type HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import type { Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import type { ApiResponse } from "../models/api-response.model";
import type { Product } from "../models/product.model";
import type { ProductStatistics } from "../models/statistics.model";

@Injectable({
	providedIn: "root",
})
export class ProductService {
	private apiUrl = `${environment.apiUrl}/products`;

	constructor(private http: HttpClient) {}

	/**
	 * Get all products
	 */
	getAllProducts(): Observable<ApiResponse<Product[]>> {
		return this.http.get<ApiResponse<Product[]>>(this.apiUrl);
	}

	/**
	 * Get product by ID
	 */
	getProductById(id: number): Observable<ApiResponse<Product>> {
		return this.http.get<ApiResponse<Product>>(`${this.apiUrl}/${id}`);
	}

	/**
	 * Create a new product
	 */
	createProduct(product: Product): Observable<ApiResponse<Product>> {
		return this.http.post<ApiResponse<Product>>(this.apiUrl, product);
	}

	/**
	 * Update an existing product
	 */
	updateProduct(
		id: number,
		product: Product,
	): Observable<ApiResponse<Product>> {
		return this.http.put<ApiResponse<Product>>(`${this.apiUrl}/${id}`, product);
	}

	/**
	 * Delete a product
	 */
	deleteProduct(id: number): Observable<ApiResponse<void>> {
		return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
	}

	/**
	 * Search products by name
	 */
	searchProducts(searchTerm: string): Observable<ApiResponse<Product[]>> {
		const params = new HttpParams().set("q", searchTerm);
		const url = `${this.apiUrl}/search`;
		return this.http.get<ApiResponse<Product[]>>(url, { params });
	}

	/**
	 * Get low stock products
	 */
	getLowStockProducts(threshold?: number): Observable<ApiResponse<Product[]>> {
		let params = new HttpParams();
		if (threshold) {
			params = params.set("threshold", threshold.toString());
		}
		const url = `${this.apiUrl}/stock/low`;
		return this.http.get<ApiResponse<Product[]>>(url, { params });
	}

	/**
	 * Get product statistics
	 */
	getStatistics(): Observable<ApiResponse<ProductStatistics>> {
		const url = `${this.apiUrl}/statistics`;
		return this.http.get<ApiResponse<ProductStatistics>>(url);
	}
}
