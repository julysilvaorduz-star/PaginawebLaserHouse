import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { Booking } from '../../services/booking';
import { LOCATIONS, MAIN_WHATSAPP, SERVICE_GROUPS, whatsappLink } from '../../content/site-content';
import { checkDay, formatHours, scheduleSummary } from '../../content/schedule';

/**
 * "Agenda tu valoración": a la derecha la persona elige; a la izquierda, en un
 * celular, se ve el mensaje de WhatsApp armándose en vivo. Al enviar se abre
 * WhatsApp con ese mensaje (no se guarda nada en un servidor).
 */
@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly booking = inject(Booking);
  protected readonly groups = SERVICE_GROUPS;
  protected readonly cities = LOCATIONS.map((l) => l.city);
  protected readonly times = ['Mañana', 'Tarde'];
  protected readonly whatsapp = whatsappLink(MAIN_WHATSAPP);

  // Lo que la persona va eligiendo
  protected readonly name = signal('');
  protected readonly service = signal('');
  protected readonly day = signal('');
  protected readonly time = signal('');

  /** Fecha mínima del calendario (hoy). Se calcula en el navegador, no al compilar. */
  protected readonly today = signal('');
  /** Días y horarios de la sede elegida (y del servicio, si cambia el horario). */
  protected readonly summary = computed(() => scheduleSummary(this.booking.sede(), this.service()));

  /** Cómo queda el día elegido en esa sede: si abre y en qué horario. */
  private readonly check = computed(() =>
    this.day() ? checkDay(this.booking.sede(), this.day(), this.service()) : null,
  );

  /** Aviso si ese día no se atiende. */
  protected readonly dayError = computed(() => {
    const check = this.check();
    return check && !check.open ? `${check.reason} Elige otro día.` : '';
  });

  /** "Ese día atendemos de 8:00 a. m. a 12:00 m." (el horario ya termina en punto) si el día es válido y se conoce el horario. */
  protected readonly dayHours = computed(() => {
    const hours = this.check()?.hours;
    return hours ? `Ese día atendemos de ${formatHours(hours)}` : '';
  });

  /**
   * Si una franja no se puede ese día: "Tarde" cuando cierran a mediodía y
   * "Mañana" cuando abren después del mediodía (como tatuajes en Bogotá los viernes).
   */
  protected unavailable(option: string): boolean {
    const hours = this.check()?.hours;
    if (!hours) return false;
    return option === 'Tarde' ? hours[1] <= 12 : hours[0] >= 12;
  }

  /** Aviso si la franja elegida no cabe en el horario de ese día. */
  protected readonly timeError = computed(() => {
    const hours = this.check()?.hours;
    if (!hours || !this.time() || !this.unavailable(this.time())) return '';
    return this.time() === 'Tarde' ? 'Ese día solo atendemos en la mañana.' : 'Ese día solo atendemos en la tarde.';
  });

  /** true después de enviar: muestra el aviso de que se abrió WhatsApp. */
  protected readonly sent = signal(false);

  /** Mensaje que se ve en el celular y que se envía por WhatsApp. */
  protected readonly message = computed(() => {
    const lines = [
      'Hola, quiero agendar una valoración.',
      `Nombre: ${this.name().trim() || '…'}`,
      `Servicio: ${this.service() || '…'}`,
      `Sede: ${this.booking.sede() ?? '…'}`,
    ];
    if (this.day()) {
      lines.push(`Día preferido: ${this.formatDay(this.day())}`);
    }
    if (this.time()) {
      lines.push(`Franja: ${this.time().toLowerCase()}`);
    }
    return lines.join('\n');
  });

  constructor() {
    afterNextRender(() => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      this.today.set(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
    });
  }

  protected value(event: Event): string {
    return (event.target as HTMLInputElement | HTMLSelectElement).value;
  }

  protected send(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    if (this.dayError() || this.timeError()) {
      (form.elements.namedItem('dia') as HTMLInputElement | null)?.focus();
      return;
    }
    if (!form.reportValidity()) {
      return;
    }
    window.open(whatsappLink(MAIN_WHATSAPP, this.message()), '_blank', 'noopener');
    this.sent.set(true);
  }

  /** "2026-12-18" → "viernes, 18 de diciembre". */
  private formatDay(iso: string): string {
    const date = new Date(`${iso}T12:00:00`);
    return date.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
  }
}
