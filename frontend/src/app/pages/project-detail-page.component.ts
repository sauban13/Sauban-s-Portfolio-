import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PortfolioApiService } from '../services/portfolio-api.service';
import { I18nService } from '../services/i18n.service';
import { TechIconComponent } from '../components/tech-icon.component';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TechIconComponent],
  template: `
    <div class="detail-wrap">
      <div class="top-actions">
        <a routerLink="/" class="adesivo pill-btn">{{ i18n.t().backToWorld }}</a>
        <a routerLink="/list" class="adesivo pill-btn yellow">{{ i18n.t().goToList }}</a>
      </div>

      @if (project(); as p) {
        <section class="hero-card adesivo">
          <div class="logo-box" [style.background]="p.badgeColor">{{ p.monogram }}</div>
          <div class="meta-row">
            <span class="pillola pillola-gialla">{{ p.location }}</span>
            <span class="pillola">{{ p.year }}</span>
            <span class="pillola">{{ p.role }}</span>
            <span class="pillola">{{ p.category }}</span>
          </div>
          <h1>{{ p.name }}</h1>
          <p class="lead">{{ p.description }}</p>
          <div class="cta-row">
            <a [href]="p.githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo cta-btn yellow">
              View source on GitHub ↗
            </a>
            @if (p.liveUrl) {
              <a [href]="p.liveUrl" target="_blank" rel="noopener noreferrer" class="adesivo cta-btn green">
                Visit Live Demo ↗
              </a>
            }
          </div>
        </section>

        <section class="block">
          <h2>{{ i18n.t().techUsed }}</h2>
          <div class="tech-row">
            @for (t of p.technologies; track t) {
              <span class="pillola tech-pill">
                <app-tech-icon [name]="t" />
                {{ t }}
              </span>
            }
          </div>
        </section>

        <section class="block">
          <h2>Key Highlights</h2>
          <div class="highlights-list">
            @for (h of p.highlights; track h) {
              <div class="hl-item adesivo">
                <span class="hl-check">✓</span>
                <span>{{ h }}</span>
              </div>
            }
          </div>
        </section>

        <section class="block">
          <h2>Preview</h2>
          <div class="gallery-grid">
            <figure class="shot adesivo">
              <img [src]="p.coverImage" [alt]="p.name + ' showcase'">
            </figure>
          </div>
        </section>
      } @else {
        <section class="hero-card adesivo">
          <h1>Project not found</h1>
          <p class="lead">That island isn't on the map yet. Head back to the full list to explore all projects.</p>
          <a routerLink="/list" class="adesivo cta-btn yellow">Browse all projects</a>
        </section>
      }
    </div>
  `,
  styles: [`
    .detail-wrap {
      max-width: 1040px;
      margin: 0 auto;
      padding: 96px 20px 64px;
    }
    .top-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
    }
    .pill-btn {
      padding: 9px 18px;
      border-radius: 999px;
      background: var(--face);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
    }
    .yellow {
      background: var(--m-giallo) !important;
      color: var(--m-grafite) !important;
    }
    .green {
      background: var(--m-verde) !important;
      color: var(--face) !important;
    }
    .hero-card {
      padding: 28px;
      border-radius: 22px;
      background: var(--face);
      box-shadow: var(--m-ombra-card);
      margin-bottom: 32px;
    }
    .logo-box {
      width: 68px;
      height: 68px;
      border-radius: 16px;
      border: 3px solid var(--m-grafite);
      color: var(--face);
      font-family: var(--m-titolo);
      font-size: 26px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 12px;
    }
    h1 {
      margin: 0 0 12px;
      font-family: var(--m-titolo);
      font-size: clamp(30px, 5vw, 52px);
      line-height: 1.02;
      letter-spacing: -0.03em;
    }
    .lead {
      margin: 0 0 20px;
      font-size: 17px;
      line-height: 1.55;
      color: var(--ink2);
      max-width: 72ch;
    }
    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .cta-btn {
      padding: 12px 22px;
      border-radius: 999px;
      font-family: var(--m-titolo);
      font-size: 15px;
      font-weight: 900;
    }
    .block {
      margin-bottom: 30px;
    }
    .block h2 {
      margin: 0 0 14px;
      font-family: var(--m-titolo);
      font-size: 24px;
    }
    .tech-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .tech-pill {
      padding: 7px 14px;
      font-size: 14px;
    }
    .highlights-list {
      display: grid;
      gap: 10px;
    }
    .hl-item {
      padding: 14px 16px;
      background: var(--face);
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-weight: 600;
      font-size: 15px;
    }
    .hl-check {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--m-verde);
      color: var(--face);
      border: 2px solid var(--m-grafite);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 13px;
      flex-shrink: 0;
    }
    .gallery-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .shot {
      margin: 0;
      overflow: hidden;
      border-radius: 18px;
      box-shadow: var(--m-ombra-card);
    }
    .shot img {
      width: 100%;
      display: block;
    }
  `]
})
export class ProjectDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  readonly api = inject(PortfolioApiService);
  readonly i18n = inject(I18nService);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')));
  readonly project = computed(() => {
    const s = this.slug();
    return s ? this.api.getProjectBySlug(s) : undefined;
  });
}
