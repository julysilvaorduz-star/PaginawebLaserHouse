import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { Booking } from '../../services/booking';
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
  protected readonly packages = DEPILATION_PACKAGES;
  protected readonly cities = LOCATIONS.map((l) => l.city);
  protected readonly cop = cop;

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

  /** Siguiente regalo y cuánto falta para alcanzarlo. */
  protected readonly nextGift = computed(() => {
    const total = this.total();
    const next = [...this.packages.gifts].reverse().find((g) => g.from > total);
    return next && this.chosenZones().length ? { gift: next.gift, missing: next.from - total } : null;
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

  constructor() {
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
