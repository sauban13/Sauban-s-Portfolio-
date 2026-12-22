import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioApiService } from '../services/portfolio-api.service';
import { SoundService } from '../services/sound.service';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-contact-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close.emit()" role="dialog" aria-modal="true" aria-label="Contact Sauban Adil Khan">
      <div class="dialog-card adesivo" (click)="$event.stopPropagation()">
        <div class="dialog-head">
          <div class="head-left">
            <img src="/assets/sauban-avatar.svg" alt="Sauban avatar" class="head-avatar">
            <div>
              <div class="eyebrow">SAUBAN ADIL KHAN</div>
              <h2>{{ i18n.t().writeToMe }}</h2>
            </div>
          </div>
          <button type="button" class="close-btn adesivo" (click)="close.emit()" aria-label="Close">✕</button>
        </div>

        <div class="dialog-body">
          @if (submittedMessage()) {
            <div class="success-box adesivo">
              <div class="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>{{ submittedMessage() }}</p>
              <p class="ref-id">Ref ID: <code>{{ refId() }}</code></p>
              <button type="button" class="send-btn adesivo" (click)="reset()">Send another message</button>
            </div>
          } @else {
            <form (ngSubmit)="submit()" #f="ngForm" class="contact-form">
              <label>
                <span>Name *</span>
                <input name="name" [(ngModel)]="name" required placeholder="Your name">
              </label>
              <label>
                <span>Email *</span>
                <input name="email" type="email" [(ngModel)]="email" required placeholder="you@company.com">
              </label>
              <label>
                <span>What do you need? *</span>
                <select name="topic" [(ngModel)]="topic" required>
                  <option value="Full-Stack Role / Hiring">Full-Stack Role / Hiring (Java + Angular)</option>
                  <option value="Spring Boot Backend Project">Spring Boot Backend Project</option>
                  <option value="Angular / TypeScript Web App">Angular / TypeScript Web App</option>
                  <option value="Collaboration">Collaboration / Open Source</option>
                  <option value="Say Hello">Just saying hello</option>
                </select>
              </label>
              <label>
                <span>Message *</span>
                <textarea name="message" [(ngModel)]="message" required minlength="10" rows="4"
                          placeholder="Tell me about the opportunity, project, or idea..."></textarea>
              </label>

              @if (errorText()) {
                <p class="error-msg">{{ errorText() }}</p>
              }

              <button type="submit" class="send-btn adesivo" [disabled]="submitting()">
                {{ submitting() ? 'Sending...' : i18n.t().send }}
              </button>
            </form>
          }

          <div class="social-row">
            <a [href]="api.profile().linkedinUrl" target="_blank" rel="noopener noreferrer" class="pillola pillola-blu">
              LinkedIn ↗
            </a>
            <a [href]="api.profile().githubUrl" target="_blank" rel="noopener noreferrer" class="pillola pillola-scura">
              GitHub (sauban13) ↗
            </a>
            <span class="api-badge pillola" [class.pillola-verde]="api.backendOnline()">
              {{ api.backendOnline() ? 'Spring Boot API Live' : 'Standalone Mode' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 120;
      background: rgba(15, 58, 115, 0.58);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .dialog-card {
      width: min(520px, 100%);
      max-height: calc(100vh - 40px);
      overflow: hidden;
      border-radius: 20px;
      box-shadow: 7px 8px 0 var(--m-grafite);
      display: flex;
      flex-direction: column;
    }
    .dialog-head {
      background: var(--m-blu);
      color: var(--face);
      padding: 16px 20px;
      border-bottom: 3px solid var(--m-grafite);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .head-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .head-avatar {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      border: 2.5px solid var(--m-grafite);
      background: var(--face);
    }
    .eyebrow {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      opacity: 0.88;
    }
    .dialog-head h2 {
      margin: 0;
      font-family: var(--m-titolo);
      font-size: 24px;
      line-height: 1.05;
    }
    .close-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      font-size: 18px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--m-carta);
    }
    .dialog-body {
      padding: 20px;
      overflow-y: auto;
      background: var(--m-carta);
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .contact-form label {
      display: flex;
      flex-direction: column;
      gap: 5px;
      font-size: 13px;
      font-weight: 800;
    }
    .contact-form input,
    .contact-form select,
    .contact-form textarea {
      width: 100%;
      padding: 10px 12px;
      border: 2.5px solid var(--m-grafite);
      border-radius: 10px;
      background: var(--face);
      color: var(--ink);
      font-size: 14px;
      font-weight: 600;
    }
    .send-btn {
      width: 100%;
      margin-top: 6px;
      padding: 12px 18px;
      background: var(--m-giallo);
      color: var(--m-grafite);
      font-family: var(--m-titolo);
      font-size: 17px;
      font-weight: 900;
      border-radius: 14px;
    }
    .error-msg {
      margin: 0;
      color: var(--m-rosso);
      font-size: 13px;
      font-weight: 700;
    }
    .success-box {
      padding: 20px;
      text-align: center;
      background: var(--face);
    }
    .success-icon {
      width: 52px;
      height: 52px;
      margin: 0 auto 10px;
      border-radius: 50%;
      background: var(--m-verde);
      color: var(--face);
      border: 3px solid var(--m-grafite);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      font-weight: 900;
    }
    .success-box h3 {
      margin: 0 0 8px;
      font-family: var(--m-titolo);
    }
    .ref-id {
      font-size: 12px;
      color: var(--ink2);
    }
    .social-row {
      margin-top: 16px;
      padding-top: 14px;
      border-top: 2px dashed rgba(35, 37, 42, 0.25);
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .api-badge {
      margin-left: auto;
      font-size: 11px;
    }
  `]
})
export class ContactModalComponent {
  @Output() close = new EventEmitter<void>();

  readonly api = inject(PortfolioApiService);
  readonly sound = inject(SoundService);
  readonly i18n = inject(I18nService);

  name = '';
  email = '';
  topic = 'Full-Stack Role / Hiring';
  message = '';

  readonly submitting = signal(false);
  readonly errorText = signal('');
  readonly submittedMessage = signal('');
  readonly refId = signal('');

  async submit(): Promise<void> {
    if (!this.name.trim() || !this.email.includes('@') || this.message.trim().length < 10) {
      this.errorText.set('Please fill in your name, a valid email, and a message (at least 10 characters).');
      return;
    }
    this.errorText.set('');
    this.submitting.set(true);
    this.sound.playClick();
    const res = await this.api.submitContact({
      name: this.name.trim(),
      email: this.email.trim(),
      topic: this.topic,
      message: this.message.trim()
    });
    this.submitting.set(false);
    this.submittedMessage.set(res.message);
    this.refId.set(res.id);
    this.sound.playDock();
  }

  reset(): void {
    this.name = '';
    this.email = '';
    this.message = '';
    this.submittedMessage.set('');
    this.refId.set('');
  }
}
