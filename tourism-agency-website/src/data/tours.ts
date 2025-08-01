export interface Tour {
  name: string;
  slug: string;
  description: string;
  image: string;
  price: string;
  duration: string;
  itinerary: { day: number; title: string; description: string }[];
  includes: string[];
  notIncludes: string[];
  cancellationPolicy: string;
}

export const tours: Tour[] = [
  {
    name: 'Camino Inca a Machu Picchu',
    slug: 'camino-inca',
    description: 'La caminata más famosa de Sudamérica, que te lleva por antiguos senderos incas hasta la ciudadela de Machu Picchu.',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2d5d88e93?q=80&w=2070&auto=format&fit=crop',
    price: 'Desde $650',
    duration: '4 Días / 3 Noches',
    itinerary: [
      { day: 1, title: 'Cusco a Wayllabamba', description: 'Inicio de la caminata, pasando por comunidades andinas y sitios arqueológicos menores.' },
      { day: 2, title: 'Paso de la Mujer Muerta', description: 'El día más desafiante, cruzando el punto más alto del camino a 4,215 metros.' },
      { day: 3, title: 'Wiñay Wayna', description: 'Descenso a través del bosque nuboso, visitando impresionantes ruinas incas.' },
      { day: 4, title: 'Machu Picchu', description: 'Llegada a la Puerta del Sol (Inti Punku) al amanecer para una vista inolvidable de Machu Picchu, seguido de un tour guiado.' },
    ],
    includes: ['Guía profesional', 'Transporte', 'Entrada a Machu Picchu', 'Comidas durante la caminata', 'Equipo de campamento'],
    notIncludes: ['Saco de dormir', 'Propinas', 'Desayuno del primer día', 'Almuerzo y cena del último día'],
    cancellationPolicy: 'No reembolsable. Se puede cambiar la fecha con 30 días de antelación, sujeto a disponibilidad y una tarifa de penalización.',
  },
  {
    name: 'Tour al Cañón del Colca',
    slug: 'canon-del-colca',
    description: 'Descubre uno de los cañones más profundos del mundo y observa el majestuoso vuelo del cóndor andino.',
    image: 'https://images.unsplash.com/photo-1603201499380-6446a855aff3?q=80&w=2070&auto=format&fit=crop',
    price: 'Desde $120',
    duration: '2 Días / 1 Noche',
    itinerary: [
        { day: 1, title: 'Arequipa a Chivay', description: 'Viaje a través de la Reserva Nacional de Salinas y Aguada Blanca, observando vicuñas. Noche en el pueblo de Chivay.' },
        { day: 2, title: 'Cruz del Cóndor y retorno', description: 'Visita temprano al mirador de la Cruz del Cóndor para observar el vuelo de los cóndores. Retorno a Arequipa por la tarde.' },
    ],
    includes: ['Transporte turístico', 'Guía bilingüe', 'Alojamiento en Chivay'],
    notIncludes: ['Boleto turístico del Colca', 'Almuerzos y cenas', 'Entrada a los baños termales'],
    cancellationPolicy: 'Cancelación gratuita hasta 7 días antes del tour. 50% de reembolso entre 3 y 6 días antes. No hay reembolso con menos de 48 horas de antelación.',
  },
  {
    name: 'Aventura en la Selva de Tambopata',
    slug: 'selva-tambopata',
    description: 'Sumérgete en la biodiversidad de la Reserva Nacional de Tambopata, en el corazón de la Amazonía peruana.',
    image: 'https://images.unsplash.com/photo-1532422538166-a9a35339c114?q=80&w=2070&auto=format&fit=crop',
    price: 'Desde $350',
    duration: '3 Días / 2 Noches',
    itinerary: [
        { day: 1, title: 'Llegada a Puerto Maldonado', description: 'Recepción en el aeropuerto y traslado al lodge en la selva. Caminata nocturna.' },
        { day: 2, title: 'Lago Sandoval y Torre de Observación', description: 'Excursión al Lago Sandoval para observar nutrias gigantes y aves. Por la tarde, subida a una torre de dosel para vistas panorámicas.' },
        { day: 3, title: 'Collpa de Loros y retorno', description: 'Visita a una collpa para ver cientos de loros y guacamayos. Retorno a Puerto Maldonado.' },
    ],
    includes: ['Traslados', 'Alojamiento en lodge', 'Todas las comidas', 'Excursiones guiadas'],
    notIncludes: ['Vuelos aéreos', 'Bebidas alcohólicas', 'Propinas'],
    cancellationPolicy: 'Cancelación gratuita hasta 15 días antes del tour. 50% de reembolso entre 7 y 14 días antes. No hay reembolso con menos de 7 días de antelación.',
  },
];
