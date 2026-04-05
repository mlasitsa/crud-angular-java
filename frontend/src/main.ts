import {
	HTTP_INTERCEPTORS,
	provideHttpClient,
	withInterceptors,
} from "@angular/common/http";
import { bootstrapApplication } from "@angular/platform-browser";
import { provideRouter } from "@angular/router";
import { AppComponent } from "./app/app.component";
import { AppRoutingModule } from "./app/app-routing.module";
import { AuthInterceptor } from "./app/core/interceptors/auth.interceptor";
import { ErrorInterceptor } from "./app/core/interceptors/error.interceptor";

export const routes = AppRoutingModule;

bootstrapApplication(AppComponent, {
	providers: [
		provideRouter([
			{ path: "", redirectTo: "/dashboard", pathMatch: "full" },
			{
				path: "dashboard",
				loadComponent: () =>
					import(
						"./app/features/dashboard/components/dashboard.component"
					).then((m) => m.DashboardComponent),
			},
			{
				path: "products",
				loadComponent: () =>
					import(
						"./app/features/products/components/product-list.component"
					).then((m) => m.ProductListComponent),
			},
			{
				path: "products/create",
				loadComponent: () =>
					import(
						"./app/features/products/components/product-form.component"
					).then((m) => m.ProductFormComponent),
			},
			{
				path: "products/edit/:id",
				loadComponent: () =>
					import(
						"./app/features/products/components/product-form.component"
					).then((m) => m.ProductFormComponent),
			},
			{ path: "**", redirectTo: "/dashboard" },
		]),
		provideHttpClient(),
		{ provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
		{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
	],
}).catch((err) => console.error(err));
