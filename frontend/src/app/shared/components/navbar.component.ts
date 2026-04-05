import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { type Router, RouterModule } from "@angular/router";

@Component({
	selector: "app-navbar",
	standalone: true,
	imports: [CommonModule, RouterModule],
	template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand" (click)="navigateTo('/')">
          <span class="logo">🏢</span>
          <span class="brand-name">CRUD App</span>
        </div>
        
        <ul class="navbar-menu">
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/products" routerLinkActive="active">Products</a></li>
        </ul>
      </div>
    </nav>
  `,
	styles: [
		`
    .navbar {
      background-color: #2c3e50;
      padding: 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .navbar-container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 20px;
      height: 70px;
    }
    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      transition: opacity 0.3s ease;
    }
    .navbar-brand:hover {
      opacity: 0.8;
    }
    .logo {
      font-size: 28px;
    }
    .brand-name {
      font-size: 20px;
      font-weight: bold;
      color: white;
      letter-spacing: 1px;
    }
    .navbar-menu {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
      gap: 30px;
    }
    .navbar-menu a {
      color: #ecf0f1;
      text-decoration: none;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 4px;
      transition: all 0.3s ease;
      display: block;
    }
    .navbar-menu a:hover {
      color: white;
      background-color: rgba(255,255,255,0.1);
    }
    .navbar-menu a.active {
      color: white;
      background-color: #007bff;
    }
  `,
	],
})
export class NavbarComponent {
	constructor(private router: Router) {}

	navigateTo(path: string): void {
		this.router.navigate([path]);
	}
}
