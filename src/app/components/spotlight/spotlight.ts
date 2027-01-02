import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { MAIN_WHATSAPP, SPOTLIGHTS, whatsappLink } from '../../content/site-content';

/** Segundos que se queda cada mensaje */
const SECONDS = 5;

/**
 * Cápsula de vidrio que va montada sobre la unión de la portada con la sección
 * siguiente. Pasa sola entre promos, tratamientos estrella y recomendaciones
 * (se editan en site-content.ts, SPOTLIGHTS). Se detiene con el mouse encima.
 */
@Component({
  selector: 'app-spotlight',
  templateUrl: './spotlight.html',
  styleUrl: './spotlight.css',
})
export class Spotlight {
  protected readonly items = SPOTLIGHTS.map((s) => {
    const href = s.href ?? whatsappLink(MAIN_WHATSAPP, s.message);
    return { ...s, link: href, external: !s.href || s.href.startsWith('http') };
  });
  protected readonly index = signal(0);
  protected readonly paused = signal(false);
  protected readonly item = computed(() => this.items[this.index()]);
  protected readonly seconds = SECONDS;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        if (!this.paused() && !document.hidden) this.next();
      }, SECONDS * 1000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected next(): void {
    this.index.update((i) => (i + 1) % this.items.length);
  }

  protected go(i: number): void {
    this.index.set(i);
  }
}
