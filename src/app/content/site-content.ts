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
}

export interface ServiceGroup {
  title: string;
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

export interface Testimonial {
  name: string;
  quote: string;
  location: string;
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
  subtitle: 'Láser de diodo, picosegundos y CO2 en Bogotá, Cajicá, Pereira y Tunja.',
  primaryCta: 'Cotizar por WhatsApp',
  whatsappMessage: 'Hola, Láser House. Quiero cotizar un tratamiento. Escribo desde la web (portada).',
  secondaryCta: 'Calcular mi paquete',
};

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
 * Servicios de Láser House, agrupados por categoría.
 * Revisar las descripciones con Láser House antes de publicar.
 */
export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: 'Tecnología láser',
    services: [
      {
        name: 'Depilación láser',
        technology: 'Láser Diodo Trionda',
        description: 'Reduce el vello de forma duradera en rostro y cuerpo, por sesiones.',
      },
      {
        name: 'Eliminación de tatuajes',
        technology: 'Láser de picosegundos',
        description: 'Fragmenta la tinta para aclarar el tatuaje sesión a sesión.',
      },
      {
        name: 'Eliminación de cicatrices',
        technology: 'Láser CO2',
        description: 'Mejora la textura y la apariencia de cicatrices, como las de acné.',
      },
    ],
  },
  {
    title: 'Cuidado facial',
    services: [
      {
        name: 'Limpiezas faciales',
        description: 'Limpieza profunda para retirar impurezas y renovar la piel.',
      },
      {
        name: 'Hollywood Peel',
        description: 'Peeling con carbón y láser para una piel más uniforme y luminosa.',
      },
      {
        name: 'Dermapen',
        description: 'Microagujas que estimulan la renovación de la piel.',
      },
    ],
  },
  {
    title: 'Manchas y pigmentación',
    services: [
      {
        name: 'Eliminación de manchas',
        description: 'Tratamiento para aclarar manchas en el rostro y el cuerpo.',
      },
      {
        name: 'Despigmentación de zonas',
        description: 'Aclara zonas oscuras como axilas, entrepierna, codos o rodillas.',
      },
    ],
  },
  {
    title: 'Rejuvenecimiento y firmeza',
    services: [
      {
        name: 'HIFU',
        description: 'Ultrasonido focalizado que ayuda a reafirmar la piel del rostro y el cuerpo.',
      },
      {
        name: 'Morpheus8',
        description: 'Microagujas con radiofrecuencia para mejorar la firmeza y la textura.',
      },
      {
        name: 'Tensamax',
        description: 'Radiofrecuencia monopolar no invasiva para reafirmar la piel.',
      },
      {
        // POR CONFIRMAR: indicar quién lo aplica (profesional médico).
        name: 'Botox',
        description: 'Toxina botulínica para suavizar las líneas de expresión.',
      },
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
    address: 'Cedritos',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Cedritos, Bogotá, Colombia',
    coords: [-74.039, 4.724],
  },
  {
    city: 'Cajicá',
    address: 'Sabana Park',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Centro Empresarial Sabana Park, Carrera 5 #9-26 Sur, Cajicá, Cundinamarca',
    coords: [-74.03, 4.905],
  },
  {
    city: 'Pereira',
    address: 'Centro Comercial Cerritos Mall',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Centro Comercial Cerritos Mall, Pereira, Risaralda',
    coords: [-75.748, 4.816],
  },
  {
    city: 'Tunja',
    address: 'Edificio Enterprise',
    whatsapp: MAIN_WHATSAPP,
    mapQuery: 'Edificio Enterprise Tower, Carrera 1F #40-195, Tunja, Boyacá',
    coords: [-73.347, 5.5525],
  },
];

/**
 * Testimonios reales de clientes. La sección no se muestra mientras esta lista esté vacía.
 * Agregar solo testimonios reales y con autorización del cliente.
 */
export const TESTIMONIALS: Testimonial[] = [];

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
