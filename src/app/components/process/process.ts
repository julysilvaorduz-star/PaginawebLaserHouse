import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { STEPS } from '../../content/site-content';

@Component({
  selector: 'app-process',
  templateUrl: './process.html',
  styleUrl: './process.css',
})
export class Process {
  protected readonly steps = STEPS;

  /** Cuántos pasos ya alcanzó el haz (se encienden). */
  protected readonly lit = signal(0);

  private readonly list = viewChild.required<ElementRef<HTMLOListElement>>('list');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const list = this.list().nativeElement;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Sin animación: el haz completo y todos los pasos encendidos.
      if (reduceMotion) {
        list.style.setProperty('--progress', '1');
        this.lit.set(this.steps.length);
        return;
      }

      const vertical = window.matchMedia('(max-width: 860px)');
      let thresholds: number[] = [];
      let frame = 0;

      /** Posición de cada número a lo largo de la línea, de 0 a 1. */
      const measure = () => {
        const box = list.getBoundingClientRect();
        const nums = Array.from(list.querySelectorAll<HTMLElement>('.num'));
        thresholds = nums.map((num) => {
          const r = num.getBoundingClientRect();
          return vertical.matches
            ? (r.top + r.height / 2 - box.top) / box.height
            : (r.left + r.width / 2 - box.left) / box.width;
        });
      };

      const update = () => {
        frame = 0;
        const box = list.getBoundingClientRect();
        const vh = window.innerHeight;

        // Horizontal: el haz se llena mientras la fila sube del 85 % al 35 % de la pantalla.
        // Vertical (celular): la punta del haz sigue una línea imaginaria al 60 % de la pantalla.
        const raw = vertical.matches
          ? (vh * 0.6 - box.top) / box.height
          : (vh * 0.85 - box.top) / (vh * 0.5);
        const progress = Math.min(1, Math.max(0, raw));

        list.style.setProperty('--progress', progress.toFixed(4));
        const count = thresholds.filter((t) => progress >= t - 0.01).length;
        if (count !== this.lit()) {
          this.lit.set(count);
        }
      };

      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      };
      const onResize = () => {
        measure();
        onScroll();
      };

      measure();
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        cancelAnimationFrame(frame);
      });
    });
  }
}
