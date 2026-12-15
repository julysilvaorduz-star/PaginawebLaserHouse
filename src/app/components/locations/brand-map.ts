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
  land: '#ead8c0',
  residential: '#e3cdb2',
  park: '#d6c6a0',
  water: '#b39b84',
  building: '#d2b598',
  roadMinor: '#fffaf2',
  roadMajor: '#fffaf2',
  roadCasing: '#c4a487',
  motorway: '#d0ae92',
  motorwayCasing: '#a8836c',
  rail: '#a8836c',
  boundary: '#77574a',
  text: '#4a3a34',
  textStrong: '#4a3a34',
  halo: '#f9f2e4',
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
      // Sin íconos de lugares: el mapa queda limpio y solo resaltan las sedes
      if (/poi|aeroway|airport/.test(id)) continue;
      delete layout['icon-image'];
      paint['text-color'] = /city|capital|town/.test(id) ? C.textStrong : C.text;
      paint['text-halo-color'] = C.halo;
      paint['text-halo-width'] = 1.8;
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
