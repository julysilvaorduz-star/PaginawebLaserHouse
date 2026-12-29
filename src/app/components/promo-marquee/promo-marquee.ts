import { Component } from '@angular/core';
import { PROMOS } from '../../content/site-content';

/**
 * Franja café claro con las promociones, que corre de derecha a izquierda sin
 * parar. El texto va dos veces seguidas para que el movimiento no tenga
 * cortes; la segunda copia se oculta a los lectores de pantalla.
 */
@Component({
  selector: 'app-promo-marquee',
  templateUrl: './promo-marquee.html',
  styleUrl: './promo-marquee.css',
})
export class PromoMarquee {
  protected readonly promos = PROMOS;
  protected readonly copies = [0, 1];
}
