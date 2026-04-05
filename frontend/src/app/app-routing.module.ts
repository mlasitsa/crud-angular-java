import { NgModule } from "@angular/core";
import { RouterModule, type Routes } from "@angular/router";
import { DashboardComponent } from "./features/dashboard/components/dashboard.component";
import { ProductFormComponent } from "./features/products/components/product-form.component";
import { ProductListComponent } from "./features/products/components/product-list.component";

const routes: Routes = [
	{ path: "", redirectTo: "/dashboard", pathMatch: "full" },
	{ path: "dashboard", component: DashboardComponent },
	{ path: "products", component: ProductListComponent },
	{ path: "products/create", component: ProductFormComponent },
	{ path: "products/edit/:id", component: ProductFormComponent },
	{ path: "**", redirectTo: "/dashboard" },
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
