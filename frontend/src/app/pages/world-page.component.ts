import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnDestroy,
  ViewChild,
  computed,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PortfolioApiService } from '../services/portfolio-api.service';
import { SoundService } from '../services/sound.service';
import { I18nService } from '../services/i18n.service';
import { TechIconComponent } from '../components/tech-icon.component';
import { HobbyStop, Project, WorldMode } from '../models/portfolio.models';
import { PortfolioWorldEngine } from '../three/portfolio-world.engine';

@Component({
  selector: 'app-world-page',
  standalone: true,
  imports: [CommonModule, RouterLink, TechIconComponent],
  template: `
    <div class="world-shell" [attr.data-world]="currentWorld()">
      <!-- Live full-viewport 3D canvas -->
      <div #canvasHost class="canvas-host"></div>

      <!-- Subtle vignette matching reference site -->
      <div class="vignette" aria-hidden="true"></div>

      <!-- ================= HERO OVERLAY (BEFORE SETTING SAIL / DIVING / WALKING) ================= -->
      @if (!entered()) {
        <section class="partenza" [class.works-hero]="currentWorld() === 'works'">
          @if (currentWorld() === 'works') {
            <div class="avatar-chip adesivo">
              <img src="/assets/sauban-avatar.svg" alt="Sauban Adil Khan avatar">
              <div class="chip-meta">
                <strong>Sauban Adil Khan</strong>
                <span>Java · Spring Boot · Angular · TS</span>
              </div>
            </div>
            <h1 class="hero-titolo">
              {{ i18n.t().heroLine1 }}<br>
              {{ i18n.t().heroLine2 }}
            </h1>
            <p class="hero-sub">{{ i18n.t().heroSub }}</p>
            <button type="button" class="salpa" (click)="enterWorld()">
              <span class="salpa-icona" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="5" r="2.5"/><line x1="12" y1="7.5" x2="12" y2="21"/><path d="M5 13H2a10 10 0 0 0 20 0h-3"/>
                </svg>
              </span>
              <span>{{ i18n.t().pressToSail }}</span>
            </button>
            <a routerLink="/list" class="hero-list-link">
              {{ i18n.t().preferReading }} <u>{{ i18n.t().goToList }}</u>
            </a>
          } @else if (currentWorld() === 'skills') {
            <h1 class="hero-titolo">{{ i18n.t().skillsTitle }}</h1>
            <p class="hero-sub">{{ i18n.t().skillsSub }}</p>
            <button type="button" class="salpa" (click)="enterWorld()">
              <span class="salpa-icona" style="background:#e2661b;">≈</span>
              <span>{{ i18n.t().diveIn }}</span>
            </button>
            <a routerLink="/list" class="hero-list-link">
              {{ i18n.t().preferReading }} <u>{{ i18n.t().goToList }}</u>
            </a>
          } @else {
            <h1 class="hero-titolo">{{ i18n.t().hobbiesTitle }}</h1>
            <p class="hero-sub">{{ i18n.t().hobbiesSub }}</p>
            <button type="button" class="salpa" (click)="enterWorld()">
              <span class="salpa-icona" style="background:#c9342b;">◎</span>
              <span>{{ i18n.t().goAshore }}</span>
            </button>
            <a routerLink="/list" class="hero-list-link">
              {{ i18n.t().preferReading }} <u>{{ i18n.t().goToList }}</u>
            </a>
          }
        </section>
      }

      <!-- ================= WORKS ACTIVE HUD ================= -->
      @if (entered() && currentWorld() === 'works') {
        <!-- Top-center Compass Pill -->
        @if (nearestIsland(); as ni) {
          <button type="button" class="bussola adesivo" (click)="openDocked(ni)">
            <span class="bussola-ico">{{ ni.monogram }}</span>
            <span class="bussola-name">{{ ni.shortName }}</span>
            <span class="bussola-dist">{{ nearestDist() }} m</span>
          </button>
        }

        <!-- Autopilot badge -->
        @if (autopilotLabel()) {
          <div class="autopilot-badge adesivo">→ {{ autopilotLabel() }}</div>
        }

        <!-- Tilted Docked Island Project Card (.card-isola) -->
        @if (dockedProject(); as dp) {
          <aside class="card-isola adesivo" aria-label="Docked project details">
            <div class="card-isola-head">
              <div class="island-logo" [style.background]="dp.badgeColor">{{ dp.monogram }}</div>
              <div class="island-title-block">
                <div class="island-kicker">
                  {{ i18n.t().islandOf }} {{ dp.islandNumber }} {{ i18n.t().of }} {{ api.projects().length }} · {{ i18n.t().docked }}
                </div>
                <h2>{{ dp.name }}</h2>
              </div>
              <button type="button" class="card-close adesivo" (click)="dockedProject.set(null)" aria-label="Close card">✕</button>
            </div>
            <div class="card-isola-body">
              <p class="card-summary">{{ dp.summary }}</p>
              <div class="card-pills">
                <span class="pillola pillola-gialla">{{ dp.location }}</span>
                <span class="pillola">{{ dp.year }}</span>
                <span class="pillola">{{ dp.role }}</span>
                <span class="pillola">{{ dp.category }}</span>
              </div>
              <div class="tech-label">{{ i18n.t().techUsed }}</div>
              <div class="card-pills">
                @for (t of dp.technologies; track t) {
                  <span class="pillola">
                    <app-tech-icon [name]="t" />
                    {{ t }}
                  </span>
                }
              </div>
              <div class="card-cta-row">
                <a [routerLink]="['/projects', dp.slug]" class="adesivo view-btn">
                  {{ i18n.t().viewProject }}
                </a>
                <a [href]="dp.githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo code-btn">
                  GitHub ↗
                </a>
              </div>
            </div>
          </aside>
        }

        <!-- Bottom-left Controls Legend -->
        <div class="mondo-aiuto adesivo">
          <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>
          <span>{{ i18n.t().controlsSail }}</span>
        </div>

        <!-- Bottom-right Circular Radar Minimap + Map M button -->
        <div class="radar-dock">
          <button type="button" class="map-btn adesivo" (click)="toggleMap()">
            {{ i18n.t().map }} <kbd>M</kbd>
          </button>
          <button type="button" class="mappa-mini" (click)="toggleMap()" aria-label="Open full radar map">
            <span class="radar-ring r1"></span>
            <span class="radar-ring r2"></span>
            @for (p of api.projects(); track p.slug) {
              <span
                class="mini-dot"
                [style.left.%]="radarPctX(p.island.x)"
                [style.top.%]="radarPctZ(p.island.z)"
                [title]="p.shortName">
              </span>
            }
            <span
              class="mini-boat"
              [style.left.%]="radarPctX(radarBoat().x)"
              [style.top.%]="radarPctZ(radarBoat().z)">
            </span>
          </button>
        </div>
      }

      <!-- ================= FULL RADAR MAP OVERLAY ================= -->
      @if (mapOpen() && currentWorld() === 'works') {
        <div class="mappa-sfondo" (click)="mapOpen.set(false)">
          <div class="radar-full" (click)="$event.stopPropagation()">
            <button type="button" class="radar-close adesivo" (click)="mapOpen.set(false)" aria-label="Close map">✕</button>
            <span class="full-ring fr1"></span>
            <span class="full-ring fr2"></span>
            <span class="full-ring fr3"></span>

            <!-- Special World Nodes -->
            <button type="button" class="radar-node special" style="left:41%; top:58%;" (click)="selectRadarNode('skills')">
              <span class="node-dot diver">🤿</span>
              <span class="node-pill">Skills</span>
            </button>
            <button type="button" class="radar-node special" style="left:50%; top:69%;" (click)="selectRadarNode('hobbies')">
              <span class="node-dot roundel">◎</span>
              <span class="node-pill">Hobbies</span>
            </button>
            <button type="button" class="radar-node special" style="left:60%; top:59%;" (click)="selectRadarNode('contact')">
              <span class="node-dot env">✉</span>
              <span class="node-pill">Contact</span>
            </button>

            <!-- Project Island Nodes -->
            @for (p of api.projects(); track p.slug) {
              <button
                type="button"
                class="radar-node"
                [style.left.%]="radarPctX(p.island.x)"
                [style.top.%]="radarPctZ(p.island.z)"
                (click)="selectRadarProject(p)">
                <span class="node-dot" [style.background]="p.badgeColor"></span>
                <span class="node-pill" [class.selected]="selectedProject()?.slug === p.slug">
                  {{ p.shortName }}
                </span>
              </button>
            }

            <!-- Player Boat Marker -->
            <span
              class="full-boat"
              [style.left.%]="radarPctX(radarBoat().x)"
              [style.top.%]="radarPctZ(radarBoat().z)">
            </span>

            @if (selectedProject(); as sp) {
              <button type="button" class="goto-btn adesivo" (click)="confirmSailToProject(sp)">
                Go to {{ sp.shortName }} →
              </button>
            } @else if (selectedSpecial(); as ss) {
              <button type="button" class="goto-btn adesivo" (click)="confirmSailToSpecial(ss)">
                Go to {{ ss }} →
              </button>
            }
          </div>
        </div>
      }

      <!-- ================= SKILLS UNDERWATER HUD ================= -->
      @if (entered() && currentWorld() === 'skills') {
        <button type="button" class="surface-btn adesivo" (click)="requestWorld('works')">
          {{ i18n.t().surface }}
        </button>

        <aside class="skills-drawer adesivo">
          <div class="skills-drawer-head">
            <strong>Full-Stack Tech Stack</strong>
            <span class="pillola pillola-gialla">Java + Angular</span>
          </div>
          <div class="skills-drawer-body">
            @for (cat of api.skills().categories; track cat.id) {
              <div class="s-cat">
                <div class="s-cat-title" [style.border-color]="cat.color">{{ cat.label }}</div>
                <div class="s-chips">
                  @for (sk of cat.skills; track sk.name) {
                    <span class="pillola s-chip">
                      <app-tech-icon [name]="sk.name" />
                      {{ sk.name }}
                    </span>
                  }
                </div>
              </div>
            }
          </div>
        </aside>

        <div class="mondo-aiuto adesivo">
          <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>
          <span>swim around the reef</span>
        </div>
      }

      <!-- ================= HOBBIES PROMENADE HUD ================= -->
      @if (entered() && currentWorld() === 'hobbies') {
        <div class="passions-badge adesivo">
          <span class="roundel-mini">◎</span>
          <span>{{ i18n.t().passionsFound }} {{ foundHobbies().length }}/{{ api.hobbies().length }}</span>
        </div>

        @if (activeHobbyToast(); as hb) {
          <aside class="hobby-toast adesivo">
            <span class="pillola" [style.background]="hb.color" [style.color]="hb.color === '#edb32a' ? '#23252a' : '#fbf9f4'">{{ hb.badge }}</span>
            <h3>{{ hb.title }}</h3>
            <p>{{ hb.description }}</p>
          </aside>
        }

        <div class="mondo-aiuto adesivo">
          <kbd>W</kbd> <kbd>S</kbd>
          <span>{{ i18n.t().controlsWalk }}</span>
        </div>

        <button type="button" class="next-stop-btn adesivo" (click)="nextHobby()">
          {{ i18n.t().nextStop }}
        </button>
      }
    </div>
  `,
  styles: [`
    .world-shell {
      position: relative;
      width: 100%;
      height: 100vh;
      min-height: 580px;
      overflow: hidden;
      background: linear-gradient(180deg, #a9bedb 0%, #f4b98c 34%, #f9ddb0 46%, #2fb3b4 47%, #1e5ba8 64%, #0f3a73 100%);
    }
    .canvas-host {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .vignette {
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(120% 90% at 50% 45%, transparent 56%, rgba(35, 37, 42, 0.3) 100%);
    }

    /* Hero overlay matching alessiobiscotto.com/en/ */
    .partenza {
      position: relative;
      z-index: 15;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 84px 20px 32px;
      gap: 18px;
      pointer-events: none;
    }
    .partenza > * {
      pointer-events: auto;
    }
    .avatar-chip {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 7px 16px 7px 7px;
      border-radius: 999px;
      background: rgba(251, 249, 244, 0.94);
    }
    .avatar-chip img {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 2.5px solid var(--m-grafite);
    }
    .chip-meta {
      display: flex;
      flex-direction: column;
      text-align: left;
      line-height: 1.15;
    }
    .chip-meta strong {
      font-family: var(--m-titolo);
      font-size: 13px;
    }
    .chip-meta span {
      font-size: 11px;
      font-weight: 700;
      color: var(--m-blu);
    }
    .hero-sub {
      margin: 0;
      padding: 8px 18px;
      border-radius: 12px;
      background: rgba(242, 238, 229, 0.88);
      border: 2px solid var(--m-grafite);
      font-size: clamp(15px, 2.2vw, 19px);
      font-weight: 800;
      color: var(--m-grafite);
    }
    .hero-list-link {
      padding: 7px 14px;
      border-radius: 999px;
      background: rgba(242, 238, 229, 0.88);
      border: 2px solid rgba(35, 37, 42, 0.25);
      font-size: 14px;
      font-weight: 700;
    }

    /* Compass */
    .bussola {
      position: absolute;
      top: 84px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 25;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 6px 16px 6px 7px;
      border-radius: 999px;
      background: var(--face);
    }
    .bussola-ico {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--m-blu);
      color: var(--face);
      border: 2px solid var(--m-grafite);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--m-titolo);
      font-size: 11px;
      font-weight: 900;
    }
    .bussola-name {
      font-family: var(--m-titolo);
      font-size: 14px;
      font-weight: 900;
    }
    .bussola-dist {
      font-size: 13px;
      font-weight: 700;
      color: var(--ink2);
    }
    .autopilot-badge {
      position: absolute;
      bottom: 185px;
      right: 24px;
      z-index: 25;
      padding: 6px 14px;
      background: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
    }

    /* Docked Island Card (.card-isola) */
    .card-isola {
      position: absolute;
      top: 96px;
      right: 24px;
      z-index: 35;
      width: min(390px, calc(100vw - 32px));
      max-height: calc(100vh - 200px);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border-radius: 20px;
      transform: rotate(-1.4deg);
      box-shadow: var(--m-ombra-card);
    }
    .card-isola-head {
      background: var(--m-blu);
      color: var(--face);
      padding: 14px 16px;
      border-bottom: 3px solid var(--m-grafite);
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .island-logo {
      width: 50px;
      height: 50px;
      border-radius: 12px;
      border: 2.5px solid var(--m-grafite);
      color: var(--face);
      font-family: var(--m-titolo);
      font-size: 18px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .island-title-block {
      flex: 1;
      min-width: 0;
    }
    .island-kicker {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.08em;
      opacity: 0.9;
    }
    .island-title-block h2 {
      margin: 2px 0 0;
      font-family: var(--m-titolo);
      font-size: 20px;
      line-height: 1.05;
    }
    .card-close {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--m-carta);
      font-weight: 900;
      font-size: 16px;
      flex-shrink: 0;
    }
    .card-isola-body {
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: var(--m-carta);
    }
    .card-summary {
      margin: 0;
      font-size: 14px;
      line-height: 1.45;
      color: var(--ink);
    }
    .tech-label {
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.08em;
      color: var(--ink2);
    }
    .card-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .card-cta-row {
      display: flex;
      gap: 8px;
      padding-top: 4px;
    }
    .view-btn {
      padding: 10px 16px;
      background: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 14px;
      font-weight: 900;
      border-radius: 12px;
    }
    .code-btn {
      padding: 10px 14px;
      background: var(--face);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
      border-radius: 12px;
    }

    /* Bottom-left controls legend */
    .mondo-aiuto {
      position: absolute;
      bottom: 20px;
      left: 20px;
      z-index: 25;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 999px;
      background: var(--m-carta);
      font-size: 13px;
      font-weight: 700;
    }

    /* Bottom-right Minimap */
    .radar-dock {
      position: absolute;
      bottom: 20px;
      right: 20px;
      z-index: 28;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
    }
    .map-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 12px;
      background: var(--m-carta);
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
    }
    .mappa-mini {
      position: relative;
      width: 112px;
      height: 112px;
      border-radius: 50%;
      background: radial-gradient(circle, #2c78c4 0%, #174a8c 100%);
      border: 3px solid var(--m-grafite);
      box-shadow: var(--m-ombra);
      cursor: pointer;
      overflow: hidden;
      padding: 0;
    }
    .radar-ring {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      border: 1.5px solid rgba(251, 249, 244, 0.25);
      border-radius: 50%;
    }
    .r1 { width: 42%; height: 42%; }
    .r2 { width: 74%; height: 74%; }
    .mini-dot {
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #f2d7a8;
      border: 1.5px solid var(--m-grafite);
      transform: translate(-50%, -50%);
    }
    .mini-boat {
      position: absolute;
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: var(--m-giallo);
      border: 2px solid var(--m-grafite);
      transform: translate(-50%, -50%);
    }

    /* Full Radar Map Overlay */
    .mappa-sfondo {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(10, 38, 78, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .radar-full {
      position: relative;
      width: min(620px, 92vw, calc(100vh - 96px));
      aspect-ratio: 1 / 1;
      border-radius: 50%;
      background: radial-gradient(circle, #2c78c4 0%, #174a8c 100%);
      border: 4px solid var(--m-grafite);
      box-shadow: 0 10px 0 var(--m-grafite);
    }
    .radar-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: var(--m-carta);
      font-weight: 900;
      font-size: 18px;
      z-index: 5;
    }
    .full-ring {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      border: 2px solid rgba(251, 249, 244, 0.22);
      border-radius: 50%;
      pointer-events: none;
    }
    .fr1 { width: 30%; height: 30%; }
    .fr2 { width: 58%; height: 58%; }
    .fr3 { width: 84%; height: 84%; }
    .radar-node {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      z-index: 3;
    }
    .node-dot {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2.5px solid var(--m-grafite);
      background: #f2d7a8;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
    }
    .node-dot.diver { width: 26px; height: 26px; background: #fbf9f4; }
    .node-dot.roundel { width: 26px; height: 26px; background: #fbf9f4; color: #c9342b; font-weight: 900; }
    .node-dot.env { width: 26px; height: 26px; background: var(--m-giallo); }
    .node-pill {
      padding: 2px 8px;
      border-radius: 999px;
      border: 2px solid var(--m-grafite);
      background: var(--face);
      color: var(--m-grafite);
      font-size: 10px;
      font-weight: 800;
      white-space: nowrap;
      box-shadow: 2px 2px 0 var(--m-grafite);
    }
    .node-pill.selected {
      background: var(--m-giallo);
    }
    .full-boat {
      position: absolute;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 3.5px solid var(--m-giallo);
      background: rgba(237, 179, 42, 0.28);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }
    .goto-btn {
      position: absolute;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      padding: 10px 22px;
      border-radius: 999px;
      background: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 15px;
      font-weight: 900;
      z-index: 6;
    }

    /* Skills HUD */
    .surface-btn {
      position: absolute;
      top: 86px;
      left: 20px;
      z-index: 25;
      padding: 9px 18px;
      border-radius: 999px;
      background: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 14px;
      font-weight: 900;
    }
    .skills-drawer {
      position: absolute;
      top: 86px;
      right: 20px;
      z-index: 25;
      width: min(350px, calc(100vw - 32px));
      max-height: calc(100vh - 140px);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border-radius: 18px;
      background: var(--m-carta);
    }
    .skills-drawer-head {
      background: var(--m-blu);
      color: var(--face);
      padding: 12px 14px;
      border-bottom: 3px solid var(--m-grafite);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--m-titolo);
      font-size: 14px;
    }
    .skills-drawer-body {
      padding: 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .s-cat-title {
      font-size: 11px;
      font-weight: 900;
      letter-spacing: 0.04em;
      border-left: 4px solid var(--m-blu);
      padding-left: 7px;
      margin-bottom: 6px;
    }
    .s-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }
    .s-chip {
      font-size: 11px;
      padding: 3px 8px;
    }

    /* Hobbies HUD */
    .passions-badge {
      position: absolute;
      top: 86px;
      left: 20px;
      z-index: 25;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--face);
      font-family: var(--m-titolo);
      font-size: 14px;
    }
    .roundel-mini {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--m-rosso);
      color: var(--face);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
    }
    .hobby-toast {
      position: absolute;
      top: 146px;
      left: 20px;
      z-index: 25;
      width: min(320px, calc(100vw - 40px));
      padding: 16px;
      background: var(--face);
      border-radius: 18px;
    }
    .hobby-toast h3 {
      margin: 8px 0 4px;
      font-family: var(--m-titolo);
    }
    .hobby-toast p {
      margin: 0;
      font-size: 13px;
      color: var(--ink2);
    }
    .next-stop-btn {
      position: absolute;
      bottom: 20px;
      right: 20px;
      z-index: 25;
      padding: 10px 20px;
      border-radius: 999px;
      background: var(--m-rosso);
      color: var(--face);
      font-family: var(--m-titolo);
      font-size: 14px;
      font-weight: 900;
    }

    @media (max-width: 720px) {
      .mondo-aiuto { display: none; }
      .skills-drawer {
        top: auto;
        bottom: 16px;
        right: 16px;
        left: 16px;
        width: auto;
        max-height: 42vh;
      }
      .card-isola {
        top: auto;
        bottom: 14px;
        right: 12px;
        left: 12px;
        width: auto;
        max-height: 55vh;
        transform: none;
      }
    }
  `]
})
export class WorldPageComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLElement>;

  @Input() set initialWorld(value: WorldMode) {
    if (value && value !== this.currentWorld()) {
      this.currentWorld.set(value);
      this.entered.set(false);
      this.mapOpen.set(false);
      this.dockedProject.set(null);
      this.engine?.switchWorld(value);
    }
  }

  readonly api = inject(PortfolioApiService);
  readonly sound = inject(SoundService);
  readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  readonly currentWorld = signal<WorldMode>('works');
  readonly entered = signal(false);
  readonly mapOpen = signal(false);

  readonly nearestIsland = signal<Project | null>(null);
  readonly nearestDist = signal(0);
  readonly dockedProject = signal<Project | null>(null);
  readonly radarBoat = signal({ x: 0, z: 6, yaw: Math.PI });
  readonly autopilotLabel = signal<string | null>(null);

  readonly selectedProject = signal<Project | null>(null);
  readonly selectedSpecial = signal<'skills' | 'hobbies' | 'contact' | null>(null);

  readonly foundHobbies = signal<HobbyStop[]>([]);
  readonly activeHobbyToast = signal<HobbyStop | null>(null);

  private engine: PortfolioWorldEngine | null = null;

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (e.key.toLowerCase() === 'm' && this.entered() && this.currentWorld() === 'works') {
      this.toggleMap();
    } else if (e.key === 'Escape') {
      this.mapOpen.set(false);
      this.dockedProject.set(null);
    }
  }

  async ngAfterViewInit(): Promise<void> {
    await this.api.loadAll();
    this.engine = new PortfolioWorldEngine(
      this.canvasHost.nativeElement,
      this.api.projects(),
      this.api.skills(),
      this.api.hobbies(),
      {
        onNearestIsland: (p, d) => {
          this.nearestIsland.set(p);
          this.nearestDist.set(d);
        },
        onDockProject: (p) => {
          this.dockedProject.set(p);
          if (p) this.sound.playDock();
        },
        onRadarUpdate: (state) => this.radarBoat.set(state),
        onAutopilotDone: (label) => this.autopilotLabel.set(label),
        onFoundHobby: (hb) => {
          this.foundHobbies.update((arr) => (arr.some((x) => x.id === hb.id) ? arr : [...arr, hb]));
          this.activeHobbyToast.set(hb);
          this.sound.playDock();
        },
        onRequestWorldChange: (world) => this.requestWorld(world),
        onRequestContact: () => this.router.navigate(['/contact'])
      }
    );
    if (this.currentWorld() !== 'works') {
      this.engine.switchWorld(this.currentWorld());
    }
  }

  enterWorld(): void {
    this.entered.set(true);
    this.engine?.setActive(true);
    if (this.currentWorld() === 'skills') {
      this.sound.playBubble();
    } else {
      this.sound.playSail();
    }
  }

  requestWorld(world: WorldMode): void {
    this.sound.playClick();
    this.router.navigate([world === 'works' ? '/' : `/${world}`]);
  }

  openDocked(project: Project): void {
    this.dockedProject.set(project);
    this.sound.playClick();
  }

  toggleMap(): void {
    this.mapOpen.update((v) => !v);
    this.sound.playClick();
  }

  selectRadarProject(p: Project): void {
    this.selectedSpecial.set(null);
    this.selectedProject.set(p);
    this.sound.playClick();
  }

  selectRadarNode(kind: 'skills' | 'hobbies' | 'contact'): void {
    this.selectedProject.set(null);
    this.selectedSpecial.set(kind);
    this.sound.playClick();
  }

  confirmSailToProject(p: Project): void {
    this.mapOpen.set(false);
    this.entered.set(true);
    this.autopilotLabel.set(p.shortName);
    this.engine?.sailToProject(p);
    this.sound.playSail();
  }

  confirmSailToSpecial(kind: 'skills' | 'hobbies' | 'contact'): void {
    this.mapOpen.set(false);
    this.entered.set(true);
    this.autopilotLabel.set(kind.charAt(0).toUpperCase() + kind.slice(1));
    this.engine?.sailToNode(kind);
    this.sound.playSail();
  }

  nextHobby(): void {
    this.sound.playClick();
    this.engine?.goToNextHobby();
  }

  radarPctX(x: number): number {
    return 50 + (x / 46) * 42;
  }

  radarPctZ(z: number): number {
    return 50 + (z / 46) * 42;
  }

  ngOnDestroy(): void {
    this.engine?.dispose();
    this.engine = null;
  }
}
