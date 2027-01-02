/**
 * Contenido de la web de Láser House.
 *
 * Todo el texto, los servicios, las sedes y los datos de contacto viven aquí
 * para poder editarlos sin tocar los componentes.
 *
 * IMPORTANTE: los valores marcados con "POR CONFIRMAR" son de ejemplo.
 * Reemplazarlos con la información real que entregue Láser House.
 */

export interface Service {
  name: string;
  /** Equipo o tecnología con la que se hace (opcional). */
  technology?: string;
  description: string;
  /** Texto del botón de WhatsApp (por defecto "Más información"). */
  cta?: string;
  /** Mensaje propio para WhatsApp; {sede} se reemplaza por " en la sede X" si ya eligió sede. */
  whatsappMessage?: string;
}

export interface ServiceGroup {
  title: string;
  /** Foto de la categoría (sin extensión: se usa .webp y .jpg). Vacío = foto pendiente. */
  image?: string;
  services: Service[];
}

export interface Step {
  title: string;
  description: string;
}

export interface Location {
  city: string;
  /** Lugar que se muestra en la página (barrio, centro comercial o edificio). */
  address: string;
  whatsapp: string; // Número en formato internacional sin "+" ni espacios, ej: 573001234567
  /** Lo que se busca en Google Maps y Waze para ubicar la sede. */
  mapQuery: string;
  /** Ubicación del pin en el mapa de la página: [longitud, latitud]. */
  coords: [number, number];
}

/** Un video o foto extra de un cliente, para la página de testimonios */
export interface TestimonialStory {
  src: string;
  poster: string;
  /** Las fotos se muestran unos segundos; por defecto es video */
  photo?: boolean;
}

/** Testimonio de un cliente (videos en public/media/testimonios). */
export interface Testimonial {
  firstName: string;
  lastName: string;
  city: string;
  /** Sede donde la atendimos, como aparece en la etiqueta de la tarjeta */
  place: string;
  /** Video principal con sonido, el que se abre con «ver» */
  video: string;
  /** Imagen que se ve mientras carga el video (y en el círculo de la página de testimonios) */
  poster: string;
  /** Pedazo corto sin sonido para la tarjeta de la portada. Sin él, el cliente solo sale en /testimonios */
  preview?: string;
  /** El reel original en Instagram */
  instagram?: string;
  /** Más videos o fotos del mismo cliente (se ven seguidos en /testimonios) */
  more?: TestimonialStory[];
}

export interface Faq {
  question: string;
  answer: string;
}

/** WhatsApp principal: +57 314 384 1006 (formato para wa.me: sin "+" ni espacios). */
export const MAIN_WHATSAPP = '573143841006';

/** Mensaje que se precarga al abrir WhatsApp. */
export const DEFAULT_WHATSAPP_MESSAGE = 'Hola, quiero agendar una valoración.';

