import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="wrap">
      <h1>Angular 20 — Assignment</h1>
      <p class="sub">Routing + HttpClient + Reactive Form.</p>

      <nav class="links">
        <a routerLink="/api-data">Go to API Data</a>
        <a routerLink="/form">Go to Form</a>
      </nav>

      <h2>Features</h2>
      <ul class="list">
        <li>Client-side routing with <code>provideRouter</code></li>
        <li>Service that fetches from a public API (jsonplaceholder)</li>
        <li>Reactive form with basic validation</li>
      </ul>

      <h2>How I run it</h2>
      <pre class="code">
ng serve      # dev server
ng build      # production build
      </pre>

      <h2>Notes</h2>
      <ul class="list">
        <li>No SSR — this is a plain SPA.</li>
        <li>Using new Angular control flow (<code>&#64;if</code>/<code>&#64;for</code>) instead of <code>*ngIf</code>/<code>*ngFor</code>.</li>
        <li>If API page looks empty, hit “Reload” there — it shows errors if the API is down.</li>
      </ul>
    </section>
  `,
  styles: [`
    .wrap { max-width: 860px; margin: 0 auto; padding: 1rem; }
    h1 { font-size: 1.75rem; margin: 0 0 .5rem; }
    .sub { color: #4b5563; margin-bottom: 1rem; }
    .links { display: flex; gap: .5rem; margin: 1rem 0 1.25rem; }
    .links a { border: 1px solid #d1d5db; padding: .4rem .7rem; border-radius: .5rem; text-decoration: none; color: #111827; }
    .links a:hover { background: #f3f4f6; }
    h2 { font-size: 1.125rem; margin: 1.1rem 0 .5rem; }
    .list { padding-left: 1rem; }
    .list li { margin: .25rem 0; }
    .code { background: #f9fafb; border: 1px solid #e5e7eb; padding: .75rem; border-radius: .5rem; overflow-x: auto; }
  `]
})
export class HomeComponent {}
