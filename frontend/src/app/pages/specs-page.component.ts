import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioApiService } from '../services/portfolio-api.service';

@Component({
  selector: 'app-specs-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="specs-wrap">
      <div class="top-row">
        <a routerLink="/" class="adesivo back-pill">← Back to the world</a>
        <span class="pillola" [class.pillola-verde]="api.backendOnline()" [class.pillola-gialla]="!api.backendOnline()">
          {{ api.backendOnline() ? 'Spring Boot API Online (:8080)' : 'Static Fallback Active' }}
        </span>
      </div>

      <section class="hero adesivo">
        <h1>How this site is built</h1>
        <p>
          Modeled faithfully after <strong>alessiobiscotto.com/en/</strong>'s playful neobrutalist sticker-book UI
          and three interactive 3D worlds—re-engineered with <strong>Angular 22 + TypeScript</strong> on the frontend,
          <strong>Three.js</strong> for real-time WebGL worlds &amp; custom procedural avatar, and a
          <strong>Java 17 + Spring Boot 3.4</strong> REST API backend.
        </p>
      </section>

      <div class="specs-grid">
        @for (s of api.specs(); track s.name) {
          <article class="spec-card adesivo">
            <span class="pillola pillola-blu">{{ s.category }}</span>
            <h3>{{ s.name }}</h3>
            <div class="role">{{ s.role }}</div>
            <p>{{ s.detail }}</p>
          </article>
        }
      </div>

      <section class="endpoints adesivo">
        <h2>Spring Boot REST API Endpoints</h2>
        <div class="ep-list">
          <code>GET /api/health</code>
          <code>GET /api/profile</code>
          <code>GET /api/projects?category=Full+Stack</code>
          <code>GET /api/projects/&#123;slug&#125;</code>
          <code>GET /api/skills</code>
          <code>GET /api/hobbies</code>
          <code>GET /api/specs</code>
          <code>POST /api/contact</code>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .specs-wrap {
      max-width: 1040px;
      margin: 0 auto;
      padding: 96px 20px 64px;
    }
    .top-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 20px;
    }
    .back-pill {
      padding: 9px 18px;
      border-radius: 999px;
      background: var(--face);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
    }
    .hero {
      padding: 28px;
      border-radius: 22px;
      background: var(--face);
      box-shadow: var(--m-ombra-card);
      margin-bottom: 28px;
    }
    .hero h1 {
      margin: 0 0 10px;
      font-family: var(--m-titolo);
      font-size: clamp(28px, 4.5vw, 44px);
    }
    .hero p {
      margin: 0;
      font-size: 16px;
      line-height: 1.55;
      color: var(--ink2);
    }
    .specs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(235px, 1fr));
      gap: 16px;
      margin-bottom: 28px;
    }
    .spec-card {
      padding: 18px;
      background: var(--face);
    }
    .spec-card h3 {
      margin: 10px 0 4px;
      font-family: var(--m-titolo);
      font-size: 20px;
    }
    .role {
      font-size: 13px;
      font-weight: 700;
      color: var(--m-arancio);
      margin-bottom: 8px;
    }
    .spec-card p {
      margin: 0;
      font-size: 14px;
      color: var(--ink2);
      line-height: 1.45;
    }
    .endpoints {
      padding: 24px;
      background: var(--face);
      border-radius: 20px;
    }
    .endpoints h2 {
      margin: 0 0 14px;
      font-family: var(--m-titolo);
    }
    .ep-list {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    code {
      padding: 7px 12px;
      border: 2px solid var(--m-grafite);
      border-radius: 10px;
      background: var(--m-carta);
      font-weight: 700;
      font-size: 13px;
    }
  `]
})
export class SpecsPageComponent {
  readonly api = inject(PortfolioApiService);
}
