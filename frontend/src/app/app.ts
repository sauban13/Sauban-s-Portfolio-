import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { PortfolioApiService } from './services/portfolio-api.service';
import { SoundService } from './services/sound.service';
import { I18nService } from './services/i18n.service';
import { ContactModalComponent } from './components/contact-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ContactModalComponent],
  template: `
    <!-- Persistent Top Header matching alessiobiscotto.com/en/ -->
    <header class="site-header" [class.floating]="isWorldRoute()">
      <div class="header-left">
        <a routerLink="/" class="brand adesivo">
          <span class="brand-full">{{ api.profile().name }}</span>
          <span class="brand-short">{{ api.profile().shortName }}</span>
        </a>

        <details class="lingua" [open]="langOpen()">
          <summary class="adesivo lingua-btn" (click)="$event.preventDefault(); langOpen.set(!langOpen())">
            <span>{{ i18n.lang() === 'en' ? '🇬🇧 EN' : '🇮🇳 HI' }}</span>
            <span class="chev">▾</span>
          </summary>
          <div class="lingua-menu adesivo">
            <button type="button" [class.active]="i18n.lang() === 'en'" (click)="pickLang('en')">
              🇬🇧 English @if (i18n.lang() === 'en') { <span>✓</span> }
            </button>
            <button type="button" [class.active]="i18n.lang() === 'hi'" (click)="pickLang('hi')">
              🇮🇳 हिन्दी @if (i18n.lang() === 'hi') { <span>✓</span> }
            </button>
          </div>
        </details>
      </div>

      <nav class="header-right" aria-label="Primary navigation">
        <div class="menu-mondi">
          <a routerLink="/" routerLinkActive="active-world" [routerLinkActiveOptions]="{ exact: true }" class="adesivo nav-pill">
            {{ i18n.t().works }}
          </a>
          <a routerLink="/skills" routerLinkActive="active-world" class="adesivo nav-pill">
            {{ i18n.t().skills }}
          </a>
          <a routerLink="/hobbies" routerLinkActive="active-world" class="adesivo nav-pill">
            {{ i18n.t().hobbies }}
          </a>
        </div>

        <button type="button" class="adesivo nav-pill contact-pill" (click)="openContact()">
          {{ i18n.t().contactMe }}
        </button>

        <a routerLink="/list" class="adesivo nav-pill list-pill">
          {{ i18n.t().goToList }}
        </a>

        <button
          type="button"
          class="adesivo sound-btn"
          [class.on]="sound.enabled()"
          [attr.aria-pressed]="sound.enabled()"
          (click)="sound.toggle()"
          aria-label="Toggle sound effects">
          @if (sound.enabled()) {
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/>
            </svg>
          } @else {
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>
            </svg>
          }
        </button>
      </nav>
    </header>

    <main>
      <router-outlet />
    </main>

    <!-- Footer shown on readable pages (hidden on full-viewport 3D worlds) -->
    @if (!isWorldRoute()) {
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-left">
            <strong>{{ api.profile().name }} · Java Full Stack Engineer</strong>
            <span>Bengaluru, India · Java Spring Boot · Angular · TypeScript</span>
            <small>© 2026 {{ api.profile().name }}</small>
          </div>
          <div class="footer-mid">
            <a routerLink="/specs">{{ i18n.t().howBuilt }}</a>
            <a routerLink="/contact">Contact</a>
          </div>
          <div class="footer-right">
            <a [href]="api.profile().githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo soc-pill dark">
              GitHub ↗
            </a>
            <a [href]="api.profile().linkedinUrl" target="_blank" rel="noopener noreferrer" class="adesivo soc-pill blue">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </footer>
    }

    @if (contactOpen()) {
      <app-contact-modal (close)="contactOpen.set(false)" />
    }
  `,
  styles: [`
    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 60;
      padding: 12px 18px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      background: var(--m-carta);
      border-bottom: 3px solid var(--m-grafite);
    }
    .site-header.floating {
      background: transparent;
      border-bottom-color: transparent;
      pointer-events: none;
    }
    .site-header.floating > * {
      pointer-events: auto;
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand {
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--m-carta);
      font-family: var(--m-titolo);
      font-size: 16px;
      font-weight: 900;
      white-space: nowrap;
    }
    .brand-short { display: none; }

    .lingua {
      position: relative;
    }
    .lingua-btn {
      list-style: none;
      padding: 8px 12px;
      border-radius: 999px;
      background: var(--face);
      font-weight: 800;
      font-size: 13px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .lingua-btn::-webkit-details-marker { display: none; }
    .lingua-menu {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      min-width: 140px;
      padding: 6px;
      background: var(--face);
      display: flex;
      flex-direction: column;
      gap: 4px;
      z-index: 70;
    }
    .lingua-menu button {
      border: none;
      background: transparent;
      border-radius: 8px;
      padding: 7px 10px;
      text-align: left;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
    }
    .lingua-menu button:hover {
      background: var(--m-giallo);
    }

    .header-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
    }
    .menu-mondi {
      display: flex;
      gap: 6px;
    }
    .nav-pill {
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--m-carta);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
      white-space: nowrap;
    }
    .active-world {
      background: var(--m-grafite) !important;
      color: var(--m-carta) !important;
    }
    .contact-pill {
      background: var(--m-blu);
      color: var(--face);
    }
    .list-pill {
      background: var(--m-giallo);
      color: var(--m-grafite);
    }
    .sound-btn {
      width: 42px;
      height: 40px;
      padding: 0;
      border-radius: 12px;
      background: var(--m-carta);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .sound-btn.on {
      background: var(--m-giallo);
    }

    /* Footer */
    .site-footer {
      background: var(--m-carta);
      border-top: 3px solid var(--m-grafite);
      padding: 28px 20px;
    }
    .footer-inner {
      max-width: 1180px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }
    .footer-left {
      display: flex;
      flex-direction: column;
      gap: 3px;
      font-size: 13px;
    }
    .footer-left small { color: var(--ink2); }
    .footer-mid {
      display: flex;
      gap: 18px;
      font-weight: 800;
      font-size: 14px;
    }
    .footer-mid a:hover { text-decoration: underline; }
    .footer-right {
      display: flex;
      gap: 8px;
    }
    .soc-pill {
      padding: 7px 14px;
      border-radius: 999px;
      font-family: var(--m-titolo);
      font-size: 12px;
      font-weight: 900;
    }
    .soc-pill.dark { background: var(--m-grafite); color: var(--face); }
    .soc-pill.blue { background: var(--m-blu); color: var(--face); }

    @media (max-width: 980px) {
      .brand-full { display: none; }
      .brand-short { display: inline; }
      .header-right {
        max-width: 68%;
      }
    }
    @media (max-width: 620px) {
      .list-pill { display: none; }
      .nav-pill { padding: 7px 10px; font-size: 12px; }
    }
  `]
})
export class App implements OnInit {
  readonly api = inject(PortfolioApiService);
  readonly sound = inject(SoundService);
  readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  readonly contactOpen = signal(false);
  readonly langOpen = signal(false);
  private readonly url = signal('/');

  readonly isWorldRoute = computed(() => {
    const u = this.url().split('?')[0];
    return u === '/' || u === '/skills' || u === '/hobbies';
  });

  ngOnInit(): void {
    this.api.loadAll();
    this.url.set(this.router.url || '/');
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.url.set(e.urlAfterRedirects);
        this.langOpen.set(false);
      });
  }

  openContact(): void {
    this.sound.playClick();
    this.contactOpen.set(true);
  }

  pickLang(code: 'en' | 'hi'): void {
    this.i18n.setLang(code);
    this.langOpen.set(false);
    this.sound.playClick();
  }
}
