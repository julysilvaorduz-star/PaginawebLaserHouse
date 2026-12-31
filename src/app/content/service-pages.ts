import { Faq, Step } from './site-content';

/**
 * Páginas independientes de cada servicio (laserhouse.house/servicios/<slug>).
 * Para agregar una página nueva, copia un bloque y cambia los textos: la página,
 * el enlace desde la tarjeta de Servicios y el sitemap salen de aquí.
 *
 * ⚠ Textos en borrador: Láser House debe revisar lo médico (sesiones, cuidados,
 * contraindicaciones) antes de publicar cada página.
 */
export interface ServicePage {
  slug: string;
  /** Nombre igual al de la tarjeta de Servicios (así se enlazan) */
  name: string;
  /** Palabra del título que va en cursiva */
  accent: string;
  /** Categoría a la que pertenece */
  group: string;
  /** Foto principal (sin extensión: se usa .webp y .jpg) */
  image: string;
  imageAlt: string;
  /** Frase corta bajo el título; también es la descripción para Google */
  summary: string;
  /** Datos rápidos en bloques */
  facts: { label: string; value: string }[];
  /** Qué es y para quién, en párrafos cortos */
  about: { title: string; text: string }[];
  steps: Step[];
  /** Recomendaciones antes y después de la sesión */
  care: { title: string; items: string[] }[];
  faqs: Faq[];
  /** Zonas con su silueta y el tiempo aproximado de cada sesión (solo depilación) */
  zones?: { name: string; minutes: string }[];
  /** Enlace a la calculadora de la portada, solo si aplica */
  quote?: { label: string; href: string };
  whatsappMessage: string;
}

/* ---------- Partes que se repiten entre servicios ---------- */

const STEPS_SESSIONS: Step[] = [
  { title: 'Valoración', description: 'Revisamos tu piel y resolvemos tus dudas antes de empezar.' },
  { title: 'Tu plan', description: 'Te decimos cuántas sesiones necesitas y cada cuánto.' },
  { title: 'Sesiones', description: 'Hacemos el tratamiento en la sede, con el equipo adecuado para tu caso.' },
  { title: 'Seguimiento', description: 'Revisamos tus resultados y ajustamos el plan si hace falta.' },
];

const STEPS_PRODUCTS: Step[] = [
  { title: 'Valoración', description: 'Revisamos tu piel o tu cuero cabelludo y lo que buscas mejorar.' },
  { title: 'Recomendación', description: 'Te decimos qué productos usar y en qué orden.' },
  { title: 'En casa', description: 'Los usas a diario como parte de tu rutina.' },
  { title: 'Seguimiento', description: 'En tus visitas revisamos cómo va y ajustamos la rutina.' },
];

const CARE_LASER: ServicePage['care'] = [
  {
    title: 'Antes de la sesión',
    items: ['Evita el sol y el bronceado en la zona.', 'Cuéntanos en la valoración si tomas medicamentos o tienes alguna condición en la piel.'],
  },
  {
    title: 'Después de la sesión',
    items: ['Usa protector solar en la zona.', 'No rasques ni exfolies la zona tratada.', 'Sigue las indicaciones que te demos en la sede.'],
  },
];

const CARE_ENERGY: ServicePage['care'] = [
  {
    title: 'Antes de la sesión',
    items: [
      'Llega con la piel limpia, sin maquillaje ni cremas en la zona.',
      'Cuéntanos en la valoración si estás en embarazo o tienes marcapasos o implantes.',
    ],
  },
  {
    title: 'Después de la sesión',
    items: ['Hidrata la piel y usa protector solar.', 'Sigue las indicaciones que te demos en la sede.'],
  },
];

const CARE_NEEDLES: ServicePage['care'] = [
  {
    title: 'Antes de la sesión',
    items: ['No uses exfoliantes en la zona los días anteriores.', 'Llega con la piel limpia y sin maquillaje.'],
  },
  {
    title: 'Después de la sesión',
    items: [
      'Es normal un enrojecimiento que pasa en pocos días.',
      'Usa protector solar y evita el sol.',
      'Sigue las indicaciones que te demos en la sede.',
    ],
  },
];

