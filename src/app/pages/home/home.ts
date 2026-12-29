import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../../content/site-content';
import { Hero } from '../../components/hero/hero';
import { Services } from '../../components/services/services';
import { Process } from '../../components/process/process';
import { Locations } from '../../components/locations/locations';
import { Testimonials } from '../../components/testimonials/testimonials';
import { Faq } from '../../components/faq/faq';
import { Contact } from '../../components/contact/contact';
import { Quote } from '../../components/quote/quote';
import { Gift } from '../../components/gift/gift';
import { PromoMarquee } from '../../components/promo-marquee/promo-marquee';

@Component({
  selector: 'app-home',
  imports: [Hero, Services, PromoMarquee, Process, Locations, Testimonials, Faq, Contact, Quote, Gift],
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);

    title.setTitle(SITE.seoTitle);
    meta.updateTag({ name: 'description', content: SITE.seoDescription });
    meta.updateTag({ property: 'og:title', content: SITE.seoTitle });
    meta.updateTag({ property: 'og:description', content: SITE.seoDescription });
    meta.updateTag({ property: 'og:type', content: 'website' });
    meta.updateTag({ property: 'og:locale', content: 'es_CO' });
    meta.updateTag({ property: 'og:url', content: 'https://laserhouse.house/' });
  }
}
