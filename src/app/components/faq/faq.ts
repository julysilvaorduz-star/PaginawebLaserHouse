import { Component } from '@angular/core';
import { FAQS } from '../../content/site-content';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  protected readonly faqs = FAQS;
}