export function whatsappLink(number: string, message = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const SITE = {
  name: 'Láser House',
  seoTitle: 'Láser House | Depilación láser y tratamientos estéticos en Bogotá, Cajicá, Pereira y Tunja',
  seoDescription:
    'Depilación láser, eliminación de tatuajes y cicatrices, tratamientos faciales, manchas y rejuvenecimiento con HIFU, Morpheus8 y más. Sedes en Bogotá, Cajicá, Pereira y Tunja.',
  tagline: 'Depilación láser y tratamientos estéticos',
  instagram: 'https://www.instagram.com/laser_house.co/',
  facebook: 'https://www.facebook.com/profile.php?id=61586608382801',
};

/**
 * Portada. ⚠ Título y subtítulo pendientes de aprobación por escrito de Laura
 * (tarea 1.3 del plan de mejoramiento).
 */
export const HERO = {
  title: 'Tu piel, sin vello, manchas ni tatuajes',
  subtitle:
    'Depilación láser, eliminación de tatuajes, cuidado facial y rejuvenecimiento con tecnología de diodo, picosegundos y CO2. Te valoramos, armamos tu plan y te acompañamos en cada sesión en Bogotá, Cajicá, Pereira y Tunja.',
  primaryCta: 'Cotizar por WhatsApp',
  whatsappMessage: 'Hola, Láser House. Quiero cotizar un tratamiento. Escribo desde la web (portada).',
  secondaryCta: 'Calcular mi paquete',
};

/**
 * Cápsula que va en la unión de la portada con Servicios y pasa sola de un
 * mensaje a otro. `label` es la etiqueta de arriba (Promo del mes, Tratamiento
 * estrella…). Si `href` empieza por http abre en otra pestaña; si no tiene
 * `href`, el botón abre WhatsApp con `message`.
 */
export interface Spotlight {
  label: string;
  title: string;
  image: string;
  cta: string;
  href?: string;
  message?: string;
}

export const SPOTLIGHTS: Spotlight[] = [
  {
    label: 'Promo del mes',
    title: '50% en depilación láser',
    image: 'media/spot-depilacion.jpg',
    cta: 'Lo quiero',
    message: 'Hola, Láser House. Me interesa la promoción de depilación láser con 50% de descuento. Escribo desde la web.',
  },
  {
    label: 'Tratamiento estrella',
    title: 'Hollywood Peel: piel luminosa',
    image: 'media/spot-peel.jpg',
    cta: 'Ver',
    href: '/servicios/nd-yag-y-hollywood-peel',
  },
  {
    label: 'Antes de tu depilación',
    title: 'Rasura la zona el día anterior',
    image: 'media/spot-depilacion.jpg',
    cta: 'Más consejos',
    href: '/servicios/depilacion-laser',
  },
  {
    label: 'Tratamiento estrella',
    title: 'Borra tu tatuaje desde $69.000',
    image: 'media/spot-tatuajes.jpg',
    cta: 'Ver',
    href: '/servicios/eliminacion-de-tatuajes',
  },
  {
    label: 'Después de tu sesión',
    title: 'Usa protector solar a diario',
    image: 'media/spot-facial.jpg',
    cta: 'Cuidados',
    href: '/servicios/depilacion-laser',
  },
  {
    label: 'De regalo',
    title: 'Carbon Peel en compras desde $1.500.000',
    image: 'media/spot-regalo.jpg',
    cta: 'Lo quiero',
    message: 'Hola, Láser House. Me interesa el Carbon Peel de obsequio en compras mayores de $1.500.000. Escribo desde la web.',
  },
];

/**
 * Barra de promoción arriba del encabezado. Para mostrarla, escribe el texto de
 * la promoción vigente; para ocultarla, déjalo vacío (''). El enlace es opcional.
 * No publicar promociones que Láser House no haya confirmado.
 */
export const PROMO = {
  text: '',
  linkLabel: '',
  linkHref: '',
};

/**
 * Calculadora de depilación láser: precio por sesión de cada zona (COP),
 * igual en todas las sedes. "Full Body" incluye todas las zonas.
 */
export interface DepilationZone {
  name: string;
  price: number;
}

export const DEPILATION_ZONES: DepilationZone[] = [
  { name: 'Axilas', price: 45_000 },
  { name: 'Rostro', price: 45_000 },
  { name: 'Brazos', price: 45_000 },
  { name: 'Bikini', price: 60_000 },
  { name: 'Glúteos', price: 45_000 },
  { name: 'Media pierna', price: 60_000 },
  { name: 'Pierna completa', price: 80_000 },
  { name: 'Full Body', price: 220_000 },
];

/**
 * Paquetes: 25 % de descuento sobre (precio por sesión × sesiones), redondeado
 * hacia abajo a la decena de mil (ej. $472.500 → $470.000).
 * El paquete se paga completo el día de la primera sesión.
 */
export const DEPILATION_PACKAGES = {
  sessions: [6, 8, 10, 12, 14],
  discount: 0.25,
  roundDownTo: 10_000,
  payment: 'Efectivo, tarjeta débito o crédito.',
  /**
   * Regalos según el total que se paga (ya con descuento), de mayor a menor.
   * Se entrega el del nivel más alto alcanzado (desde el monto indicado, inclusive).
   */
  gifts: [
    { from: 1_500_000, gift: 'Hollywood Peel + 2 zonas de despigmentación' },
    { from: 1_000_000, gift: '1 sesión de despigmentación en 2 zonas' },
    { from: 600_000, gift: '1 sesión de despigmentación en 1 zona' },
  ],
  conditions: 'El paquete se paga completo el día de la primera sesión para conservar el precio promocional.',
};

/**
 * Franjas destacadas debajo de la portada (tatuajes y depilación).
 * ⚠ Textos pendientes de aprobación de Laura.
 */
export interface Highlight {
  title: string;
  text: string;
  points: string[];
  cta: string;
  /** Enlace interno (#calculadora) o mensaje de WhatsApp. */
  href?: string;
  whatsappMessage?: string;
  image: string;
  imageAlt: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    title: 'Eliminación de tatuajes',
    text: 'Láser de picosegundos que fragmenta la tinta para aclarar o borrar tu tatuaje, sesión a sesión.',
    points: ['Borrado total o parcial', 'Plan según tu tatuaje', 'Prevaloración por WhatsApp'],
    cta: 'Enviar foto por WhatsApp',
    whatsappMessage:
      'Hola, Láser House. Quiero cotizar eliminación de tatuajes. Les envío una foto de mi tatuaje. Escribo desde la web (portada).',
    image: 'media/tatuajes-foto',
    imageAlt: 'Sesión de eliminación de tatuaje con láser en el antebrazo',
  },
  {
    title: 'Depilación láser',
    text: 'Láser Diodo Trionda para reducir el vello de forma duradera en rostro y cuerpo.',
    points: ['Rostro y cuerpo', 'Paquetes por zonas', 'Valoración antes de empezar'],
    cta: 'Calcular mi paquete',
    href: '#calculadora',
    image: 'media/depilacion',
    imageAlt: 'Piernas de una paciente en la camilla de Láser House',
  },
];

