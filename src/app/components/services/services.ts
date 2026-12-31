import { Component, inject } from '@angular/core';
import { Booking } from '../../services/booking';
import { MAIN_WHATSAPP, SERVICE_GROUPS, whatsappLink } from '../../content/site-content';
import { servicePageByName } from '../../content/service-pages';

/**
 * Nombre dentro de una frase: "Depilación láser" → "depilación láser", pero los
 * nombres propios se quedan igual ("Hollywood Peel", "HIFU", "Botox").
 */
function inSentence(name: string): string {
  const [first, second] = name.split(' ');
  const common = !!second && second[0] === second[0].toLowerCase() && first.slice(1) === first.slice(1).toLowerCase();
  return common ? name[0].toLowerCase() + name.slice(1) : name;
}

/**
 * Servicios en tarjetas: una por categoría, con su foto, sus tratamientos y
 * un solo botón. Al llegar a la sección las tarjetas vienen juntas en el
 * centro, giradas como cartas en la mano, y se abren en abanico hasta quedar
 * en fila. Es CSS ligado al scroll, sin JavaScript que pueda trabarse.
 */
@Component({
  selector: 'app-services',
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  protected readonly groups = SERVICE_GROUPS.map((group, index) => {
    // Distancia de cada tarjeta a la del centro: de ahí sale cuánto se corre
    // y se gira en el abanico antes de abrirse
    const offset = index - (SERVICE_GROUPS.length - 1) / 2;
    return {
      ...group,
      number: String(index + 1).padStart(2, '0'),
      offset,
      distance: Math.abs(offset),
    };
  });

  /** Página propia del tratamiento, si ya existe */
  protected readonly pageFor = servicePageByName;

  private readonly booking = inject(Booking);

  /**
   * Enlace de WhatsApp de cada categoría: el mensaje lleva el nombre de la
   * categoría y, si la persona ya eligió sede en la página, también la sede.
   */
  protected whatsapp(category: string): string {
    const sede = this.booking.sede();
    const enSede = sede ? ` en la sede ${sede}` : '';
    const message = `Hola, Láser House. Quiero más información sobre ${inSentence(category)}${enSede}. Escribo desde la web (servicios).`;
    return whatsappLink(MAIN_WHATSAPP, message);
  }
}
