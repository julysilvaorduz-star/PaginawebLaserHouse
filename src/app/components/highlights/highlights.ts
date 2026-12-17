import { Component } from '@angular/core';
import { BRAND_PATHS, BRAND_STAR_VIEWBOX } from '../../content/brand-paths';
import { HIGHLIGHTS, MAIN_WHATSAPP, whatsappLink } from '../../content/site-content';

/**
 * Dos franjas debajo de la portada: foto · bloque oscuro con título · tres puntos.
 * La segunda es el espejo de la primera (puntos a la izquierda, foto a la derecha).
 */
@Component({
  selector: 'app-highlights',
  templateUrl: './highlights.html',
  styleUrl: './highlights.css',
})
export class Highlights {
  protected readonly starPath = BRAND_PATHS.star;
  protected readonly starViewBox = BRAND_STAR_VIEWBOX;

  protected readonly items = HIGHLIGHTS.map((h) => ({
    ...h,
    link: h.href ?? whatsappLink(MAIN_WHATSAPP, h.whatsappMessage),
    external: !h.href,
  }));
}
