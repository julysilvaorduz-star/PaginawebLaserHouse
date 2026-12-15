import { Component } from '@angular/core';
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
export class App {}