const CARE_FACIAL: ServicePage['care'] = [
  {
    title: 'Antes de la sesión',
    items: ['Si puedes, llega sin maquillaje.', 'Cuéntanos qué productos usas en tu piel.'],
  },
  {
    title: 'Después de la sesión',
    items: ['Usa protector solar.', 'Evita exfoliar la piel por unos días.'],
  },
];

const CARE_INJECTABLE: ServicePage['care'] = [
  {
    title: 'Antes de la sesión',
    items: ['Cuéntanos en la valoración qué medicamentos tomas y si tienes alergias.', 'Avísanos si estás en embarazo o lactancia.'],
  },
  {
    title: 'Después de la sesión',
    items: [
      'Puede haber un leve enrojecimiento o hinchazón que pasa pronto.',
      'Sigue las indicaciones que te demos en la sede.',
    ],
  },
];

const FAQ_SESSIONS: Faq = {
  question: '¿Cuántas sesiones voy a necesitar?',
  answer: 'Depende de tu piel y de lo que quieres mejorar. En la valoración te damos el número de sesiones recomendado.',
};

const FAQ_VALORACION: Faq = {
  question: '¿Tengo que ir a valoración primero?',
  answer: 'Sí. En la valoración revisamos tu caso y confirmamos que el tratamiento es para ti antes de empezar.',
};

const GROUP_IMAGE: Record<string, { image: string; imageAlt: string }> = {
  'Procedimientos láser': { image: 'media/tarjeta-laser', imageAlt: 'Tratamiento láser en Láser House' },
  'Tecnología facial y corporal': { image: 'media/tarjeta-tecnologia', imageAlt: 'Tratamiento facial con tecnología en Láser House' },
  'Cuidado facial': { image: 'media/tarjeta-facial', imageAlt: 'Cuidado facial en Láser House' },
  'Salud capilar': { image: 'media/tarjeta-capilar', imageAlt: 'Tratamiento capilar en Láser House' },
  'Otros procedimientos': { image: 'media/tarjeta-otros', imageAlt: 'Procedimiento en el rostro en Láser House' },
};

