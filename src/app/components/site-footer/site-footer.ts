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

  /**
   * Si la firma está encendida. Se enciende cuando ya se ve la mitad de la
   * firma; desde ahí el encendido letra por letra va solo, con su propio
   * tiempo (unos 3 segundos), aunque la persona deje de bajar.
   */
  protected readonly lit = signal(false);

  private readonly signature = viewChild<ElementRef<HTMLElement>>('signature');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Con "reducir movimiento" la firma se ve encendida desde el inicio.
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.lit.set(true);
        return;
      }

      let frame = 0;
      const update = () => {
        frame = 0;
        // Lo que falta para llegar al final de la página: con menos de media
        // firma por recorrer, la firma ya se ve en buena parte y se enciende
        const left = document.documentElement.scrollHeight - scrollY - innerHeight;
        const half = (this.signature()?.nativeElement.offsetHeight || 200) * 0.5;
        this.lit.set(left <= half);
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
