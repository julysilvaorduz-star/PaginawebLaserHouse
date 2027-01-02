import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ServicePageView } from './pages/service/service';
import { TestimonialsPage } from './pages/testimonials-page/testimonials-page';

export const routes: Routes = [
  { path: '', component: Home },
  // Una página por servicio; el contenido está en content/service-pages.ts
  { path: 'servicios/:slug', component: ServicePageView },
  // Todos los testimonios, en formato de historias
  { path: 'testimonios', component: TestimonialsPage },
  { path: '**', redirectTo: '' },
];