/** Bonos de regalo. ⚠ Montos, vigencia y condiciones los define Láser House (Etapa 3). */
export const GIFT = {
  title: 'Regala piel suave',
  text: 'Bonos de regalo para depilación láser o cualquier tratamiento de Láser House.',
  /** Por cada $100.000 del bono, Láser House regala $30.000 más. */
  bonusPer: 100_000,
  bonus: 30_000,
  amounts: [100_000, 200_000, 300_000, 500_000],
  cta: 'Pedir este bono por WhatsApp',
};

/** Sección destacada de eliminación de tatuajes (va justo después de la portada). */
export const TATTOO = {
  tag: 'Láser de picosegundos',
  title: 'Eliminación de tatuajes',
  description:
    'El láser fragmenta la tinta en partículas muy pequeñas que el cuerpo elimina poco a poco. El tatuaje se aclara en cada sesión.',
  points: [
    {
      title: 'Plan según tu tatuaje',
      description: 'Tamaño, colores y antigüedad definen el número de sesiones.',
    },
    {
      title: 'Borrarlo o cubrirlo',
      description: 'Aclarado total, o parcial para hacer un tatuaje nuevo encima.',
    },
    {
      title: 'Prevaloración por WhatsApp',
      description: 'Envíanos una foto del tatuaje y te orientamos antes de venir.',
    },
  ],
  cta: 'Enviar foto por WhatsApp',
  whatsappMessage:
    'Hola, quiero eliminar un tatuaje. Les envío una foto para una prevaloración.',
};

/**
 * Promociones de la franja que corre entre Servicios y Cómo funciona.
 * Revisar con Láser House: textos, montos y vigencia.
 */
export const PROMOS: string[] = [
  '50% de descuento en depilación láser',
  'Eliminación de tatuajes desde $69.000',
  'Gánate un Carbon Peel de obsequio en compras mayores de $1.500.000',
];

