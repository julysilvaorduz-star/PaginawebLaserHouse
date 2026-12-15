import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { SERVICE_GROUPS } from '../../content/site-content';

/** Colores de cada tarjeta, en el orden de las categorías (paleta de Láser House). */
const CARD_THEMES = ['espresso', 'cacao', 'nude', 'arena'] as const;

@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  protected readonly groups = SERVICE_GROUPS.map((group, index) => ({
    ...group,
    theme: CARD_THEMES[index % CARD_THEMES.length],
  }));

  /** Tarjeta visible en el carrusel del celular. */
  protected readonly active = signal(0);

  private readonly stack = viewChild.required<ElementRef<HTMLElement>>('stack');

  /** Al deslizar, marca el punto de la tarjeta que quedó a la vista. */
  protected onScroll(): void {
    const stack = this.stack().nativeElement;
    const cards = Array.from(stack.children) as HTMLElement[];
    if (cards.length < 2) {
      return;
    }
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    if (step <= 0) {
      return; // en computador las tarjetas van una debajo de otra
    }
    const index = Math.round(stack.scrollLeft / step);
    this.active.set(Math.max(0, Math.min(cards.length - 1, index)));
  }

  /** Al tocar un punto, desliza hasta esa tarjeta. */
  protected goTo(index: number): void {
    const stack = this.stack().nativeElement;
    const card = stack.children[index] as HTMLElement | undefined;
    if (!card) {
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    stack.scrollTo({
      left: card.offsetLeft - stack.offsetLeft - parseFloat(getComputedStyle(stack).paddingLeft),
      behavior: reduce ? 'auto' : 'smooth',
    });
  }
}
