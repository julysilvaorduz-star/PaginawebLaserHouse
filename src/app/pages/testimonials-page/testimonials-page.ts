import { Component, DOCUMENT, ElementRef, OnDestroy, computed, inject, signal, viewChild } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { TESTIMONIALS, Testimonial, TestimonialStory } from '../../content/site-content';

/** Cuánto dura una foto en pantalla */
const PHOTO_MS = 6000;

/**
 * Página con todos los testimonios (laserhouse.house/testimonios), en formato
 * de historias: los círculos de arriba son los clientes y el video grande pasa
 * solo al siguiente cuando termina. Los clientes con varios videos o fotos se
 * ven seguidos. El contenido sale de site-content.ts (TESTIMONIALS).
 */
@Component({
  selector: 'app-testimonials-page',
  templateUrl: './testimonials-page.html',
  styleUrl: './testimonials-page.css',
  host: { '(document:keydown)': 'onKey($event)' },
})
export class TestimonialsPage implements OnDestroy {
  protected readonly clients = TESTIMONIALS;

  /** Cliente y pieza (video o foto) que se está viendo */
  protected readonly client = signal(0);
  protected readonly part = signal(0);
  /** Avance de la pieza actual, de 0 a 100 */
  protected readonly progress = signal(0);
  protected readonly muted = signal(true);
  protected readonly paused = signal(false);
  /** Clientes ya vistos, para apagar su círculo */
  protected readonly seen = signal(new Set<number>([0]));

  protected readonly current = computed<Testimonial>(() => this.clients[this.client()]);
  protected readonly stories = computed<TestimonialStory[]>(() => {
    const c = this.current();
    return [{ src: c.video, poster: c.poster }, ...(c.more ?? [])];
  });
  protected readonly story = computed(() => this.stories()[this.part()]);

  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');
  private readonly rail = viewChild<ElementRef<HTMLElement>>('rail');
  private photoTimer?: ReturnType<typeof setTimeout>;
  private photoStart = 0;
  private photoFrame?: number;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    const doc = inject(DOCUMENT);
    const summary = 'Videos de clientes reales de Láser House en Bogotá, Cajicá, Pereira y Tunja.';
    title.setTitle('Testimonios | Láser House');
    meta.updateTag({ name: 'description', content: summary });
    meta.updateTag({ property: 'og:title', content: 'Testimonios | Láser House' });
    meta.updateTag({ property: 'og:description', content: summary });
    meta.updateTag({ property: 'og:url', content: 'https://laserhouse.house/testimonios' });
    doc.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://laserhouse.house/testimonios');
  }

  ngOnDestroy(): void {
    this.stopPhoto();
  }

  /** Elegir un cliente desde los círculos */
  protected pick(i: number): void {
    this.go(i, 0);
  }

  protected next(): void {
    if (this.part() < this.stories().length - 1) {
      this.go(this.client(), this.part() + 1);
    } else {
      this.go((this.client() + 1) % this.clients.length, 0);
    }
  }

  protected prev(): void {
    if (this.part() > 0) {
      this.go(this.client(), this.part() - 1);
    } else {
      const c = (this.client() - 1 + this.clients.length) % this.clients.length;
      const count = 1 + (this.clients[c].more?.length ?? 0);
      this.go(c, count - 1);
    }
  }

  private go(client: number, part: number): void {
    this.stopPhoto();
    this.client.set(client);
    this.part.set(part);
    this.progress.set(0);
    this.paused.set(false);
    this.seen.update((s) => new Set(s).add(client));
    // El círculo del cliente actual siempre a la vista
    queueMicrotask(() => {
      const rail = this.rail()?.nativeElement;
      const bubble = rail?.children[client] as HTMLElement | undefined;
      bubble?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    if (this.story().photo) this.startPhoto();
  }

  /** La primera vez que tocan el sonido, queda activado para los siguientes */
  protected toggleSound(): void {
    this.muted.update((m) => !m);
    const v = this.video()?.nativeElement;
    if (v) {
      v.muted = this.muted();
      v.play().catch(() => undefined);
    }
  }

  protected togglePause(): void {
    const v = this.video()?.nativeElement;
    if (this.story().photo) {
      if (this.paused()) {
        this.paused.set(false);
        this.startPhoto(this.progress());
      } else {
        this.paused.set(true);
        this.stopPhoto();
      }
      return;
    }
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => undefined);
      this.paused.set(false);
    } else {
      v.pause();
      this.paused.set(true);
    }
  }

  protected onTime(event: Event): void {
    const v = event.target as HTMLVideoElement;
    if (v.duration) this.progress.set((v.currentTime / v.duration) * 100);
  }

  protected onLoaded(event: Event): void {
    const v = event.target as HTMLVideoElement;
    v.muted = this.muted();
    v.play().catch(() => {
      // El navegador no dejó reproducir: se queda en pausa con el botón de play
      this.paused.set(true);
    });
  }

  private startPhoto(from = 0): void {
    this.stopPhoto();
    this.photoStart = performance.now() - (from / 100) * PHOTO_MS;
    const tick = () => {
      const pct = Math.min(((performance.now() - this.photoStart) / PHOTO_MS) * 100, 100);
      this.progress.set(pct);
      if (pct >= 100) {
        this.next();
      } else {
        this.photoFrame = requestAnimationFrame(tick);
      }
    };
    this.photoFrame = requestAnimationFrame(tick);
  }

  private stopPhoto(): void {
    if (this.photoTimer) clearTimeout(this.photoTimer);
    if (this.photoFrame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.photoFrame);
    }
    this.photoFrame = undefined;
  }

  protected onKey(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select')) return;
    if (event.key === 'ArrowRight') this.next();
    if (event.key === 'ArrowLeft') this.prev();
  }

  /** Ancho de cada rayita de avance (100 % = la que ya pasó) */
  protected barWidth(i: number): number {
    if (i < this.part()) return 100;
    if (i > this.part()) return 0;
    return this.progress();
  }
}