/**
 * Servicios de Láser House, agrupados por categoría.
 * Revisar las descripciones con Láser House antes de publicar.
 */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: 'Procedimientos láser',
    image: 'media/tarjeta-laser',
    services: [
      { name: 'Depilación láser', technology: 'Láser Diodo Trionda', description: 'Reduce el vello de forma duradera en rostro y cuerpo, por sesiones.' },
      { name: 'Eliminación de tatuajes', technology: 'Láser de picosegundos', description: 'Fragmenta la tinta para aclarar el tatuaje sesión a sesión.' },
      { name: 'Despigmentación de zonas', description: 'Aclara zonas oscuras como axilas, entrepierna, codos o rodillas.' },
      { name: 'Eliminación de manchas', description: 'Trata manchas en el rostro y el cuerpo.' },
      { name: 'Nd:YAG y Hollywood Peel', description: 'Láser con carbón para una piel más uniforme y luminosa.' },
      { name: 'Láser CO2', technology: 'Láser CO2', description: 'Mejora textura, cicatrices y líneas finas.' },
    ],
  },
  {
    title: 'Tecnología facial y corporal',
    image: 'media/tarjeta-tecnologia',
    services: [
      { name: 'HIFU', description: 'Ultrasonido focalizado que ayuda a reafirmar la piel del rostro y el cuerpo.' },
      { name: 'Morpheus8', description: 'Microagujas con radiofrecuencia para mejorar la firmeza y la textura.' },
      { name: 'Exilis', description: 'Radiofrecuencia para reafirmar y moldear zonas del cuerpo y el rostro.' },
      { name: 'Tensamax', description: 'Radiofrecuencia monopolar no invasiva para reafirmar la piel.' },
    ],
  },
  {
    title: 'Cuidado facial',
    image: 'media/tarjeta-facial',
    services: [
      { name: 'Limpiezas faciales', description: 'Limpieza profunda para retirar impurezas y renovar la piel.' },
      { name: 'Hidrofacial', description: 'Limpia, exfolia e hidrata la piel en una sola sesión.' },
      { name: 'Peeling químico', description: 'Renueva la piel y ayuda con manchas, textura y poros.' },
      { name: 'Línea de skincare', description: 'Productos para continuar el cuidado de tu piel en casa.' },
      { name: 'Dermapen', description: 'Microagujas que estimulan la renovación de la piel.' },
      { name: 'Hidratación', description: 'Devuelve a la piel agua, suavidad y luminosidad.' },
    ],
  },
  {
    title: 'Salud capilar',
    image: 'media/tarjeta-capilar',
    services: [
      { name: 'Mesoterapia', description: 'Nutrientes aplicados en el cuero cabelludo para fortalecer el cabello.' },
      { name: 'Plasma', description: 'Plasma rico en plaquetas para estimular el crecimiento del cabello.' },
      { name: 'Línea capilar (anticaspa)', description: 'Productos para controlar la caspa y cuidar el cuero cabelludo.' },
      { name: 'Dermapen capilar', description: 'Microagujas en el cuero cabelludo para potenciar el tratamiento.' },
    ],
  },
  {
    title: 'Otros procedimientos',
    image: 'media/tarjeta-otros',
    services: [
      { name: 'Exosomas', description: 'Ayudan a regenerar la piel y mejorar su calidad.' },
      { name: 'NCTF', description: 'Cóctel de vitaminas y ácido hialurónico para revitalizar la piel.' },
      { name: 'Enzimas', description: 'Tratamiento con enzimas para zonas localizadas.' },
      { name: 'PDRN (esperma de salmón)', description: 'Estimula la reparación y la regeneración de la piel.' },
      { name: 'Radiesse y Sculptra', description: 'Bioestimuladores que promueven la producción de colágeno.' },
    ],
  },
];

/** Cómo funciona el tratamiento: es una secuencia real, por eso va numerada. */
export const STEPS: Step[] = [
  {
    title: 'Valoración',
    description: 'Revisamos tu piel y tus objetivos, y resolvemos tus dudas antes de empezar.',
  },
  {
    title: 'Plan de tratamiento',
    description:
      'Te recomendamos el tratamiento, el número de sesiones y el tiempo entre una y otra.',
  },
  {
    title: 'Sesiones',
    description: 'Asistes a cada sesión en la sede que prefieras, con el horario que acordemos.',
  },
  {
    title: 'Seguimiento',
    description: 'Revisamos tus resultados en cada visita y ajustamos el plan si hace falta.',
  },
];

/**
 * Sedes. POR CONFIRMAR: la dirección exacta de Bogotá y las coordenadas.
 *
 * Las coordenadas (coords) son APROXIMADAS. Para ponerlas exactas: en Google Maps,
 * clic derecho sobre el local, clic en los números que aparecen (latitud, longitud)
 * y pegarlos aquí AL REVÉS: [longitud, latitud].
 */
export const LOCATIONS: Location[] = [
  {
    city: 'Bogotá',
    address: 'Edificio Cedropoint, Cedritos',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Edificio Cedropoint, Cedritos, Bogotá, Colombia',
    coords: [-74.039, 4.724],
  },
  {
    city: 'Cajicá',
    address: 'Hotel Sabana Park, Carrera 5 #9-26 Sur',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Hotel Sabana Park, Carrera 5 #9-26 Sur, Cajicá, Cundinamarca',
    // Coordenadas del hotel según su propia página (hotelsabanapark.com)
    coords: [-74.02933, 4.90152],
  },
  {
    city: 'Pereira',
    address: 'C.C. Cerritos Mall, Km 5 vía Cerritos',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Centro Comercial Cerritos Mall, Km 5 vía Cerritos, Pereira, Risaralda',
    // Coordenadas de Cerritos Mall (Km 5 vía Cerritos)
    coords: [-75.80036, 4.81337],
  },
  {
    city: 'Tunja',
    address: 'Edificio Enterprise Tower, Carrera 1F #40-195',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Edificio Enterprise Tower, Carrera 1F #40-195, Tunja, Boyacá',
    coords: [-73.347, 5.5525],
  },
];

