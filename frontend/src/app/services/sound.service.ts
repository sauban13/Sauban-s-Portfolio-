import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  readonly enabled = signal(false);

  private ctx: AudioContext | null = null;
  private oceanNode: AudioNode | null = null;
  private masterGain: GainNode | null = null;

  toggle(): void {
    const next = !this.enabled();
    this.enabled.set(next);
    if (next) {
      this.ensureContext();
      this.startAmbient();
      this.playTone(523.25, 0.08, 'triangle', 0.06);
      setTimeout(() => this.playTone(659.25, 0.1, 'triangle', 0.05), 65);
    } else {
      this.stopAmbient();
    }
  }

  playClick(): void {
    if (!this.enabled()) return;
    this.playTone(390, 0.045, 'sine', 0.05);
  }

  playSail(): void {
    if (!this.enabled()) return;
    [261.63, 329.63, 392.0, 523.25].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.22, 'triangle', 0.045), i * 70);
    });
  }

  playDock(): void {
    if (!this.enabled()) return;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.18, 'sine', 0.06), i * 85);
    });
  }

  playBubble(): void {
    if (!this.enabled()) return;
    this.ensureContext();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    const now = this.ctx.currentTime;
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.11);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  private ensureContext(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private playTone(freq: number, duration: number, type: OscillatorType, volume: number): void {
    this.ensureContext();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private startAmbient(): void {
    if (!this.ctx || this.oceanNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.2;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.032;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();

    this.oceanNode = noise;
    this.masterGain = gain;
  }

  private stopAmbient(): void {
    try {
      if (this.oceanNode && 'stop' in this.oceanNode) {
        (this.oceanNode as AudioBufferSourceNode).stop();
      }
    } catch {
      // ignore
    }
    this.oceanNode = null;
    this.masterGain = null;
  }
}
