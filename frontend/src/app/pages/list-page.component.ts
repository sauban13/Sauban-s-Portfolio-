import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PortfolioApiService } from '../services/portfolio-api.service';
import { I18nService } from '../services/i18n.service';
import { TechIconComponent } from '../components/tech-icon.component';
import { Project } from '../models/portfolio.models';

@Component({
  selector: 'app-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TechIconComponent],
  template: `
    <div class="page-wrap">
      <!-- Profile Intro Sticker Card with Sauban's Custom Avatar -->
      <section class="profile-hero adesivo">
        <img src="/assets/sauban-avatar.svg" alt="Sauban Adil Khan avatar" class="profile-avatar">
        <div class="profile-copy">
          <div class="badges-row">
            <span class="pillola pillola-gialla">{{ api.profile().statusEmoji }} {{ api.profile().location }}</span>
            <span class="pillola pillola-blu">Java + Spring Boot</span>
            <span class="pillola pillola-verde">Angular + TypeScript</span>
          </div>
          <h1>{{ api.profile().name }}</h1>
          <p class="bio">{{ api.profile().bio }}</p>
          <div class="profile-actions">
            <a [href]="api.profile().githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn-dark">
              GitHub · sauban13 ↗
            </a>
            <a [href]="api.profile().linkedinUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn-blue">
              LinkedIn Profile ↗
            </a>
            <a routerLink="/" class="adesivo btn-yellow">
              Sail the 3D World →
            </a>
          </div>
        </div>
      </section>

      <!-- Experience & Education Highlights -->
      <section class="highlights-grid">
        @for (item of api.profile().highlights; track item.title) {
          <article class="highlight-card adesivo">
            <span class="pillola" [style.background]="item.accentColor" style="color: #fbf9f4;">
              {{ item.type }} · {{ item.period }}
            </span>
            <h3>{{ item.title }}</h3>
            <div class="org">{{ item.organization }} · {{ item.location }}</div>
            <p>{{ item.summary }}</p>
          </article>
        }
      </section>

      <!-- Core Tech Stack Strip (Spring Boot + Angular prominently featured) -->
      <section class="stack-section">
        <h2 class="sec-title">Tech Stack</h2>
        <div class="stack-grid">
          @for (cat of api.skills().categories; track cat.id) {
            <div class="stack-card adesivo">
              <div class="stack-head" [style.background]="cat.color">{{ cat.label }}</div>
              <div class="stack-pills">
                @for (s of cat.skills; track s.name) {
                  <span class="pillola">
                    <app-tech-icon [name]="s.name" />
                    {{ s.name }}
                  </span>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <!-- Filter Header -->
      <section class="projects-header">
        <h2 class="sec-title">{{ i18n.t().allProjects }}</h2>
        <div class="filter-row">
          @for (cat of categories; track cat) {
            <button
              type="button"
              class="adesivo filter-btn"
              [class.active]="selectedCategory() === cat"
              (click)="selectedCategory.set(cat)">
              {{ cat }}
            </button>
          }
        </div>
      </section>

      <!-- Chronological Project Grids matching alessiobiscotto.com/en/lista/ -->
      @for (group of groupedProjects(); track group.year) {
        <section class="year-section">
          <div class="year-label">{{ group.year }}</div>
          <div class="lista-card">
            @for (p of group.items; track p.slug) {
              <article class="card-lavoro adesivo">
                <a [routerLink]="['/projects', p.slug]" class="cover-wrap">
                  <img [src]="p.coverImage" [alt]="p.name + ' preview'" class="cover-img">
                </a>
                <div class="card-body">
                  <div class="card-title-row">
                    <span class="monogram" [style.background]="p.badgeColor">{{ p.monogram }}</span>
                    <h3>{{ p.name }}</h3>
                  </div>
                  <p class="card-desc">{{ p.summary }}</p>
                  <div class="meta-pills">
                    <span class="pillola pillola-gialla">{{ p.location }}</span>
                    <span class="pillola">{{ p.year }}</span>
                    <span class="pillola">{{ p.role }}</span>
                    <span class="pillola">{{ p.category }}</span>
                  </div>
                  <div class="tech-pills">
                    @for (t of p.technologies.slice(0, 5); track t) {
                      <span class="pillola tech-chip">
                        <app-tech-icon [name]="t" />
                        {{ t }}
                      </span>
                    }
                  </div>
                  <div class="card-actions">
                    <a [routerLink]="['/projects', p.slug]" class="adesivo btn-yellow open-btn">
                      {{ i18n.t().openProject }}
                    </a>
                    <a [href]="p.githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn-cream">
                      Code ↗
                    </a>
                    @if (p.liveUrl) {
                      <a [href]="p.liveUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn-green">
                        Live ↗
                      </a>
                    }
                  </div>
                </div>
              </article>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [`
    .page-wrap {
      max-width: 1180px;
      margin: 0 auto;
      padding: 96px 20px 64px;
    }
    .profile-hero {
      display: grid;
      grid-template-columns: 190px 1fr;
      gap: 24px;
      padding: 24px;
      background: linear-gradient(135deg, #fbf9f4 0%, #f2eee5 100%);
      border-radius: 22px;
      box-shadow: var(--m-ombra-card);
      align-items: center;
      margin-bottom: 28px;
    }
    .profile-avatar {
      width: 184px;
      height: 184px;
      border-radius: 28px;
      display: block;
    }
    .badges-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 10px;
    }
    .profile-copy h1 {
      margin: 0 0 8px;
      font-family: var(--m-titolo);
      font-size: clamp(28px, 4vw, 44px);
      line-height: 1.02;
      letter-spacing: -0.03em;
    }
    .bio {
      margin: 0 0 16px;
      font-size: 16px;
      line-height: 1.5;
      color: var(--ink2);
      max-width: 68ch;
    }
    .profile-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .btn-dark, .btn-blue, .btn-yellow, .btn-green, .btn-cream {
      padding: 9px 16px;
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
      border-radius: 999px;
      display: inline-flex;
      align-items: center;
    }
    .btn-dark { background: var(--m-grafite); color: var(--face); }
    .btn-blue { background: var(--m-blu); color: var(--face); }
    .btn-yellow { background: var(--m-giallo); color: var(--m-grafite); }
    .btn-green { background: var(--m-verde); color: var(--face); }
    .btn-cream { background: var(--face); color: var(--m-grafite); }

    .highlights-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
      margin-bottom: 36px;
    }
    .highlight-card {
      padding: 18px;
      background: var(--face);
    }
    .highlight-card h3 {
      margin: 12px 0 4px;
      font-family: var(--m-titolo);
      font-size: 18px;
    }
    .org {
      font-size: 13px;
      font-weight: 700;
      color: var(--m-blu);
      margin-bottom: 8px;
    }
    .highlight-card p {
      margin: 0;
      font-size: 14px;
      color: var(--ink2);
      line-height: 1.45;
    }

    .sec-title {
      margin: 0 0 16px;
      font-family: var(--m-titolo);
      font-size: clamp(26px, 3vw, 36px);
      letter-spacing: -0.03em;
    }
    .stack-section {
      margin-bottom: 40px;
    }
    .stack-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
    }
    .stack-card {
      overflow: hidden;
      background: var(--face);
    }
    .stack-head {
      padding: 10px 14px;
      border-bottom: 3px solid var(--m-grafite);
      font-family: var(--m-titolo);
      font-size: 14px;
      color: var(--face);
    }
    .stack-pills {
      padding: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .projects-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
    }
    .filter-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .filter-btn {
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--face);
      font-weight: 800;
      font-size: 13px;
    }
    .filter-btn.active {
      background: var(--m-grafite);
      color: var(--m-giallo);
    }

    .year-section {
      margin-bottom: 36px;
    }
    .year-label {
      display: inline-block;
      margin-bottom: 14px;
      padding: 4px 16px;
      background: var(--m-grafite);
      color: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 20px;
      border-radius: 10px;
      border: 3px solid var(--m-grafite);
    }
    .lista-card {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }
    .card-lavoro {
      overflow: hidden;
      border-radius: 18px;
      background: var(--face);
      box-shadow: var(--m-ombra-card);
      display: flex;
      flex-direction: column;
    }
    .cover-wrap {
      display: block;
      border-bottom: 3px solid var(--m-grafite);
      background: var(--m-carta);
    }
    .cover-img {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      display: block;
    }
    .card-body {
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      flex: 1;
    }
    .card-title-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .monogram {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      border: 2.5px solid var(--m-grafite);
      color: var(--face);
      font-family: var(--m-titolo);
      font-size: 16px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .card-title-row h3 {
      margin: 0;
      font-family: var(--m-titolo);
      font-size: 21px;
      line-height: 1.1;
    }
    .card-desc {
      margin: 0;
      font-size: 14px;
      color: var(--ink2);
      line-height: 1.48;
    }
    .meta-pills, .tech-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .tech-chip {
      font-size: 12px;
      padding: 4px 10px;
    }
    .card-actions {
      margin-top: auto;
      padding-top: 6px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    @media (max-width: 820px) {
      .profile-hero {
        grid-template-columns: 1fr;
        text-align: center;
        justify-items: center;
      }
      .badges-row, .profile-actions {
        justify-content: center;
      }
      .lista-card {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ListPageComponent {
  readonly api = inject(PortfolioApiService);
  readonly i18n = inject(I18nService);

  readonly categories = ['All', 'Full Stack', 'Web Apps', 'Java & C', 'Frontend'];
  readonly selectedCategory = signal('All');

  readonly groupedProjects = computed(() => {
    const cat = this.selectedCategory();
    const list = this.api.projects().filter((p) => cat === 'All' || p.category === cat);
    const map = new Map<number, Project[]>();
    for (const p of list) {
      const existing = map.get(p.year) ?? [];
      existing.push(p);
      map.set(p.year, existing);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, items]) => ({ year, items }));
  });
}