/**
 * Testimonios reales de clientes. La sección no se muestra mientras esta lista esté vacía.
 * Agregar solo testimonios reales y con autorización del cliente.
 */
export const TESTIMONIALS: Testimonial[] = [
  // En la portada (tienen «preview»)
  {
    firstName: 'Angie',
    lastName: 'Comezaquira',
    city: 'Tunja',
    place: 'Enterprise Tower',
    video: 'media/testimonios/angie.mp4',
    poster: 'media/testimonios/angie.jpg',
    preview: 'media/testimonios/angie-corto.mp4',
    instagram: 'https://www.instagram.com/reel/Dhg8SNVi1wa/',
  },
  {
    firstName: 'Kathe',
    lastName: 'Becerra',
    city: 'Bogotá',
    place: 'Edificio Cedropoint',
    video: 'media/testimonios/kathe.mp4',
    poster: 'media/testimonios/kathe.jpg',
    preview: 'media/testimonios/kathe-corto.mp4',
    instagram: 'https://www.instagram.com/reel/DffL3XhpeoR/',
    more: [
      { src: 'media/testimonios/kathe-becerra-resultadosincreibesenlapiel.mp4', poster: 'media/testimonios/kathe-becerra-resultadosincreibesenlapiel.jpg' },
      { src: 'media/testimonios/Kathe-becerra-hollywoodpeel.jpg', poster: 'media/testimonios/Kathe-becerra-hollywoodpeel.jpg', photo: true },
      { src: 'media/testimonios/kathebecerra.jpg', poster: 'media/testimonios/kathebecerra.jpg', photo: true },
    ],
  },
  {
    firstName: 'Felipe',
    lastName: 'Cortés',
    city: 'Bogotá',
    place: 'Edificio Cedropoint',
    video: 'media/testimonios/felipe.mp4',
    poster: 'media/testimonios/felipe.jpg',
    preview: 'media/testimonios/felipe-corto.mp4',
    instagram: 'https://www.instagram.com/reel/DgAjnn_Bdl3/',
  },
  {
    firstName: 'Tatiana',
    lastName: 'Fajardo',
    city: 'Bogotá',
    place: 'Edificio Cedropoint',
    video: 'media/testimonios/tatiana.mp4',
    poster: 'media/testimonios/tatiana.jpg',
    preview: 'media/testimonios/tatiana-corto.mp4',
    instagram: 'https://www.instagram.com/reel/Df8gwmTvaPH/',
  },
  {
    firstName: 'Valentina',
    lastName: 'Corrales',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/valentina-corrales-pereira.mp4',
    poster: 'media/testimonios/valentina-corrales-pereira.jpg',
    preview: 'media/testimonios/valentina-corrales-pereira-corto.mp4',
  },
  {
    firstName: 'Laura',
    lastName: 'López',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/laura-lopez-pereira.mp4',
    poster: 'media/testimonios/laura-lopez-pereira.jpg',
    preview: 'media/testimonios/laura-lopez-pereira-corto.mp4',
  },
  {
    firstName: 'Laura',
    lastName: 'Mora',
    city: 'Cajicá',
    place: 'Hotel Sabana Park',
    video: 'media/testimonios/LauraMora-Cajica.mp4',
    poster: 'media/testimonios/LauraMora-Cajica.jpg',
    preview: 'media/testimonios/LauraMora-Cajica-corto.mp4',
  },
  {
    firstName: 'Vale',
    lastName: 'Carrillo',
    city: 'Cajicá',
    place: 'Hotel Sabana Park',
    video: 'media/testimonios/Vale-carrillo-cajica.mp4',
    poster: 'media/testimonios/Vale-carrillo-cajica.jpg',
    preview: 'media/testimonios/Vale-carrillo-cajica-corto.mp4',
  },
  // Solo en laserhouse.house/testimonios
  {
    firstName: 'Valeria',
    lastName: 'Salazar',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/valeria-salazar-pereira.mp4',
    poster: 'media/testimonios/valeria-salazar-pereira.jpg',
    more: [
      { src: 'media/testimonios/valeriasalazar-segunda-sesion-pereira.mp4', poster: 'media/testimonios/valeriasalazar-segunda-sesion-pereira.jpg' },
      { src: 'media/testimonios/valeria-salazar-otro-video.mp4', poster: 'media/testimonios/valeria-salazar-otro-video.jpg' },
    ],
  },
  {
    firstName: 'Mariana',
    lastName: 'Bedoya',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/mariana-bedoya-pereira.mp4',
    poster: 'media/testimonios/mariana-bedoya-pereira.jpg',
    more: [
      { src: 'media/testimonios/mariana-bedoya-otrasesion.mp4', poster: 'media/testimonios/mariana-bedoya-otrasesion.jpg' },
    ],
  },
  {
    firstName: 'Valeria',
    lastName: 'González',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/valeria-gonzalez-pereira.mp4',
    poster: 'media/testimonios/valeria-gonzalez-pereira.jpg',
    more: [
      { src: 'media/testimonios/valeria-gonzalez-otra-parte-pereira.mp4', poster: 'media/testimonios/valeria-gonzalez-otra-parte-pereira.jpg' },
    ],
  },
  {
    firstName: 'Tatiana',
    lastName: 'Salazar',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/tatiana-salazar-pereira.mp4',
    poster: 'media/testimonios/tatiana-salazar-pereira.jpg',
    more: [
      { src: 'media/testimonios/tatiana-salazar-amando-resultados.mp4', poster: 'media/testimonios/tatiana-salazar-amando-resultados.jpg' },
    ],
  },
  {
    firstName: 'Xile',
    lastName: 'Ceballos',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/xile-ceballos-pereira.mp4',
    poster: 'media/testimonios/xile-ceballos-pereira.jpg',
  },
  {
    firstName: 'Celeste',
    lastName: 'González',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/celeste-gonzalez-pereira.mp4',
    poster: 'media/testimonios/celeste-gonzalez-pereira.jpg',
  },
  {
    firstName: 'Conny',
    lastName: 'Han',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/Conny-han-pereira.mp4',
    poster: 'media/testimonios/Conny-han-pereira.jpg',
  },
  {
    firstName: 'Estefanía',
    lastName: 'López',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/estefania-lopez-pereira.mp4',
    poster: 'media/testimonios/estefania-lopez-pereira.jpg',
  },
  {
    firstName: 'Natalia',
    lastName: 'Larrea',
    city: 'Pereira',
    place: 'C.C. Cerritos Mall',
    video: 'media/testimonios/Natalia-larrea-Pereira.mp4',
    poster: 'media/testimonios/Natalia-larrea-Pereira.jpg',
  },
];

