import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioApiService } from '../services/portfolio-api.service';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-wrap">
      <section class="intro-card adesivo">
        <img src="/assets/sauban-avatar.svg" alt="Sauban Adil Khan" class="avatar">
        <div>
          <span class="pillola pillola-gialla">Open to Software Engineer Roles &amp; Collaborations</span>
          <h1>Let's build something great together</h1>
          <p>Reach out about Java Spring Boot backend roles, Angular &amp; TypeScript frontend work, or full-stack collaborations.</p>
          <div class="links">
            <a [href]="api.profile().linkedinUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn blue">LinkedIn ↗</a>
            <a [href]="api.profile().githubUrl" target="_blank" rel="noopener noreferrer" class="adesivo btn dark">GitHub (sauban13) ↗</a>
          </div>
        </div>
      </section>

      <section class="form-card adesivo">
        <div class="form-head">
          <h2>{{ i18n.t().writeToMe }}</h2>
          <span class="pillola" [class.pillola-verde]="api.backendOnline()">
            {{ api.backendOnline() ? 'Spring Boot Connected' : 'Standalone Mode' }}
          </span>
        </div>
        <div class="form-body">
          @if (reply()) {
            <div class="done-banner">
              <strong>✓ Message sent (Ref: {{ refId() }})</strong>
              <p>{{ reply() }}</p>
            </div>
          }
          <form (ngSubmit)="submit()" class="grid-form">
            <label>
              <span>Name *</span>
              <input name="name" [(ngModel)]="name" required placeholder="Your name">
            </label>
            <label>
              <span>Email *</span>
              <input name="email" type="email" [(ngModel)]="email" required placeholder="you@company.com">
            </label>
            <label class="full">
              <span>Topic *</span>
              <select name="topic" [(ngModel)]="topic">
                <option value="Full-Stack Role (Java + Angular)">Full-Stack Role (Java + Angular)</option>
                <option value="Spring Boot API Project">Spring Boot API Project</option>
                <option value="Angular / TypeScript App">Angular / TypeScript App</option>
                <option value="Collaboration">Collaboration</option>
              </select>
            </label>
            <label class="full">
              <span>Message *</span>
              <textarea name="message" [(ngModel)]="message" required rows="5" placeholder="Write your message here..."></textarea>
            </label>
            <button type="submit" class="adesivo send-btn full" [disabled]="sending()">
              {{ sending() ? 'Sending...' : i18n.t().send }}
            </button>
          </form>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-wrap {
      max-width: 900px;
      margin: 0 auto;
      padding: 96px 20px 64px;
      display: grid;
      gap: 24px;
    }
    .intro-card {
      display: grid;
      grid-template-columns: 140px 1fr;
      gap: 22px;
      padding: 24px;
      background: var(--face);
      border-radius: 22px;
      align-items: center;
      box-shadow: var(--m-ombra-card);
    }
    .avatar {
      width: 140px;
      height: 140px;
      border-radius: 24px;
    }
    .intro-card h1 {
      margin: 10px 0 8px;
      font-family: var(--m-titolo);
      font-size: clamp(26px, 4vw, 38px);
      line-height: 1.05;
    }
    .intro-card p {
      margin: 0 0 14px;
      color: var(--ink2);
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .btn {
      padding: 9px 18px;
      border-radius: 999px;
      font-family: var(--m-titolo);
      font-size: 13px;
      font-weight: 900;
    }
    .blue { background: var(--m-blu); color: var(--face); }
    .dark { background: var(--m-grafite); color: var(--face); }
    .form-card {
      overflow: hidden;
      border-radius: 22px;
      box-shadow: var(--m-ombra-card);
    }
    .form-head {
      background: var(--m-blu);
      color: var(--face);
      padding: 16px 24px;
      border-bottom: 3px solid var(--m-grafite);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .form-head h2 {
      margin: 0;
      font-family: var(--m-titolo);
    }
    .form-body {
      padding: 24px;
      background: var(--face);
    }
    .grid-form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .full { grid-column: 1 / -1; }
    label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 13px;
      font-weight: 800;
    }
    input, select, textarea {
      padding: 11px 12px;
      border: 2.5px solid var(--m-grafite);
      border-radius: 10px;
      background: var(--m-carta);
      font-size: 14px;
      font-weight: 600;
    }
    .send-btn {
      padding: 13px 20px;
      background: var(--m-giallo);
      font-family: var(--m-titolo);
      font-size: 16px;
      font-weight: 900;
      border-radius: 14px;
    }
    .done-banner {
      margin-bottom: 16px;
      padding: 14px;
      border: 2.5px solid var(--m-grafite);
      border-radius: 12px;
      background: #dff0e6;
    }
    .done-banner p { margin: 4px 0 0; }
    @media (max-width: 720px) {
      .intro-card, .grid-form {
        grid-template-columns: 1fr;
      }
      .intro-card { justify-items: center; text-align: center; }
      .links { justify-content: center; }
    }
  `]
})
export class ContactPageComponent {
  readonly api = inject(PortfolioApiService);
  readonly i18n = inject(I18nService);

  name = '';
  email = '';
  topic = 'Full-Stack Role (Java + Angular)';
  message = '';
  readonly sending = signal(false);
  readonly reply = signal('');
  readonly refId = signal('');

  async submit(): Promise<void> {
    if (!this.name.trim() || !this.email.includes('@') || this.message.trim().length < 10) return;
    this.sending.set(true);
    const res = await this.api.submitContact({
      name: this.name.trim(),
      email: this.email.trim(),
      topic: this.topic,
      message: this.message.trim()
    });
    this.sending.set(false);
    this.reply.set(res.message);
    this.refId.set(res.id);
    this.name = '';
    this.email = '';
    this.message = '';
  }
}
