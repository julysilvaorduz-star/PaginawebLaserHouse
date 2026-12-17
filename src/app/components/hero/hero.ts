import { Component } from '@angular/core';
import { HERO, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly whatsapp = whatsappLink(MAIN_WHATSAPP, HERO.whatsappMessage);
}
