export interface Destination {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  climate: string;
  activities: string[];
  relatedTours: string[]; // slugs of related tours
}

export const destinations: Destination[] = [
  {
    name: 'Cusco, Perú',
    slug: 'cusco',
    description: 'El corazón del Imperio Inca, lleno de historia y cultura.',
    longDescription: 'Cusco, una ciudad en los Andes peruanos, fue una vez la capital del Imperio Inca y ahora es conocida por sus restos arqueológicos y la arquitectura colonial española. La Plaza de Armas es el centro de la ciudad antigua, con galerías, balcones de madera tallada y ruinas de murallas incas. El convento de Santo Domingo, de estilo barroco, fue construido sobre el Templo del Sol Inca (Qorikancha) y tiene restos arqueológicos de la cantería inca.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1609621667189-b827e0251963?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587595439994-59b03fe6635d?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1574276525209-e9a35f739750?q=80&w=2070&auto=format&fit=crop',
    ],
    climate: 'Templado con dos estaciones definidas: una seca (de abril a octubre) y una lluviosa (de noviembre a marzo). Las temperaturas promedio varían entre 14°C y 16°C.',
    activities: ['Visita a Machu Picchu', 'Exploración del Valle Sagrado', 'City Tour en Cusco', 'Trekking a la Montaña de 7 Colores'],
    relatedTours: ['camino-inca', 'salkantay-trek'],
  },
  {
    name: 'Arequipa, Perú',
    slug: 'arequipa',
    description: 'La Ciudad Blanca, con su impresionante arquitectura colonial.',
    longDescription: 'Arequipa es la segunda ciudad más grande de Perú y es famosa por su impresionante centro histórico, declarado Patrimonio de la Humanidad por la UNESCO. Construida en gran parte con sillar, una piedra volcánica blanca, la ciudad brilla bajo el sol andino. Está flanqueada por tres volcanes, incluido el majestuoso Misti.',
    image: 'https://images.unsplash.com/photo-1623330472834-5cedd5483602?q=80&w=2070&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1596401412039-940e2a3b210c?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1603201499380-6446a855aff3?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1570044642347-327c33659c3a?q=80&w=2070&auto=format&fit=crop',
    ],
    climate: 'Seco y templado durante todo el año, con una temperatura promedio de 20°C. Es conocido como la "Ciudad de la Eterna Primavera".',
    activities: ['Visita al Monasterio de Santa Catalina', 'Excursión al Cañón del Colca', 'Ruta del Sillar', 'Gastronomía local'],
    relatedTours: ['canon-del-colca'],
  },
  {
    name: 'Iquitos, Perú',
    slug: 'iquitos',
    description: 'La puerta de entrada a la selva amazónica peruana.',
    longDescription: 'Iquitos es la ciudad más grande del mundo a la que no se puede llegar por carretera, solo por vía fluvial o aérea. Es la base para las exploraciones de la selva amazónica del norte. En el centro de la ciudad se encuentra el barrio de Belén, con sus casas de madera sobre pilotes que se elevan sobre el río Itaya.',
    image: 'https://images.unsplash.com/photo-1581449624531-de424c082352?q=80&w=2070&auto=format&fit=crop',
    gallery: [
        'https://images.unsplash.com/photo-1559523163-5324c8038933?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1542057335-39719d3637e2?q=80&w=2070&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?q=80&w=2070&auto=format&fit=crop',
    ],
    climate: 'Cálido y húmedo durante todo el año. La temperatura promedio es de 30°C a 32°C. La temporada de lluvias es de noviembre a mayo.',
    activities: ['Navegación por el río Amazonas', 'Visita a la Isla de los Monos', 'Caminatas nocturnas por la selva', 'Observación de delfines rosados'],
    relatedTours: ['selva-tambopata'],
  },
    {
    name: 'Lima, Perú',
    slug: 'lima',
    description: 'La capital gastronómica de América Latina.',
    longDescription: 'Lima, la capital de Perú, es una bulliciosa metrópolis y una de las ciudades más grandes de Sudamérica. Se encuentra en la árida costa del Pacífico del país. A pesar de su apariencia desértica, tiene un elegante centro colonial y es un aclamado centro culinario.',
    image: 'https://images.unsplash.com/photo-1577985051132-b047c38367a7?q=80&w=2070&auto=format&fit=crop',
    gallery: [],
    climate: 'Clima templado y desértico. Los inviernos (junio-octubre) son frescos y nublados, mientras que los veranos (diciembre-abril) son cálidos y húmedos.',
    activities: ['Tour gastronómico', 'Visita al centro histórico', 'Paseo por Miraflores', 'Visita al Museo Larco'],
    relatedTours: [],
  },
];
