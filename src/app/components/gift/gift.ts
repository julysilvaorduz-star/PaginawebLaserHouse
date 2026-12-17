import { Component } from '@angular/core';
import { GIFT, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';

/** Bonos de regalo: por ahora se piden por WhatsApp (Crea tu bono llega en la Etapa 3). */
@Component({
  selector: 'app-gift',
  templateUrl: './gift.html',
  styleUrl: './gift.css',
})
export class Gift {
  protected readonly gift = GIFT;
  protected readonly link = whatsappLink(MAIN_WHATSAPP, GIFT.whatsappMessage);
}
