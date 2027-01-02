import { Component, ElementRef, afterNextRender, computed, signal, viewChild } from '@angular/core';
import { HOME_TESTIMONIALS } from '../../content/site-content';

/**
 * Testimonios en video (antes del footer). Los videos se mueven sin sonido
 * dentro de cada tarjeta solo mientras se ven en pantalla; con «ver» se abren
 * grandes y con sonido. Los videos van en public/media/testimonios
 * (se editan en site-content.ts, TESTIMONIALS; en la portada salen los que tienen «preview»).
 */
@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  protected readonly testimonials = HOME_TESTIMONIALS;
  protected readonly current = signal(0);
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);
  /** La línea que muestra qué parte del slider se está viendo */
  protected readonly barStart = signal(0);
  protected readonly barSize = signal(100);
  protected readonly missing = signal(new Set<number>());
  private readonly activeIndex = signal<number | null>(null);
  protected readonly active = computed(() => {
    const i = this.activeIndex();
    return i === null ? null : this.testimonials[i];
  });

  private readonly track = viewChild<ElementRef<HTMLElement>>('track');
  private readonly player = viewChild<ElementRef<HTMLDialogElement>>('player');

  constructor() {
    afterNextRender(() => {
      const track = this.track()?.nativeElement;
      if (!track) return;
      this.onScroll();
      addEventListener('resize', () => this.onScroll(), { passive: true });
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      if (reduceMotion || saveData || !('IntersectionObserver' in window)) return;

      // Solo se reproducen los videos que se están viendo
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const video = entry.target as HTMLVideoElement;
            if (entry.isIntersecting) {
              video.play().catch(() => undefined);
            } else {
              video.pause();
            }
          }
        },
        { threshold: 0.4 },
      );
      track.querySelectorAll('video').forEach((v) => observer.observe(v));
    });
  }

  protected markMissing(i: number): void {
    this.missing.update((set) => new Set(set).add(i));
  }

  private cards(): HTMLElement[] {
    return Array.from(this.track()?.nativeElement.children ?? []) as HTMLElement[];
  }

  protected onScroll(): void {
    const track = this.track()?.nativeElement;
    if (!track) return;
    const cards = this.cards();
    const left = track.scrollLeft;
    let best = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft - left - this.pad(track)) <
          Math.abs(cards[best].offsetLeft - left - this.pad(track))) {
        best = i;
      }
    });
    this.current.set(best);
    this.atStart.set(left <= 4);
    this.atEnd.set(left + track.clientWidth >= track.scrollWidth - 4);
    this.barSize.set((track.clientWidth / track.scrollWidth) * 100);
    this.barStart.set((left / track.scrollWidth) * 100);
  }

  private pad(track: HTMLElement): number {
    return parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
  }

  protected move(step: number): void {
    const track = this.track()?.nativeElement;
    const next = Math.min(Math.max(this.current() + step, 0), this.testimonials.length - 1);
    const card = this.cards()[next];
    if (!track || !card) return;
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: card.offsetLeft - this.pad(track),
      behavior: smooth ? 'smooth' : 'auto',
    });
    this.current.set(next);
  }

  protected open(i: number): void {
    this.activeIndex.set(i);
    this.player()?.nativeElement.showModal();
  }

  protected close(): void {
    this.player()?.nativeElement.close();
  }

  protected onClose(): void {
    this.activeIndex.set(null);
  }

  /** Cerrar al tocar fuera del video */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.player()?.nativeElement) this.close();
  }
}
