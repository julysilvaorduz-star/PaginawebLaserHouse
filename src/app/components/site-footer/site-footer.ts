import { Component } from '@angular/core';
import { LOCATIONS, SITE } from '../../content/site-content';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  protected readonly site = SITE;
  protected readonly cities = LOCATIONS.map((l) => l.city).join(', ');
  protected readonly year = new Date().getFullYear();
}
