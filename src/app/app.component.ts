import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <div class="container">
        <div class="nav-brand">
          <h1>Claude Angular App</h1>
        </div>
        <ul class="nav-menu">
          <li><a routerLink="/" class="nav-link">Home</a></li>
          <li><a routerLink="/contact" class="nav-link">Contact</a></li>
        </ul>
      </div>
    </nav>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar {
      background-color: #343a40;
      color: white;
      padding: 1rem 0;
      margin-bottom: 2rem;
    }
    
    .navbar .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .nav-brand h1 {
      margin: 0;
      font-size: 1.5rem;
    }
    
    .nav-menu {
      list-style: none;
      display: flex;
      gap: 2rem;
    }
    
    .nav-link {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background-color 0.3s ease;
    }
    
    .nav-link:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  `]
})
export class AppComponent {
  title = 'claude-angular-app';
}