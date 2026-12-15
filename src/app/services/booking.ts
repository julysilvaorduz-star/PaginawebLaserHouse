import { Injectable, signal } from '@angular/core';

/**
 * Comparte la sede elegida entre secciones: al tocar "Agendar en Cajicá" en Sedes,
 * la página baja al formulario de "Agenda tu valoración" con Cajicá ya marcada.
 */
@Injectable({ providedIn: 'root' })
export class Booking {
  readonly sede = signal<string | null>(null);

  /** Lleva al formulario; si se indica una sede, la deja marcada. */
  open(city?: string): void {
    if (city) {
      this.sede.set(city);
    }
    const form = document.getElementById('contacto');
    if (!form) {
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
}
