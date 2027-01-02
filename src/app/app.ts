import { Component, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SiteHeader } from './components/site-header/site-header';
import { SiteFooter } from './components/site-footer/site-footer';
import { Intro } from './components/intro/intro';
import { WhatsappFloat } from './components/whatsapp-float/whatsapp-float';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Intro, SiteHeader, SiteFooter, WhatsappFloat],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Al ir a una sección desde el menú (/#sedes, /#testimonios…), que quede
    // debajo del menú fijo y no tapada por él
    inject(ViewportScroller).setOffset(() => {
      if (typeof document === 'undefined') return [0, 0];
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h'));
      return [0, Number.isFinite(header) ? header * (header < 10 ? 16 : 1) : 64];
    });
  }
}
