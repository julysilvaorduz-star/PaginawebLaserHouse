import { Component } from '@angular/core';

/**
 * Animación de entrada con el logo de Láser House en blanco: la estrella
 * aparece girando, sube "LASER HOUSE", se abre "CENTRO ESTÉTICO" y el telón
 * sube llevándose el logo.
 *
 * La animación es solo CSS. El script del <head> (index.html) decide si se
 * muestra: una vez por visita y nunca con "reducir movimiento".
 */
@Component({
  selector: 'app-intro',
  templateUrl: './intro.html',
  styleUrl: './intro.css',
})
export class Intro {}
