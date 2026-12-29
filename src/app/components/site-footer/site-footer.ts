import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { LOCATIONS, SITE } from '../../content/site-content';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly site = SITE;
  protected readonly cities = LOCATIONS.map((l) => l.city).join(', ');
  protected readonly year = new Date().getFullYear();

  /** Letras de la firma, para encenderlas en orden. */
  protected readonly letters = [...SITE.name];

  /** Avance del encendido: 0 justo antes de que se vea la firma, 1 al llegar al final de la página. */
  protected readonly progress = signal(0);

  private readonly signature = viewChild<ElementRef<HTMLElement>>('signature');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Con "reducir movimiento" la firma se ve encendida desde el inicio.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.progress.set(1);
        return;
      }

      let frame = 0;
      const update = () => {
        frame = 0;
        // Lo que falta para llegar al final de la página. Se empieza a encender
        // justo antes de que la firma aparezca y termina al llegar al final.
        const left = document.documentElement.scrollHeight - scrollY - innerHeight;
        const span = (this.signature()?.nativeElement.offsetHeight || 200) * 1.5;
        this.progress.set(Math.min(1, Math.max(0, 1 - left / span)));
      };
      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      };

      update();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });
  }
}
