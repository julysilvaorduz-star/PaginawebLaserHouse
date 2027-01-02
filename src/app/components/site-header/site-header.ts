import { Component, signal } from '@angular/core';
import { PROMO } from '../../content/site-content';

/**
 * Encabezado con el monograma L·H: siempre café oscuro con texto crema,
 * fijo arriba y por encima de la portada.
 */
@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly promo = PROMO;
  protected readonly menuOpen = signal(false);

  protected readonly links = [
    { label: 'Servicios', href: '/#servicios' },
    { label: 'Sedes', href: '/#sedes' },
    { label: 'Testimonios', href: '/#testimonios' },
    { label: 'Preguntas', href: '/#preguntas' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
