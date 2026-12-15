import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../content/site-content';

/** Solo se muestra si hay testimonios reales cargados en site-content.ts */
@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  protected readonly testimonials = TESTIMONIALS;
}
