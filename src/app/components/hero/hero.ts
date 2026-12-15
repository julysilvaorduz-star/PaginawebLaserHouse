import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { HERO, LOCATIONS, SITE } from '../../content/site-content';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly brand = SITE.name;
  protected readonly cities = LOCATIONS.map((l) => l.city);

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('bg');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Solo en el navegador: el video arranca después de renderizar.
    // Si la persona pidió reducir el movimiento o tiene el ahorro de datos activo,
    // se queda la imagen fija (poster) y el video no se descarga.
    afterNextRender(() => {
      const video = this.video().nativeElement;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData;

      if (reduceMotion || saveData) {
        return;
      }

      video.muted = true;
      video.preload = 'auto';

      // La portada queda fija debajo de las demás secciones: cuando ya está
      // cubierta, el video se pausa para no gastar batería ni procesador.
      const onScroll = () => {
        const covered = window.scrollY > window.innerHeight;
        if (covered && !video.paused) {
          video.pause();
        } else if (!covered && video.paused) {
          video.play().catch(() => {
            // Si el navegador bloquea la reproducción automática, se ve el poster.
          });
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
      onScroll();
    });
  }
}
