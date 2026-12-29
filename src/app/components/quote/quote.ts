import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Booking } from '../../services/booking';
import { BRAND_PATHS, BRAND_STAR_VIEWBOX } from '../../content/brand-paths';
import {
  DEPILATION_PACKAGES,
  DEPILATION_ZONES,
  LOCATIONS,
  MAIN_WHATSAPP,
  whatsappLink,
} from '../../content/site-content';

const FULL_BODY = 'Full Body';

/** Línea del recibo. `key` cambia cuando cambia el valor, así la línea se "reimprime". */
interface ReceiptLine {
  key: string;
  label: string;
  value: string;
  kind?: 'muted' | 'strike' | 'discount' | 'total';
}

/** $1.050.000 (pesos colombianos, sin decimales). */
function cop(value: number): string {
  return '$' + Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Calculadora de depilación láser con forma de recibo: a medida que la persona
 * elige zonas, sesiones y sede, las líneas se van "imprimiendo" en el recibo.
 */
@Component({
  selector: 'app-quote',
  templateUrl: './quote.html',
  styleUrl: './quote.css',
})
export class Quote {
  protected readonly booking = inject(Booking);
  protected readonly zones = DEPILATION_ZONES;

  /** Partes de la silueta de los íconos de zona (vista de frente). */
  protected readonly body = [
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

  /** Partes de la silueta que se resaltan en cada zona. */
  protected litParts(zone: string): string[] {
    switch (zone) {
      case 'Rostro':
        return ['head'];
      case 'Brazos':
        return ['armL', 'armR'];
      case 'Glúteos':
        return ['hips'];
      case 'Media pierna':
        return ['shinL', 'shinR'];
      case 'Pierna completa':
        return ['thighL', 'thighR', 'shinL', 'shinR'];
      case 'Full Body':
        return this.body.map((p) => p.id);
      default:
        return [];
    }
  }
  protected readonly packages = DEPILATION_PACKAGES;
  protected readonly cities = LOCATIONS.map((l) => l.city);
  protected readonly cop = cop;
  protected readonly starPath = BRAND_PATHS.star;
  protected readonly starViewBox = BRAND_STAR_VIEWBOX;

  protected readonly selected = signal<string[]>([]);
  /** 1 = sesión individual; 6, 8, 10… = paquete. */
  protected readonly sessions = signal(1);
  protected readonly error = signal('');
  /** Fecha del recibo (se pone en el navegador, no al compilar). */
  protected readonly date = signal('');

  protected readonly chosenZones = computed(() => this.zones.filter((z) => this.selected().includes(z.name)));
  protected readonly perSession = computed(() => this.chosenZones().reduce((sum, z) => sum + z.price, 0));
  protected readonly before = computed(() => this.perSession() * this.sessions());
  protected readonly total = computed(() => this.priceFor(this.sessions()));
  protected readonly savings = computed(() => this.before() - this.total());
  protected readonly isPackage = computed(() => this.sessions() > 1);

  /** Regalo que corresponde al total elegido (o null). */
  protected readonly gift = computed(() => this.giftFor(this.total()));

  /**
   * Siguiente regalo: cuánto falta y la forma más corta de llegar. Si un paquete
   * con más sesiones lo alcanza (con las mismas zonas), se sugiere ese paquete;
   * si no, se invita a sumar otra zona.
   */
  protected readonly nextGift = computed(() => {
    if (!this.chosenZones().length) {
      return null;
    }
    const total = this.total();
    const next = [...this.packages.gifts].reverse().find((g) => g.from > total);
    if (!next) {
      return null;
    }
    const plan = this.packages.sessions
      .filter((n) => n > this.sessions())
      .map((n) => ({ sessions: n, total: this.priceFor(n) }))
      .find((p) => p.total >= next.from);
    return { gift: next.gift, missing: next.from - total, plan: plan ?? null };
  });

  /** Opciones del paso 2: sesión individual y paquetes, con su precio y ahorro. */
  protected readonly plans = computed(() =>
    [1, ...this.packages.sessions].map((n) => {
      const before = this.perSession() * n;
      const total = this.priceFor(n);
      return { sessions: n, total, savings: before - total, gift: this.giftFor(total) };
    }),
  );

  private giftFor(total: number): string | null {
    return this.packages.gifts.find((g) => total >= g.from)?.gift ?? null;
  }

  /** Precio de n sesiones: con paquete, 25 % menos redondeado hacia abajo a la decena de mil. */
  private priceFor(n: number): number {
    const before = this.perSession() * n;
    if (n === 1) {
      return before;
    }
    const step = this.packages.roundDownTo;
    return Math.floor((before * (1 - this.packages.discount)) / step) * step;
  }

  /** Líneas de precio del recibo, en el orden en que se imprimen. */
  protected readonly priceLines = computed<ReceiptLine[]>(() => {
    if (!this.chosenZones().length) {
      return [];
    }
    const lines: ReceiptLine[] = [
      { key: 'ps-' + this.perSession(), label: 'Precio por sesión', value: cop(this.perSession()) },
    ];
    if (this.isPackage()) {
      const n = this.sessions();
      lines.push(
        { key: 'pk-' + n, label: `Paquete ${n} sesiones`, value: '', kind: 'muted' },
        { key: 'an-' + this.before(), label: 'Antes', value: cop(this.before()), kind: 'strike' },
        {
          key: 'de-' + this.savings(),
          label: `Descuento ${this.packages.discount * 100}%`,
          value: '−' + cop(this.savings()),
          kind: 'discount',
        },
      );
    } else {
      lines.push({ key: 'se-1', label: 'Sesión individual', value: '× 1', kind: 'muted' });
    }
    lines.push({ key: 'to-' + this.total(), label: 'Total', value: cop(this.total()), kind: 'total' });
    return lines;
  });

  protected readonly message = computed(() => {
    const zones = this.chosenZones()
      .map((z) => z.name.toLowerCase())
      .join(', ');
    const plan = this.isPackage()
      ? `Plan: paquete de ${this.sessions()} sesiones por ${cop(this.total())} (antes ${cop(this.before())}).`
      : `Plan: sesión individual por ${cop(this.total())}.`;
    return [
      `Hola, Láser House. Quiero cotizar depilación láser en la sede ${this.booking.sede()}.`,
      `Zonas: ${zones}.`,
      `Precio por sesión: ${cop(this.perSession())}.`,
      plan,
      ...(this.gift() ? [`Regalo: ${this.gift()}.`] : []),
      'Escribo desde la web (calculadora).',
    ].join('\n');
  });

  /**
   * Impresión del recibo al llegar a la sección: "armed" lo deja dentro de la
   * impresora (oculto) y "printed" lo hace salir. Sin JavaScript o con
   * "reducir movimiento" el recibo se ve completo desde el inicio.
   */
  protected readonly armed = signal(false);
  protected readonly printed = signal(false);
  protected readonly done = signal(false);
  private readonly printer = viewChild.required<ElementRef<HTMLElement>>('printer');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        return;
      }
      this.armed.set(true);
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.printed.set(true);
            observer.disconnect();
            const timer = setTimeout(() => this.done.set(true), 2200);
            destroyRef.onDestroy(() => clearTimeout(timer));
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(this.printer().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    afterNextRender(() => {
      this.date.set(new Date().toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit', year: 'numeric' }));
    });
  }

  protected toggle(zone: string): void {
    this.error.set('');
    this.selected.update((list) => {
      if (list.includes(zone)) {
        return list.filter((z) => z !== zone);
      }
      // Full Body ya incluye todas las zonas: no se combina con las demás.
      if (zone === FULL_BODY) {
        return [FULL_BODY];
      }
      return [...list.filter((z) => z !== FULL_BODY), zone];
    });
  }

  protected chooseSessions(n: number): void {
    this.sessions.set(n);
  }

  protected chooseSede(city: string): void {
    this.error.set('');
    this.booking.sede.set(city);
  }

  protected send(): void {
    if (!this.chosenZones().length) {
      this.error.set('Elige al menos una zona.');
      return;
    }
    if (!this.booking.sede()) {
      this.error.set('Elige tu sede para enviar la cotización.');
      return;
    }
    window.open(whatsappLink(MAIN_WHATSAPP, this.message()), '_blank', 'noopener');
  }
}