/** Arma una página con lo que se repite: foto de la categoría, pasos y mensaje de WhatsApp */
function page(
  p: Omit<ServicePage, 'image' | 'imageAlt' | 'steps' | 'whatsappMessage' | 'facts'> &
    Partial<Pick<ServicePage, 'image' | 'imageAlt' | 'steps'>> & {
      technology?: string;
      price?: string;
      sessions?: string;
      frequency?: string;
    },
): ServicePage {
  const products = p.steps === STEPS_PRODUCTS;
  const facts = [
    { label: 'Categoría', value: p.group },
    ...(p.technology ? [{ label: 'Tecnología', value: p.technology }] : []),
    { label: products ? 'Uso' : 'Sesiones', value: products ? 'En casa, a diario' : (p.sessions ?? 'Según tu valoración') },
    ...(p.frequency ? [{ label: 'Frecuencia', value: p.frequency }] : []),
    { label: p.price ? 'Precio' : 'Agenda', value: p.price ?? 'Por WhatsApp' },
  ];
  const { technology: _t, price: _p, sessions: _s, frequency: _f, ...rest } = p;
  return {
    ...GROUP_IMAGE[p.group],
    steps: STEPS_SESSIONS,
    ...rest,
    facts,
    whatsappMessage: `Hola, Láser House. Quiero información sobre: ${p.name}. Escribo desde la web.`,
  };
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'depilacion-laser',
    name: 'Depilación láser',
    accent: 'Depilación',
    group: 'Procedimientos láser',
    image: 'media/tarjeta-laser',
    imageAlt: 'Sesión de depilación láser en la axila',
    summary: 'Reduce el vello de forma duradera en rostro y cuerpo, sesión a sesión, con láser de diodo.',
    facts: [
      { label: 'Tecnología', value: 'Láser Diodo Trionda' },
      { label: 'Zonas', value: 'Rostro y cuerpo' },
      { label: 'Frecuencia', value: 'Una sesión cada 30 días' },
      { label: 'Sedes', value: 'Bogotá, Cajicá, Pereira y Tunja' },
      { label: 'Precio', value: 'Desde $45.000 por sesión' },
    ],
    // ⚠ Tiempos aproximados por sesión: confirmar con el equipo
    zones: [
      { name: 'Axilas', minutes: '10 min' },
      { name: 'Rostro', minutes: '15 min' },
      { name: 'Brazos', minutes: '20 min' },
      { name: 'Bikini', minutes: '15 min' },
      { name: 'Glúteos', minutes: '15 min' },
      { name: 'Media pierna', minutes: '20 min' },
      { name: 'Pierna completa', minutes: '40 min' },
      { name: 'Full Body', minutes: '90 min' },
    ],
    about: [
      {
        title: 'Qué es',
        text: 'El láser de diodo dirige una luz al folículo de cada vello. El calor lo debilita, y con cada sesión el vello sale más delgado y en menor cantidad.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere dejar de rasurarse o depilarse con cera. En la valoración revisamos tu piel y tu vello para confirmar que el tratamiento es para ti.',
      },
    ],
    steps: [
      { title: 'Valoración', description: 'Revisamos tu piel y tu vello y resolvemos tus dudas.' },
      { title: 'Tu plan', description: 'Elegimos las zonas y te decimos cuántas sesiones necesitas.' },
      { title: 'Sesiones', description: 'Una sesión cada 30 días. Cada sesión dura según el tamaño de la zona.' },
      { title: 'Seguimiento', description: 'Revisamos tus resultados en cada visita y ajustamos el plan si hace falta.' },
    ],
    care: [
      {
        title: 'Antes de la sesión',
        items: [
          'Rasura la zona el día anterior.',
          'No uses cera, pinzas ni cremas depilatorias en la zona.',
          'Evita el sol y el bronceado.',
        ],
      },
      {
        title: 'Después de la sesión',
        items: [
          'Usa protector solar en la zona.',
          'Evita el sol, el sauna y las piscinas por unos días.',
          'Sigue las indicaciones que te demos en la sede.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Duele?',
        answer: 'Se siente un calor breve en la zona, como un pinchazo leve. La mayoría de personas lo tolera bien.',
      },
      {
        question: '¿Cuántas sesiones voy a necesitar?',
        answer: 'Depende de la zona, tu tipo de piel y tu vello. En la valoración te damos el número de sesiones recomendado.',
      },
      {
        question: '¿Cada cuánto son las sesiones?',
        answer: 'Las sesiones se hacen cada 30 días.',
      },
      {
        question: '¿Puedo depilar varias zonas el mismo día?',
        answer: 'Sí. Puedes armar tu paquete con las zonas que quieras en la calculadora de la página principal.',
      },
    ],
    quote: { label: 'Calcula tu paquete', href: '/#calculadora' },
    whatsappMessage: 'Hola, Láser House. Quiero información sobre la depilación láser. Escribo desde la web.',
  },

  page({
    slug: 'eliminacion-de-tatuajes',
    name: 'Eliminación de tatuajes',
    accent: 'Eliminación',
    group: 'Procedimientos láser',
    image: 'media/tatuajes-foto',
    imageAlt: 'Sesión de eliminación de un tatuaje en el brazo con láser',
    technology: 'Láser de picosegundos',
    price: 'Desde $69.000',
    sessions: 'Generalmente de 3 a 6',
    frequency: 'Una sesión cada 30 días',
    steps: [
      { title: 'Valoración', description: 'Revisamos el tatuaje, sus colores y tu piel.' },
      { title: 'Tu plan', description: 'Te decimos cuántas sesiones necesitas; generalmente son de 3 a 6.' },
      { title: 'Sesiones', description: 'Una sesión cada 30 días, para que la piel se recupere y el cuerpo elimine la tinta.' },
      { title: 'Seguimiento', description: 'Revisamos cómo se aclara el tatuaje y ajustamos el plan si hace falta.' },
    ],
    summary: 'Aclara o elimina tatuajes sesión a sesión con láser de picosegundos.',
    about: [
      {
        title: 'Qué es',
        text: 'El láser de picosegundos rompe la tinta en partículas muy pequeñas, que el cuerpo elimina poco a poco. Por eso el tatuaje se va aclarando entre una sesión y otra.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere borrar un tatuaje o aclararlo para taparlo con uno nuevo. En la valoración revisamos el tamaño, los colores y tu piel.',
      },
    ],
    care: CARE_LASER,
    faqs: [
      {
        question: '¿Cuántas sesiones voy a necesitar?',
        answer: 'Generalmente de 3 a 6 sesiones. Depende del tamaño, la tinta y los colores del tatuaje; en la valoración te damos el número para tu caso.',
      },
      {
        question: '¿Cada cuánto son las sesiones?',
        answer: 'Las sesiones se hacen cada 30 días.',
      },
      {
        question: '¿Se borran todos los colores?',
        answer: 'Sí se tratan, pero cada color responde distinto al láser. El rojo, el verde y el azul requieren más sesiones que el negro.',
      },
      {
        question: '¿Puedo aclararlo para hacerme otro encima?',
        answer: 'Sí. Muchas personas aclaran el tatuaje para que el nuevo diseño lo cubra mejor.',
      },
    ],
  }),
  page({
    slug: 'despigmentacion-de-zonas',
    name: 'Despigmentación de zonas',
    accent: 'Despigmentación',
    group: 'Procedimientos láser',
    summary: 'Aclara zonas oscuras como axilas, entrepierna, codos o rodillas.',
    about: [
      {
        title: 'Qué es',
        text: 'Es un tratamiento para unificar el tono de zonas que se han oscurecido con el tiempo, el roce o la depilación.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien tiene zonas más oscuras que el resto de la piel. En la valoración revisamos la causa y el tratamiento indicado.',
      },
    ],
    care: CARE_LASER,
    faqs: [
      FAQ_SESSIONS,
      {
        question: '¿Qué zonas se pueden tratar?',
        answer: 'Las más comunes son axilas, entrepierna, codos y rodillas. Pregúntanos por la zona que te interesa.',
      },
    ],
  }),
  page({
    slug: 'eliminacion-de-manchas',
    name: 'Eliminación de manchas',
    accent: 'Eliminación',
    group: 'Procedimientos láser',
    summary: 'Trata manchas en el rostro y el cuerpo para una piel de tono más uniforme.',
    about: [
      {
        title: 'Qué es',
        text: 'Es un tratamiento con láser que actúa sobre el pigmento de la mancha para aclararla.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien tiene manchas por sol, edad u otras causas. Cada mancha es distinta, por eso primero la revisamos en la valoración.',
      },
    ],
    care: CARE_LASER,
    faqs: [
      FAQ_SESSIONS,
      {
        question: '¿Las manchas pueden volver?',
        answer: 'El sol es la causa más común de las manchas. Usar protector solar a diario ayuda a mantener los resultados.',
      },
    ],
  }),
  page({
    slug: 'nd-yag-y-hollywood-peel',
    name: 'Nd:YAG y Hollywood Peel',
    accent: 'Hollywood Peel',
    group: 'Procedimientos láser',
    image: 'media/hero-facial',
    imageAlt: 'Hollywood Peel: mascarilla de carbón en el rostro antes del láser',
    technology: 'Láser Nd:YAG',
    summary: 'Láser con carbón para una piel más uniforme, limpia y luminosa.',
    about: [
      {
        title: 'Qué es',
        text: 'Aplicamos una capa fina de carbón en el rostro y luego pasamos el láser Nd:YAG, que lo retira. Así se limpian los poros y la piel queda más luminosa.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere una piel con menos brillo, poros más limpios y un tono más parejo. No es para personas con acné ni con manchas de acné.',
      },
    ],
    care: CARE_LASER,
    faqs: [
      {
        question: '¿Me lo puedo hacer si tengo acné?',
        answer: 'No. Este tratamiento no es para personas con acné ni con manchas de acné. En la valoración te recomendamos otra opción para tu piel.',
      },
      {
        question: '¿Puedo seguir con mi día después?',
        answer: 'En la mayoría de casos sí. Te damos las indicaciones al terminar la sesión.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'laser-co2',
    name: 'Láser CO2',
    accent: 'Láser',
    group: 'Procedimientos láser',
    technology: 'Láser CO2',
    summary: 'Mejora la textura de la piel, las cicatrices y las líneas finas.',
    about: [
      {
        title: 'Qué es',
        text: 'El láser CO2 trabaja sobre capas de la piel para que se renueve. Con eso mejora la textura y se suavizan marcas y líneas.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien tiene cicatrices, poros abiertos o líneas finas. En la valoración revisamos tu piel y el tiempo de recuperación que necesitas.',
      },
    ],
    care: CARE_LASER,
    faqs: [
      {
        question: '¿Tiene tiempo de recuperación?',
        answer: 'Sí, la piel necesita unos días para recuperarse. En la valoración te explicamos qué esperar y cómo cuidarla.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'hifu',
    name: 'HIFU',
    accent: 'HIFU',
    group: 'Tecnología facial y corporal',
    technology: 'Ultrasonido focalizado',
    summary: 'Ultrasonido focalizado que ayuda a reafirmar la piel del rostro y el cuerpo.',
    about: [
      {
        title: 'Qué es',
        text: 'El HIFU lleva energía de ultrasonido a capas profundas de la piel, sin cortes ni agujas, para estimular la producción de colágeno.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien nota la piel menos firme en el rostro, el cuello o el cuerpo y quiere un tratamiento sin cirugía.',
      },
    ],
    care: CARE_ENERGY,
    faqs: [
      {
        question: '¿Cuándo se ven los resultados?',
        answer: 'El colágeno se forma con el tiempo, así que los cambios se notan poco a poco en las semanas siguientes.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'morpheus8',
    name: 'Morpheus8',
    accent: 'Morpheus8',
    group: 'Tecnología facial y corporal',
    technology: 'Microagujas con radiofrecuencia',
    summary: 'Microagujas con radiofrecuencia para mejorar la firmeza y la textura de la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'Combina microagujas con radiofrecuencia. Las agujas abren pequeños canales y la radiofrecuencia calienta la piel por dentro para estimular el colágeno.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mejorar la firmeza, la textura, los poros o las marcas en el rostro o el cuerpo.',
      },
    ],
    care: CARE_NEEDLES,
    faqs: [
      {
        question: '¿Tiene tiempo de recuperación?',
        answer: 'La piel puede quedar roja unos días. Te explicamos los cuidados al terminar la sesión.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'exilis',
    name: 'Exilis',
    accent: 'Exilis',
    group: 'Tecnología facial y corporal',
    technology: 'Radiofrecuencia',
    summary: 'Radiofrecuencia para reafirmar y moldear zonas del cuerpo y el rostro.',
    about: [
      {
        title: 'Qué es',
        text: 'Es un tratamiento con radiofrecuencia que calienta la piel de forma controlada para reafirmarla y ayudar a moldear zonas del cuerpo.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere trabajar la flacidez o el contorno de zonas como abdomen, brazos, piernas o rostro.',
      },
    ],
    care: CARE_ENERGY,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'tensamax',
    name: 'Tensamax',
    accent: 'Tensamax',
    group: 'Tecnología facial y corporal',
    technology: 'Radiofrecuencia monopolar',
    summary: 'Radiofrecuencia monopolar no invasiva para reafirmar la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'Es una radiofrecuencia monopolar que calienta las capas profundas de la piel, sin agujas, para estimular el colágeno.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien nota la piel menos firme y quiere un tratamiento no invasivo.',
      },
    ],
    care: CARE_ENERGY,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'limpiezas-faciales',
    name: 'Limpiezas faciales',
    accent: 'Limpiezas',
    group: 'Cuidado facial',
    summary: 'Limpieza profunda para retirar impurezas y renovar la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'Limpiamos la piel en profundidad, retiramos impurezas y puntos negros, y terminamos con productos según tu tipo de piel.',
      },
      {
        title: 'Para quién es',
        text: 'Para cualquier tipo de piel que quiera verse más limpia y fresca. Es un buen complemento de otros tratamientos.',
      },
    ],
    care: CARE_FACIAL,
    faqs: [
      {
        question: '¿Cada cuánto debo hacerme una limpieza?',
        answer: 'Depende de tu piel. En la sede te recomendamos la frecuencia ideal para ti.',
      },
    ],
  }),
  page({
    slug: 'hidrofacial',
    name: 'Hidrofacial',
    accent: 'Hidrofacial',
    group: 'Cuidado facial',
    summary: 'Limpia, exfolia e hidrata la piel en una sola sesión.',
    about: [
      {
        title: 'Qué es',
        text: 'Es una limpieza con un equipo que exfolia, retira impurezas e hidrata la piel en una misma sesión.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere una piel más limpia, suave e hidratada, sin tiempo de recuperación largo.',
      },
    ],
    care: CARE_FACIAL,
    faqs: [
      {
        question: '¿Puedo maquillarme después?',
        answer: 'Te damos la indicación en la sede según cómo quede tu piel.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'peeling-quimico',
    name: 'Peeling químico',
    accent: 'Peeling',
    group: 'Cuidado facial',
    summary: 'Renueva la piel y ayuda con manchas, textura y poros.',
    about: [
      {
        title: 'Qué es',
        text: 'Aplicamos una solución que retira las capas más superficiales de la piel para que se renueve.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mejorar manchas, textura o poros. El tipo de peeling depende de tu piel.',
      },
    ],
    care: [
      {
        title: 'Antes de la sesión',
        items: ['No uses exfoliantes en los días anteriores.', 'Cuéntanos qué productos usas en tu piel.'],
      },
      {
        title: 'Después de la sesión',
        items: [
          'Es normal que la piel se descame: no la arranques.',
          'Usa protector solar y evita el sol.',
          'Sigue las indicaciones que te demos en la sede.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿La piel se pela?',
        answer: 'Puede descamarse unos días, según el tipo de peeling. Te explicamos qué esperar antes de empezar.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'linea-de-skincare',
    name: 'Línea de skincare',
    accent: 'skincare',
    group: 'Cuidado facial',
    steps: STEPS_PRODUCTS,
    summary: 'Productos para continuar el cuidado de tu piel en casa.',
    about: [
      {
        title: 'Qué es',
        text: 'Es nuestra selección de productos para cuidar la piel en casa: limpieza, hidratación y protección.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mantener los resultados de sus tratamientos o empezar una rutina para su tipo de piel.',
      },
    ],
    care: [],
    faqs: [
      {
        question: '¿Qué productos me sirven?',
        answer: 'Depende de tu tipo de piel. En la sede te recomendamos los indicados para ti.',
      },
    ],
  }),
  page({
    slug: 'dermapen',
    name: 'Dermapen',
    accent: 'Dermapen',
    group: 'Cuidado facial',
    technology: 'Microagujas',
    summary: 'Microagujas que estimulan la renovación de la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'Un equipo con microagujas hace pequeños canales en la piel. Eso estimula la renovación y ayuda a que los productos penetren mejor.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mejorar la textura, las marcas o los poros de la piel.',
      },
    ],
    care: CARE_NEEDLES,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'hidratacion',
    name: 'Hidratación',
    accent: 'Hidratación',
    group: 'Cuidado facial',
    summary: 'Devuelve a la piel agua, suavidad y luminosidad.',
    about: [
      {
        title: 'Qué es',
        text: 'Es un tratamiento facial con productos hidratantes para recuperar la suavidad y la luminosidad de la piel.',
      },
      {
        title: 'Para quién es',
        text: 'Para pieles secas, apagadas o deshidratadas por el clima, el sol u otros tratamientos.',
      },
    ],
    care: CARE_FACIAL,
    faqs: [
      {
        question: '¿Cada cuánto debo hacerla?',
        answer: 'Depende de tu piel. En la sede te recomendamos la frecuencia ideal para ti.',
      },
    ],
  }),
  page({
    slug: 'mesoterapia',
    name: 'Mesoterapia',
    accent: 'Mesoterapia',
    group: 'Salud capilar',
    summary: 'Nutrientes aplicados en el cuero cabelludo para fortalecer el cabello.',
    about: [
      {
        title: 'Qué es',
        text: 'Aplicamos en el cuero cabelludo una mezcla de nutrientes con microinyecciones, para que lleguen directo a la raíz del cabello.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien nota el cabello débil o con caída. En la valoración revisamos tu cuero cabelludo.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'plasma',
    name: 'Plasma',
    accent: 'Plasma',
    group: 'Salud capilar',
    summary: 'Plasma rico en plaquetas para estimular el crecimiento del cabello.',
    about: [
      {
        title: 'Qué es',
        text: 'Tomamos una muestra de tu propia sangre, separamos el plasma rico en plaquetas y lo aplicamos en el cuero cabelludo.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere fortalecer el cabello y estimular su crecimiento. En la valoración revisamos si es para ti.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [
      {
        question: '¿De dónde sale el plasma?',
        answer: 'De tu propia sangre: se toma una muestra el mismo día de la sesión.',
      },
      FAQ_SESSIONS,
    ],
  }),
  page({
    slug: 'linea-capilar',
    name: 'Línea capilar (anticaspa)',
    accent: 'Línea capilar',
    group: 'Salud capilar',
    steps: STEPS_PRODUCTS,
    summary: 'Productos para controlar la caspa y cuidar el cuero cabelludo.',
    about: [
      {
        title: 'Qué es',
        text: 'Es nuestra línea de productos para el cuero cabelludo, pensada para controlar la caspa y mantenerlo sano.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien tiene caspa o quiere complementar en casa un tratamiento capilar.',
      },
    ],
    care: [],
    faqs: [
      {
        question: '¿Cómo la uso?',
        answer: 'En la sede te explicamos qué productos usar y con qué frecuencia.',
      },
    ],
  }),
  page({
    slug: 'dermapen-capilar',
    name: 'Dermapen capilar',
    accent: 'Dermapen',
    group: 'Salud capilar',
    technology: 'Microagujas',
    summary: 'Microagujas en el cuero cabelludo para potenciar el tratamiento capilar.',
    about: [
      {
        title: 'Qué es',
        text: 'Pasamos un equipo de microagujas por el cuero cabelludo para estimularlo y que los productos del tratamiento penetren mejor.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien hace un tratamiento capilar y quiere potenciarlo. Lo definimos en la valoración.',
      },
    ],
    care: CARE_NEEDLES,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'exosomas',
    name: 'Exosomas',
    accent: 'Exosomas',
    group: 'Otros procedimientos',
    summary: 'Ayudan a regenerar la piel y mejorar su calidad.',
    about: [
      {
        title: 'Qué es',
        text: 'Los exosomas son partículas que ayudan a la comunicación entre células. Se aplican en la piel para apoyar su regeneración.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mejorar la calidad de su piel o complementar otros tratamientos.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'nctf',
    name: 'NCTF',
    accent: 'NCTF',
    group: 'Otros procedimientos',
    summary: 'Cóctel de vitaminas y ácido hialurónico para revitalizar la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'Es una mezcla de vitaminas, minerales y ácido hialurónico que se aplica en la piel con microinyecciones.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien nota la piel apagada o deshidratada y quiere darle más luminosidad.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'enzimas',
    name: 'Enzimas',
    accent: 'Enzimas',
    group: 'Otros procedimientos',
    summary: 'Tratamiento con enzimas para zonas localizadas.',
    about: [
      {
        title: 'Qué es',
        text: 'Aplicamos enzimas en zonas puntuales del rostro o el cuerpo, según lo que se quiera tratar.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere trabajar una zona localizada. En la valoración te decimos si es el tratamiento indicado.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'pdrn',
    name: 'PDRN (esperma de salmón)',
    accent: 'PDRN',
    group: 'Otros procedimientos',
    summary: 'Estimula la reparación y la regeneración de la piel.',
    about: [
      {
        title: 'Qué es',
        text: 'El PDRN es un compuesto que se obtiene del ADN del salmón. Se aplica en la piel para estimular su reparación.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien quiere mejorar la calidad, la textura o la firmeza de su piel.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [FAQ_SESSIONS, FAQ_VALORACION],
  }),
  page({
    slug: 'radiesse-y-sculptra',
    name: 'Radiesse y Sculptra',
    accent: 'Radiesse',
    group: 'Otros procedimientos',
    summary: 'Bioestimuladores que promueven la producción de colágeno.',
    about: [
      {
        title: 'Qué es',
        text: 'Son bioestimuladores: productos que se aplican en la piel para que el cuerpo produzca más colágeno de forma gradual.',
      },
      {
        title: 'Para quién es',
        text: 'Para quien nota pérdida de firmeza o de volumen y quiere un resultado progresivo.',
      },
    ],
    care: CARE_INJECTABLE,
    faqs: [
      {
        question: '¿Cuándo se ven los resultados?',
        answer: 'El colágeno se forma con el tiempo, por eso los cambios se notan de forma gradual.',
      },
      FAQ_VALORACION,
    ],
  }),
];

export function servicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}

export function servicePageByName(name: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.name === name);
}
