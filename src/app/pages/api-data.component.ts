import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Post } from '../core/api.service';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h1>API Data</h1>

      <button class="btn" (click)="reload()" [disabled]="loading()">Reload</button>

      <div *ngIf="loading()" class="muted">Loading posts…</div>
      <div *ngIf="error()" class="error">Error: {{ error() }}</div>

      <ul *ngIf="!loading() && !error()" class="cards">
        <li *ngFor="let p of posts()" class="card">
          <h3>#{{ p.id }} — {{ p.title }}</h3>
          <p>{{ p.body }}</p>
        </li>
      </ul>
    </section>
  `,
  styles: [`
    h1 { font-size:1.5rem; margin-bottom:1rem; }
    .btn { border:1px solid #d1d5db; padding:0.4rem 0.8rem; border-radius:0.5rem; background:#fff; cursor:pointer; }
    .btn:disabled { opacity:0.6; cursor:not-allowed; }
    .muted { color:#6b7280; margin-top:1rem; }
    .error { color:#b91c1c; margin-top:1rem; }
    .cards { display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap:1rem; margin-top:1rem; }
    .card { border:1px solid #e5e7eb; border-radius:0.75rem; padding:0.75rem; background:#fff; }
    h3 { margin:0 0 0.5rem; font-size:1rem; }
  `]
})
export class ApiDataComponent implements OnInit {
  posts = signal<Post[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetch();
  }

  reload() { this.fetch(); }

  private fetch() {
    this.loading.set(true);
    this.error.set(null);
    this.api.getPosts().subscribe({
      next: data => { this.posts.set(data.slice(0, 12)); this.loading.set(false); },
      error: err => { this.error.set(String(err?.message ?? err)); this.loading.set(false); }
    });
  }
}
