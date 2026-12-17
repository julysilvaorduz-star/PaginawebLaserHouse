import { Component, computed, signal } from '@angular/core';
import { GIFT, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';

/** $130.000 (pesos colombianos). */
function cop(value: number): string {
  return '$' + Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Bonos de regalo: por cada $100.000 se regalan $30.000 más.
 * La persona elige el monto y la tarjeta muestra lo que recibe.
 */
@Component({
  selector: 'app-gift',
  templateUrl: './gift.html',
  styleUrl: './gift.css',
})
export class Gift {
  protected readonly gift = GIFT;
  protected readonly cop = cop;

  protected readonly amount = signal(GIFT.amounts[0]);
  protected readonly extra = computed(() => Math.floor(this.amount() / GIFT.bonusPer) * GIFT.bonus);
  protected readonly value = computed(() => this.amount() + this.extra());

  protected readonly link = computed(() =>
    whatsappLink(
      MAIN_WHATSAPP,
      `Hola, Láser House. Quiero comprar un bono de regalo de ${cop(this.amount())} ` +
        `(con el regalo de ${cop(this.extra())} queda en ${cop(this.value())}). Escribo desde la web (bonos).`,
    ),
  );
}