/** Los que salen en el slider de la portada */
export const HOME_TESTIMONIALS = TESTIMONIALS.filter((t) => t.preview);

/** Preguntas frecuentes (revisar las respuestas con Láser House). */
export const FAQS: Faq[] = [
  {
    question: '¿Qué tratamiento es para mí?',
    answer:
      'Depende de tu piel y de lo que quieras lograr. En la valoración te recomendamos el tratamiento indicado para tu caso.',
  },
  {
    question: '¿Cuántas sesiones voy a necesitar?',
    answer:
      'Varía según el tratamiento, la zona y tu tipo de piel. En la valoración te damos un plan con el número de sesiones recomendado.',
  },
  {
    question: '¿Los tratamientos duelen?',
    answer:
      'La mayoría produce una molestia leve y breve. En la valoración te explicamos qué sentir en el tratamiento que elijas.',
  },
  {
    question: '¿Cada cuánto son las sesiones?',
    answer:
      'El tiempo entre sesiones depende del tratamiento y de cómo responde tu piel. Lo definimos en tu plan.',
  },
  {
    question: '¿Todos los servicios están en todas las sedes?',
    answer: 'Escríbenos por WhatsApp y te confirmamos en qué sede está disponible el servicio que buscas.',
  },
  {
    question: '¿Cómo agendo?',
    answer:
      'Por ahora agendamos por WhatsApp. Escríbenos y te ayudamos a elegir sede, día y hora.',
  },
];
