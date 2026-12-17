/**
 * Mapa propio de Láser House: calles reales de OpenStreetMap (servidas gratis por
 * OpenFreeMap, sin clave) pintadas con la paleta de la marca y con edificios en 3D.
 */

/** Estilo base de OpenFreeMap (formato MapLibre). */
export const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

/**
 * Colores del mapa, tomados de la paleta. Con más contraste que antes: el fondo
 * es arena, las calles casi blancas con borde café y las avenidas en nude, para
 * que el mapa no se vea pálido.
 */
const C = {
  land: '#e8ddcc',
  residential: '#e8ddcc',
  park: '#c9b69e',
  water: '#c9b69e',
  building: '#c9b69e',
  roadMinor: '#f7f3ec',
  roadMajor: '#f7f3ec',
  roadCasing: '#c9b69e',
  motorway: '#c9b69e',
  motorwayCasing: '#795c46',
  rail: '#795c46',
  boundary: '#795c46',
  text: '#49372b',
  textStrong: '#49372b',
  halo: '#f7f3ec',
};

type Layer = {
  id: string;
  type: string;
  source?: string;
  'source-layer'?: string;
  paint?: Record<string, unknown>;
  layout?: Record<string, unknown>;
};
type Style = { layers: Layer[]; [key: string]: unknown };

/** Toma el estilo base y lo recolorea con la paleta. */
export function brandStyle(base: Style): Style {
  const layers: Layer[] = [];

  for (const layer of base.layers) {
    const id = layer.id.toLowerCase();
    const paint = { ...(layer.paint ?? {}) };
    const layout = { ...(layer.layout ?? {}) };

    if (layer.type === 'background') {
      paint['background-color'] = C.land;
    } else if (layer.type === 'fill') {
      if (id.includes('water')) paint['fill-color'] = C.water;
      else if (id.includes('building')) continue; // se reemplaza por edificios 3D
      else if (/park|wood|grass|landcover/.test(id)) paint['fill-color'] = C.park;
      else if (id.includes('residential') || id.includes('landuse')) paint['fill-color'] = C.residential;
      else paint['fill-color'] = C.land;
      delete paint['fill-pattern'];
    } else if (layer.type === 'line') {
      if (/water/.test(id)) paint['line-color'] = C.water;
      else if (/boundary|admin/.test(id)) paint['line-color'] = C.boundary;
      else if (/rail|transit/.test(id)) paint['line-color'] = C.rail;
      else if (/motorway|trunk/.test(id)) paint['line-color'] = id.includes('casing') ? C.motorwayCasing : C.motorway;
      else if (id.includes('casing')) paint['line-color'] = C.roadCasing;
      else if (/major|primary|secondary|tertiary/.test(id)) paint['line-color'] = C.roadMajor;
      else paint['line-color'] = C.roadMinor;
    } else if (layer.type === 'symbol') {
      // Sin nombres de calles ni íconos: usan otra tipografía (Noto Sans) y la
      // página solo maneja dos. Las sedes se identifican con su pin y su etiqueta.
      continue;
    } else if (layer.type === 'fill-extrusion') {
      continue;
    }

    layers.push({ ...layer, paint, layout });
  }

  // Edificios en 3D con el color arena, debajo de los nombres de calles
  const firstSymbol = layers.findIndex((l) => l.type === 'symbol');
  const buildings: Layer = {
    id: 'lh-buildings-3d',
    type: 'fill-extrusion',
    source: 'openmaptiles',
    'source-layer': 'building',
    paint: {
      'fill-extrusion-color': C.building,
      'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 8],
      'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
      'fill-extrusion-opacity': 0.95,
    },
  };
  layers.splice(firstSymbol < 0 ? layers.length : firstSymbol, 0, buildings);

  return { ...base, layers };
}

/** Pin de la sede: la estrella del logo sobre un halo crema. */
export function createPin(city: string, starPath: string, starViewBox: string): HTMLElement {
  const el = document.createElement('div');
  el.className = 'lh-pin';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    `<span class="lh-pin-halo"></span>` +
    `<svg viewBox="${starViewBox}"><path d="${starPath}"/></svg>` +
    `<span class="lh-pin-label">Láser House ${city}</span>`;
  return el;
}

/** Hoja de estilos de MapLibre: se agrega solo cuando se abre el mapa. */
export function loadMapCss(): void {
  if (document.querySelector('link[data-maplibre]')) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'vendor/maplibre-gl.css';
  link.dataset['maplibre'] = '';
  document.head.appendChild(link);
}
