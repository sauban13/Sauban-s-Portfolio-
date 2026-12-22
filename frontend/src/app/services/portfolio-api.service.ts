import { Injectable, signal } from '@angular/core';
import {
  ContactRequest,
  ContactResponse,
  HobbyStop,
  Profile,
  Project,
  SkillsPayload,
  TechSpec
} from '../models/portfolio.models';
import {
  FALLBACK_HOBBIES,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
  FALLBACK_SPECS
} from '../data/fallback-data';

@Injectable({ providedIn: 'root' })
export class PortfolioApiService {
  private readonly apiBase = 'http://localhost:8080/api';

  readonly profile = signal<Profile>(FALLBACK_PROFILE);
  readonly projects = signal<Project[]>(FALLBACK_PROJECTS);
  readonly skills = signal<SkillsPayload>(FALLBACK_SKILLS);
  readonly hobbies = signal<HobbyStop[]>(FALLBACK_HOBBIES);
  readonly specs = signal<TechSpec[]>(FALLBACK_SPECS);
  readonly backendOnline = signal<boolean>(false);

  private loaded = false;

  async loadAll(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    const isLocal =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    if (!isLocal) {
      this.backendOnline.set(false);
      return;
    }
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 1600);
      const [profileRes, projectsRes, skillsRes, hobbiesRes, specsRes] = await Promise.all([
        fetch(`${this.apiBase}/profile`, { signal: controller.signal }),
        fetch(`${this.apiBase}/projects`, { signal: controller.signal }),
        fetch(`${this.apiBase}/skills`, { signal: controller.signal }),
        fetch(`${this.apiBase}/hobbies`, { signal: controller.signal }),
        fetch(`${this.apiBase}/specs`, { signal: controller.signal })
      ]);
      clearTimeout(timeout);

      if (profileRes.ok && projectsRes.ok && skillsRes.ok && hobbiesRes.ok && specsRes.ok) {
        this.profile.set(await profileRes.json());
        this.projects.set(await projectsRes.json());
        this.skills.set(await skillsRes.json());
        this.hobbies.set(await hobbiesRes.json());
        this.specs.set(await specsRes.json());
        this.backendOnline.set(true);
      }
    } catch {
      // Static fallback stays active automatically when Spring Boot isn't running locally
      this.backendOnline.set(false);
    }
  }

  getProjectBySlug(slug: string): Project | undefined {
    return this.projects().find((p) => p.slug === slug);
  }

  async submitContact(payload: ContactRequest): Promise<ContactResponse> {
    const isLocal =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    if (isLocal) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2800);
        const res = await fetch(`${this.apiBase}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeout);
        if (res.ok) {
          this.backendOnline.set(true);
          return await res.json();
        }
      } catch {
        this.backendOnline.set(false);
      }
    }

    // Friendly local confirmation when running frontend standalone without backend server
    return {
      success: true,
      id: 'LOCAL-' + Math.random().toString(36).substring(2, 6).toUpperCase(),
      message: `Thanks ${payload.name}! Your note is ready—connect directly on LinkedIn or start the Spring Boot API to persist submissions.`,
      timestamp: new Date().toISOString()
    };
  }
}
