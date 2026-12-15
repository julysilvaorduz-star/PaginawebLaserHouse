import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { BRAND_HORIZONTAL, BRAND_PATHS, BRAND_STAR_VIEWBOX } from '../../content/brand-paths';

/**
 * Encabezado. Transparente sobre la portada, donde solo muestra la estrella del
 * logo. Al bajar muestra el logo horizontal y cambia según lo que tenga detrás:
 * - sobre secciones claras: fondo chocolate con texto crema;
 * - sobre secciones oscuras (tratamiento y pie de página): fondo crema con texto chocolate.
 */
/** Secciones con fondo oscuro: ahí el encabezado se vuelve crema. */
const DARK_SECTIONS = '.process, .footer';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  protected readonly paths = BRAND_PATHS;
  protected readonly horizontal = BRAND_HORIZONTAL;
  protected readonly starViewBox = BRAND_STAR_VIEWBOX;
  protected readonly menuOpen = signal(false);

  /** true cuando ya se bajó de la portada. */
  protected readonly scrolled = signal(false);
  /** true cuando detrás del encabezado hay una sección oscura. */
  protected readonly overDark = signal(false);

  protected readonly links = [
    { label: 'Tatuajes', href: '#tatuajes' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Tratamiento', href: '#tratamiento' },
    { label: 'Sedes', href: '#sedes' },
    { label: 'Preguntas', href: '#preguntas' },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const onScroll = () => {
        // La portada tiene esquinas redondeadas abajo y la sección siguiente sube
        // por encima: el texto cambia cuando esa sección llega al encabezado.
        const hero = document.querySelector('app-hero') as HTMLElement | null;
        const heroHeight = hero?.offsetHeight ?? window.innerHeight;
        this.scrolled.set(window.scrollY > heroHeight - 120);

        // ¿Hay una sección oscura justo debajo del borde del encabezado?
        const edge = (document.querySelector('.header') as HTMLElement | null)?.offsetHeight ?? 64;
        const dark = Array.from(document.querySelectorAll<HTMLElement>(DARK_SECTIONS)).some((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= edge && r.bottom > edge;
        });
        this.overDark.set(dark);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      onScroll();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      });
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
