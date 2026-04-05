import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { NavbarComponent } from "./shared/components/navbar.component";

@Component({
	selector: "app-root",
	standalone: true,
	imports: [CommonModule, RouterOutlet, NavbarComponent],
	template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
    <footer class="footer">
      <p>&copy; 2024 CRUD Application. All rights reserved.</p>
    </footer>
  `,
	styles: [
		`
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;
    }
    .main-content {
      flex: 1;
      background-color: #f5f5f5;
      overflow-y: auto;
    }
    .footer {
      background-color: #2c3e50;
      color: #ecf0f1;
      text-align: center;
      padding: 20px;
      margin-top: auto;
    }
    .footer p {
      margin: 0;
      font-size: 14px;
    }
  `,
	],
})
export class AppComponent {
	title = "CRUD Application";
}
