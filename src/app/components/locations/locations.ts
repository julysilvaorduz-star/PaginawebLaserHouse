import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import type { Map as MapLibreMap, Marker, StyleSpecification } from 'maplibre-gl';
import { BRAND_PATHS, BRAND_STAR_VIEWBOX } from '../../content/brand-paths';
import { LOCATIONS } from '../../content/site-content';
import { Booking } from '../../services/booking';
import { brandStyle, createPin, loadMapCss, MAP_STYLE_URL } from './brand-map';

/** Cómo se ve cada sede al llegar: un poco inclinado y girado, para que se note el 3D. */
const VIEWS = [
  { zoom: 16.2, pitch: 55, bearing: -20 },
  { zoom: 16.2, pitch: 55, bearing: 18 },
  { zoom: 16, pitch: 55, bearing: -12 },
  { zoom: 16.2, pitch: 55, bearing: 25 },
];

@Component({
  selector: 'app-locations',
  templateUrl: './locations.html',
  styleUrl: './locations.css',
})
export class Locations {
  protected readonly booking = inject(Booking);

  protected readonly locations = LOCATIONS.map((l) => {
    const q = encodeURIComponent(l.mapQuery);
    return {
      ...l,
      directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
      waze: `https://waze.com/ul?q=${q}&navigate=yes`,
    };
  });

  /** Sede que se muestra. */
  protected readonly selected = signal(0);
  protected readonly current = computed(() => this.locations[this.selected()]);

  /** Estado del mapa: cargando, listo o sin mapa (sin internet o sin WebGL). */
  protected readonly mapState = signal<'loading' | 'ready' | 'failed'>('loading');

  /**
   * Modo scroll: la sección se queda fija y la sede cambia sola al bajar.
   * Se apaga con movimiento reducido o en pantallas muy bajitas.
   */
  protected readonly scrollMode = signal(false);
  /** Avance del scroll dentro de la sección, de 0 a 1 (para la línea de progreso). */
  protected readonly progress = signal(0);

  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly sticky = viewChild.required<ElementRef<HTMLElement>>('sticky');
  private readonly canvas = viewChild.required<ElementRef<HTMLElement>>('canvas');

  private map: MapLibreMap | null = null;
  private markers: Marker[] = [];
  private reduceMotion = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Cada vez que cambia la sede, el mapa vuela hasta ella.
    effect(() => {
      const index = this.selected();
      this.flyTo(index);
    });

    afterNextRender(() => {
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.lazyLoadMap(destroyRef);

      if (this.reduceMotion) {
        return;
      }

      let frame = 0;
      const update = () => {
        frame = 0;
        const fits = window.innerHeight >= 640;
        if (fits !== this.scrollMode()) {
          this.scrollMode.set(fits);
        }
        if (!fits) {
          return;
        }
        const p = this.scrollProgress();
        this.progress.set(p);
        const index = Math.min(this.locations.length - 1, Math.floor(p * this.locations.length));
        if (index !== this.selected()) {
          this.selected.set(index);
        }
      };
      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      };

      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        cancelAnimationFrame(frame);
      });
    });

    destroyRef.onDestroy(() => this.map?.remove());
  }

  /** Al tocar una sede: en modo scroll baja hasta su tramo; si no, la muestra y ya. */
  protected select(index: number): void {
    if (!this.scrollMode()) {
      this.selected.set(index);
      return;
    }
    const { top, distance } = this.trackMetrics();
    const target = top + distance * ((index + 0.5) / this.locations.length);
    window.scrollTo({ top: target, behavior: 'smooth' });
  }

  private flyTo(index: number): void {
    const map = this.map;
    if (!map) {
      return;
    }
    this.markers.forEach((m, i) => m.getElement().classList.toggle('on', i === index));
    const target = { center: this.locations[index].coords, ...VIEWS[index] };
    if (this.reduceMotion) {
      map.jumpTo(target);
    } else {
      // Entre ciudades lejanas el mapa se aleja y vuelve a acercarse (efecto de vuelo)
      map.flyTo({ ...target, speed: 0.9, curve: 1.6, essential: true });
    }
  }

  /** Carga MapLibre solo cuando la sección está cerca de la pantalla. */
  private lazyLoadMap(destroyRef: DestroyRef): void {
    const start = () => void this.createMap();
    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { rootMargin: '800px 0px' },
    );
    observer.observe(this.section().nativeElement);
    destroyRef.onDestroy(() => observer.disconnect());
  }

  private async createMap(): Promise<void> {
    try {
      loadMapCss();
      const [mod, base] = await Promise.all([
        import('maplibre-gl'),
        fetch(MAP_STYLE_URL).then((r) => {
          if (!r.ok) throw new Error(`Estilo del mapa: ${r.status}`);
          return r.json();
        }),
      ]);

      // maplibre-gl se publica como CommonJS: la librería puede venir en "default"
      const maplibre = ((mod as unknown as { default?: typeof mod }).default ?? mod) as typeof mod;
      const first = this.locations[this.selected()];
      const touch = window.matchMedia('(pointer: coarse)').matches;
      const map = new maplibre.Map({
        container: this.canvas().nativeElement,
        style: brandStyle(base) as unknown as StyleSpecification,
        center: first.coords,
        ...VIEWS[this.selected()],
        attributionControl: { compact: true },
        // En celular el mapa no se arrastra, para no robarle el scroll a la página
        interactive: !touch,
        scrollZoom: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
      });

      this.markers = this.locations.map((place, i) =>
        new maplibre.Marker({
          element: createPin(place.city, BRAND_PATHS.star, BRAND_STAR_VIEWBOX),
          anchor: 'center',
        })
          .setLngLat(place.coords)
          .addTo(map),
      );
      this.markers[this.selected()].getElement().classList.add('on');

      map.once('load', () => this.mapState.set('ready'));
      map.on('error', (e: { error?: Error }) => console.warn('Mapa de sedes:', e.error?.message ?? e));
      this.map = map;
      this.flyTo(this.selected());
    } catch (error) {
      console.warn('No se pudo cargar el mapa de sedes.', error);
      this.mapState.set('failed');
    }
  }

  /** Posición (en la página) donde empieza el tramo fijo y cuánto se recorre en él. */
  private trackMetrics(): { top: number; distance: number } {
    const track = this.track().nativeElement;
    const sticky = this.sticky().nativeElement;
    const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
    return {
      top: track.getBoundingClientRect().top + window.scrollY - stickyTop,
      distance: Math.max(1, track.offsetHeight - sticky.offsetHeight),
    };
  }

  private scrollProgress(): number {
    const { top, distance } = this.trackMetrics();
    return Math.min(1, Math.max(0, (window.scrollY - top) / distance));
  }
}
