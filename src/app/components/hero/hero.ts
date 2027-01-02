import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { HERO, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';
import { Spotlight } from '../spotlight/spotlight';

/** Letra del título con su posición (para encenderla en orden). */
interface Char {
  char: string;
  index: number;
}

@Component({
  selector: 'app-hero',
  imports: [Spotlight],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly whatsapp = whatsappLink(MAIN_WHATSAPP, HERO.whatsappMessage);

  /**
   * El título separado en palabras y letras. Las palabras no se parten al
   * cambiar de línea; cada letra se enciende según el avance del scroll.
   */
  protected readonly words: Char[][] = (() => {
    let index = 0;
    return HERO.title.split(' ').map((word) => [...word].map((char) => ({ char, index: index++ })));
  })();
  protected readonly letters = this.words.reduce((n, w) => n + w.length, 0);

  /** Avance del encendido: 0 arriba de la página, 1 al final del tramo en que la portada se queda quieta. */
  protected readonly progress = signal(0);

  private readonly host = inject(ElementRef<HTMLElement>);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Con "reducir movimiento" el título se ve encendido desde el inicio.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.progress.set(1);
        return;
      }

      // Tramo de scroll en que la portada está quieta: el valor real de --hero-pin
      // (0 en pantallas bajas, donde la portada no se fija)
      let pin = 0;
      const measure = () => {
        const probe = document.createElement('div');
        probe.style.cssText = 'position:absolute;visibility:hidden;height:var(--hero-pin, 0px)';
        document.body.appendChild(probe);
        pin = probe.offsetHeight;
        probe.remove();
        update();
      };

      let frame = 0;
      const update = () => {
        frame = 0;
        const distance = pin || (this.host.nativeElement.offsetHeight || innerHeight) * 0.45;
        this.progress.set(Math.min(1, Math.max(0, scrollY / distance)));
      };
      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      };

      measure();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', measure);
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', measure);
        cancelAnimationFrame(frame);
      });
    });
  }
}
