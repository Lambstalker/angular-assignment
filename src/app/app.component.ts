import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="nav">
      <a class="brand" routerLink="/">Angular Client App</a>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/api-data" routerLinkActive="active">API Data</a>
        <a routerLink="/form" routerLinkActive="active">Form</a>
      </nav>
    </header>

    <main class="container">
      <router-outlet />
    </main>

    <footer class="footer">
      <span>© {{ year }} — Deployed demo</span>
    </footer>
  `,
  styles: [`
    :host { display:block; min-height:100dvh; }
    .nav { display:flex; gap:1rem; align-items:center; padding:1rem 1.25rem; border-bottom:1px solid #e5e7eb; position:sticky; top:0; background:#fff; }
    .brand { font-weight:700; margin-right:auto; text-decoration:none; color:#111827; }
    nav a { text-decoration:none; color:#374151; padding:0.4rem 0.6rem; border-radius:0.5rem; }
    nav a.active, nav a:hover { background:#f3f4f6; }
    .container { max-width:960px; margin:2rem auto; padding:0 1rem; }
    .footer { margin-top:auto; padding:1rem; text-align:center; color:#6b7280; border-top:1px solid #e5e7eb; }
  `]
})
export class AppComponent {
  year = new Date().getFullYear();
}
