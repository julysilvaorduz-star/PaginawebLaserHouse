import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { Booking } from '../../services/booking';
import { LOCATIONS, MAIN_WHATSAPP, SERVICE_GROUPS, whatsappLink } from '../../content/site-content';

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
