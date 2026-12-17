import { Component, computed, inject, signal } from '@angular/core';
import { Booking } from '../../services/booking';
import { DEPILATION_ZONES, LOCATIONS, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';

/**
 * "Calcula tu paquete" (depilación láser). Por ahora la persona marca zonas y
 * sede y envía la cotización por WhatsApp. ⚠ Los precios, paquetes y el ahorro
 * se agregan en la Etapa 3, cuando Láser House confirme la lista de precios.
 */
@Component({
  selector: 'app-quote',
  templateUrl: './quote.html',
  styleUrl: './quote.css',
})
export class Quote {
  protected readonly booking = inject(Booking);
  protected readonly zones = DEPILATION_ZONES;
  protected readonly cities = LOCATIONS.map((l) => l.city);

  protected readonly selected = signal<string[]>([]);

  protected readonly ready = computed(() => this.selected().length > 0 && !!this.booking.sede());

  protected readonly message = computed(() => {
    const zones = this.selected().join(', ').toLowerCase();
    return (
      `Hola, Láser House. Quiero cotizar depilación láser en la sede ${this.booking.sede()}. ` +
      `Zonas: ${zones}. Escribo desde la web (calculadora).`
    );
  });

  protected toggle(zone: string): void {
    this.selected.update((list) =>
      list.includes(zone) ? list.filter((z) => z !== zone) : this.zones.filter((z) => z === zone || list.includes(z)),
    );
  }

  protected send(): void {
    if (!this.ready()) {
      return;
    }
    window.open(whatsappLink(MAIN_WHATSAPP, this.message()), '_blank', 'noopener');
  }
}
