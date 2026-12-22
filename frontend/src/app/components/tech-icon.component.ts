import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tech-icon',
  standalone: true,
  template: `
    <span class="tech-dot" [style.background]="colorFor(name)">{{ glyphFor(name) }}</span>
  `,
  styles: [`
    .tech-dot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 6px;
      border: 1.5px solid #23252a;
      color: #fbf9f4;
      font-family: "Arial Black", "Segoe UI Black", sans-serif;
      font-size: 9px;
      font-weight: 900;
      letter-spacing: -0.04em;
      flex-shrink: 0;
    }
  `]
})
export class TechIconComponent {
  @Input({ required: true }) name = '';

  colorFor(name: string): string {
    const n = name.toLowerCase();
    if (n.includes('angular')) return '#dd0031';
    if (n.includes('typescript')) return '#3178c6';
    if (n.includes('spring')) return '#6db33f';
    if (n.includes('java') && !n.includes('script')) return '#e76f00';
    if (n.includes('javascript')) return '#d4a600';
    if (n.includes('three')) return '#23252a';
    if (n.includes('react')) return '#087ea4';
    if (n.includes('mysql') || n.includes('sql')) return '#1e5ba8';
    if (n.includes('mongo')) return '#22744a';
    if (n.includes('firebase')) return '#e2661b';
    if (n.includes('docker')) return '#2496ed';
    if (n.includes('stripe')) return '#635bff';
    if (n.includes('maven')) return '#c71a36';
    if (n.includes('python')) return '#3776ab';
    if (n.includes('node') || n.includes('express')) return '#339933';
    if (n.includes('tailwind')) return '#06b6d4';
    if (n.includes('html')) return '#e34f26';
    if (n.includes('css')) return '#1572b6';
    if (n.includes('flutter')) return '#02569b';
    if (n.includes('git')) return '#23252a';
    return '#1e5ba8';
  }

  glyphFor(name: string): string {
    const n = name.toLowerCase();
    if (n.includes('angular')) return 'A';
    if (n.includes('typescript')) return 'TS';
    if (n.includes('javascript')) return 'JS';
    if (n.includes('spring boot')) return 'SB';
    if (n.includes('spring ai')) return 'AI';
    if (n.includes('spring security')) return 'SS';
    if (n.includes('spring')) return 'S';
    if (n.includes('java')) return 'J';
    if (n.includes('three')) return '3D';
    if (n.includes('react')) return 'R';
    if (n.includes('mysql')) return 'MY';
    if (n.includes('sql')) return 'SQ';
    if (n.includes('mongo')) return 'M';
    if (n.includes('firebase')) return 'FB';
    if (n.includes('docker')) return 'DK';
    if (n.includes('stripe')) return '$';
    if (n.includes('maven')) return 'MV';
    if (n.includes('python')) return 'PY';
    if (n.includes('node')) return 'N';
    if (n.includes('express')) return 'EX';
    if (n.includes('tailwind')) return 'TW';
    if (n.includes('html')) return 'H';
    if (n.includes('css')) return 'CS';
    if (n.includes('rest')) return 'AP';
    if (n.includes('rxjs')) return 'RX';
    if (n.includes('vercel')) return 'V';
    if (n.includes('vite')) return 'VT';
    if (n.includes('jwt')) return 'JW';
    if (n === 'c') return 'C';
    return name.slice(0, 2).toUpperCase();
  }
}
