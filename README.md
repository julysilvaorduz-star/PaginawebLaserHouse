# Láser House · Web

Web informativa de Láser House (fase 1 de la propuesta). Angular 22 con SSR.

## Arrancar en local

```bash
npm install
npm start
```

Abrir http://localhost:4200

## Build de producción

```bash
npm run build
npm run serve:ssr:laserhouse-web   # sirve la versión SSR en http://localhost:4000
```

La única ruta (`/`) se prerenderiza, así que `dist/laserhouse-web/browser` también funciona como sitio estático.

## Dónde se edita el contenido

Todo el texto, los servicios, las sedes, las preguntas frecuentes y el WhatsApp están en:

`src/app/content/site-content.ts`

Los valores marcados con **POR CONFIRMAR** son de ejemplo y deben reemplazarse con la información real de Láser House:

- `MAIN_WHATSAPP`: número principal (formato `57XXXXXXXXXX`).
- `LOCATIONS`: dirección, horario, WhatsApp y enlace de Google Maps (`mapsUrl`) de cada sede.
- `SERVICE_GROUPS`: servicios agrupados por categoría (revisar las descripciones con Láser House).
- `SITE.instagram` y `SITE.facebook`.
- `TESTIMONIALS`: la sección solo aparece cuando hay testimonios. Usar solo testimonios reales y autorizados.

## Colores y tipografía

Paleta provisional en `src/styles.css` (variables `--ink`, `--beam`, etc.). Cambiarla por los colores del manual de marca.

Fuentes: Bodoni Moda para títulos y Schibsted Grotesk para textos, menú y botones (variables `--font-display` y `--font` en `src/styles.css`). Ambas se instalan con `@fontsource` y se cargan desde `angular.json`, sin depender de Google Fonts.

## Estructura

```
src/app/
  content/site-content.ts   Contenido editable
  pages/home/               Página de inicio (SEO: título y descripción)
  components/
    site-header/            Encabezado y menú móvil
    hero/                   Portada con el haz láser
    services/               Servicios por categoría
    process/                Cómo funciona el tratamiento
    locations/              Sedes
    testimonials/           Testimonios (oculto si no hay)
    faq/                    Preguntas frecuentes
    contact/                Llamado a agendar
    site-footer/            Pie de página
```

## Próximos pasos (según la propuesta)

- Fase 2: asistencia del personal con QR dinámico (requiere backend).
- Fase 3 en adelante: agendamiento, cuentas de cliente y pagos. Los botones "Agendar" hoy abren WhatsApp y luego se conectarán al backend.
