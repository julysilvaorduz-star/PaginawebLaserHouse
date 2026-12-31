import { Component, DOCUMENT, computed, effect, inject, input } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DEPILATION_ZONES, MAIN_WHATSAPP, SERVICE_GROUPS, whatsappLink } from '../../content/site-content';
import { ZoneFigure } from '../../components/zone-figure/zone-figure';
import { servicePage, servicePageByName } from '../../content/service-pages';

/**
 * Página de un servicio (laserhouse.house/servicios/<slug>).
 * Diseño A: foto y título arriba, datos rápidos en bloques, qué es, cómo
 * funciona, cuidados, preguntas y una barra para agendar.
 * El contenido sale de content/service-pages.ts.
 */
@Component({
  selector: 'app-service-page',
  imports: [ZoneFigure],
  templateUrl: './service.html',
  styleUrl: './service.css',
})
export class ServicePageView {
  /** Viene de la ruta servicios/:slug */
  readonly slug = input.required<string>();

  protected readonly page = computed(() => servicePage(this.slug()));

  /** El título partido alrededor de la palabra en cursiva */
  protected readonly titleParts = computed(() => {
    const p = this.page();
    if (!p) return { before: '', after: '' };
    const i = p.name.indexOf(p.accent);
    return { before: p.name.slice(0, i).trim(), after: p.name.slice(i + p.accent.length).trim() };
  });

  protected readonly whatsapp = computed(() => {
    const p = this.page();
    return whatsappLink(MAIN_WHATSAPP, p?.whatsappMessage);
  });

  /** Zonas con su precio por sesión (el precio sale de la calculadora) */
  protected readonly zones = computed(() =>
    (this.page()?.zones ?? []).map((z) => ({
      ...z,
      price: DEPILATION_ZONES.find((d) => d.name === z.name)?.price,
    })),
  );

  protected cop(value: number | undefined): string {
    return value === undefined ? '' : '$' + value.toLocaleString('es-CO');
  }

  /** Los otros tratamientos de la misma categoría */
  protected readonly related = computed(() => {
    const p = this.page();
    const group = SERVICE_GROUPS.find((g) => g.title === p?.group);
    return (group?.services ?? [])
      .filter((s) => s.name !== p?.name)
      .map((s) => ({ name: s.name, href: servicePageByName(s.name) ? '/servicios/' + servicePageByName(s.name)!.slug : null }));
  });

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    const doc = inject(DOCUMENT);

    effect(() => {
      const p = this.page();
      if (!p) return;
      const url = `https://laserhouse.house/servicios/${p.slug}`;
      title.setTitle(`${p.name} | Láser House`);
      meta.updateTag({ name: 'description', content: p.summary });
      meta.updateTag({ property: 'og:title', content: `${p.name} | Láser House` });
      meta.updateTag({ property: 'og:description', content: p.summary });
      meta.updateTag({ property: 'og:url', content: url });
      doc.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    });
  }
}
