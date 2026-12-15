import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { MAIN_WHATSAPP, TATTOO, whatsappLink } from '../../content/site-content';
import { startInkParticles } from './ink-particles';

@Component({
  selector: 'app-tattoo-removal',
  templateUrl: './tattoo-removal.html',
  styleUrl: './tattoo-removal.css',
})
export class TattooRemoval {
  protected readonly content = TATTOO;
  protected readonly whatsapp = whatsappLink(MAIN_WHATSAPP, TATTOO.whatsappMessage);

  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('clip');
  private readonly ink = viewChild.required<ElementRef<HTMLCanvasElement>>('ink');
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Solo en el navegador. El video se descarga cuando la sección entra en pantalla
    // y se pausa al salir. Con reducción de movimiento o ahorro de datos, se muestra
    // la imagen fija con controles para reproducirlo manualmente.
    afterNextRender(() => {
      const video = this.video().nativeElement;
      video.muted = true;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData;

      // Las partículas de tinta solo se animan mientras la sección está en pantalla.
      if (!reduceMotion) {
        this.inkParticles(destroyRef);
      }

      if (reduceMotion || saveData || !('IntersectionObserver' in window)) {
        video.controls = true;
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            video.preload = 'auto';
            video.play().catch(() => (video.controls = true));
          } else {
            video.pause();
          }
        },
        { threshold: 0.25 },
      );

      observer.observe(video);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  private inkParticles(destroyRef: DestroyRef): void {
    if (!('IntersectionObserver' in window)) {
      return;
    }
    const particles = startInkParticles(this.ink().nativeElement);
    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? particles.play() : particles.pause(),
    );
    observer.observe(this.section().nativeElement);
    destroyRef.onDestroy(() => {
      observer.disconnect();
      particles.destroy();
    });
  }
}
