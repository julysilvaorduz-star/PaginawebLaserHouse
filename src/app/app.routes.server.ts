import { RenderMode, ServerRoute } from '@angular/ssr';
import { SERVICE_PAGES } from './content/service-pages';

export const serverRoutes: ServerRoute[] = [
  {
    // Se genera un HTML por cada servicio (Vercel sirve archivos estáticos)
    path: 'servicios/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => SERVICE_PAGES.map((p) => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
