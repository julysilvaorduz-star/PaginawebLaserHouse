import { Component, ElementRef, afterNextRender, viewChild } from '@angular/core';
import { BRAND_PATHS, BRAND_STAR_VIEWBOX } from '../../content/brand-paths';

/** Momento (ms desde que empezó a cargar la página) en que sube el telón. Igual que en intro.css. */
const LIFT_AT = 2500;
/** Duración de la subida del telón (ms). Igual que en intro.css. */
const LIFT_DURATION = 800;

/**
 * Animación de entrada: la estrella del logo aparece girando en el centro, se
 * abre en la línea del haz láser hacia ambos lados, aparece "Láser House" y el
 * telón sube.
 *
 * Traspaso: al subir el telón, "Láser House" y su línea no se van con él; se
 * deslizan hasta el lugar exacto del logo de la portada y se quedan como ese
 * mismo logo, para que no se vea duplicado.
 *
 * La animación es CSS. El script del <head> (index.html) decide si se muestra:
 * una vez por visita y nunca con "reducir movimiento". Este componente solo
 * agrega el traspaso; si JavaScript llega tarde, el logo sube con el telón.
 */
@Component({
  selector: 'app-intro',
  templateUrl: './intro.html',
  styleUrl: './intro.css',
})
export class Intro {
  protected readonly starPath = BRAND_PATHS.star;
  protected readonly starViewBox = BRAND_STAR_VIEWBOX;

  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');

  constructor() {
    afterNextRender(() => {
      const root = document.documentElement;
      if (!root.classList.contains('intro-play')) {
        return;
      }

      // Hace falta un margen para preparar el traspaso antes de que suba el telón.
      const wait = LIFT_AT - performance.now();
      if (wait < 120) {
        return;
      }

      // Solo hay traspaso si la portada tiene el logo grande donde aterrizar;
      // si no, el logo de la entrada sube junto con el telón.
      if (!document.querySelector('.hero .wordmark')) {
        return;
      }

      root.classList.add('intro-handoff');

      window.setTimeout(() => {
        const content = this.content().nativeElement;
        const from = content.querySelector('.wordmark')?.getBoundingClientRect();
        const to = document.querySelector('.hero .wordmark')?.getBoundingClientRect();

        if (from && to) {
          const dx = to.left + to.width / 2 - (from.left + from.width / 2);
          const dy = to.top - from.top;
          content.style.transform = `translate(${dx}px, ${dy}px)`;
        }

        // Al terminar, el logo de la portada toma el lugar del de la entrada.
        window.setTimeout(() => root.classList.add('intro-done'), LIFT_DURATION + 50);
      }, wait);
    });
  }
}
