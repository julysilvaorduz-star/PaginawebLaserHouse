import { Component, computed, input } from '@angular/core';

/** Partes de la silueta (vista de frente), las mismas del cotizador */
const BODY = [
  { id: 'head', d: 'M12 1a3.6 3.6 0 1 1 0 7.2A3.6 3.6 0 0 1 12 1z' },
  { id: 'torso', d: 'M9.5 9h5a2.5 2.5 0 0 1 2.5 2.5V21H7v-9.5A2.5 2.5 0 0 1 9.5 9z' },
  { id: 'armL', d: 'M4.6 9.6a1.6 1.6 0 0 1 1.6 1.6v11.6a1.6 1.6 0 0 1-3.2 0V11.2a1.6 1.6 0 0 1 1.6-1.6z' },
  { id: 'armR', d: 'M19.4 9.6a1.6 1.6 0 0 1 1.6 1.6v11.6a1.6 1.6 0 0 1-3.2 0V11.2a1.6 1.6 0 0 1 1.6-1.6z' },
  { id: 'hips', d: 'M7 21.6h10V25a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 25z' },
  { id: 'thighL', d: 'M7.6 27h3.8v6.6H7.6z' },
  { id: 'thighR', d: 'M12.6 27h3.8v6.6h-3.8z' },
  { id: 'shinL', d: 'M7.8 34.2h3.4v7.6a1.7 1.7 0 0 1-3.4 0z' },
  { id: 'shinR', d: 'M12.8 34.2h3.4v7.6a1.7 1.7 0 0 1-3.4 0z' },
];

const LIT: Record<string, string[]> = {
  Rostro: ['head'],
  Brazos: ['armL', 'armR'],
  Glúteos: ['hips'],
  'Media pierna': ['shinL', 'shinR'],
  'Pierna completa': ['thighL', 'thighR', 'shinL', 'shinR'],
  'Full Body': BODY.map((p) => p.id),
};

/** Muñequito con la zona del cuerpo resaltada */
@Component({
  selector: 'app-zone-figure',
  template: `
    <svg viewBox="0 0 24 44" aria-hidden="true">
      @for (part of body; track part.id) {
        <path [attr.d]="part.d" [class.on]="lit().includes(part.id)" />
      }
      @if (zone() === 'Axilas') {
        <circle class="on" cx="7.2" cy="11.5" r="1.6" />
        <circle class="on" cx="16.8" cy="11.5" r="1.6" />
      }
      @if (zone() === 'Bikini') {
        <path class="on" d="M9 22h6l-3 4.5z" />
      }
    </svg>
  `,
  styles: `
    :host { display: inline-block; }
    svg { display: block; width: 100%; height: 100%; }
    path, circle { fill: currentColor; opacity: 0.2; }
    .on { opacity: 1; }
  `,
})
export class ZoneFigure {
  readonly zone = input.required<string>();
  protected readonly body = BODY;
  protected readonly lit = computed(() => LIT[this.zone()] ?? []);
}
