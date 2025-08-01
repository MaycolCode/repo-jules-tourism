import Image from 'next/image';
import Link from 'next/link';

// Mock data for destinations and tours
const popularDestinations = [
  {
    name: 'Cusco, Perú',
    description: 'El corazón del Imperio Inca, lleno de historia y cultura.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop',
    slug: 'cusco',
  },
  {
    name: 'Arequipa, Perú',
    description: 'La Ciudad Blanca, con su impresionante arquitectura colonial.',
    image: 'https://images.unsplash.com/photo-1623330472834-5cedd5483602?q=80&w=2070&auto=format&fit=crop',
    slug: 'arequipa',
  },
  {
    name: 'Iquitos, Perú',
    description: 'La puerta de entrada a la selva amazónica peruana.',
    image: 'https://images.unsplash.com/photo-1581449624531-de424c082352?q=80&w=2070&auto=format&fit=crop',
    slug: 'iquitos',
  },
];

const featuredTours = [
  {
    name: 'Camino Inca a Machu Picchu',
    duration: '4 Días / 3 Noches',
    price: 'Desde $650',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2d5d88e93?q=80&w=2070&auto=format&fit=crop',
    slug: 'camino-inca',
  },
  {
    name: 'Tour al Cañón del Colca',
    duration: '2 Días / 1 Noche',
    price: 'Desde $120',
    image: 'https://images.unsplash.com/photo-1603201499380-6446a855aff3?q=80&w=2070&auto=format&fit=crop',
    slug: 'canon-del-colca',
  },
  {
    name: 'Aventura en la Selva de Tambopata',
    duration: '3 Días / 2 Noches',
    price: 'Desde $350',
    image: 'https://images.unsplash.com/photo-1532422538166-a9a35339c114?q=80&w=2070&auto=format&fit=crop',
    slug: 'selva-tambopata',
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-white">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop"
          alt="Paisaje de montaña idílico con lago y barcos"
          fill
          className="absolute z-0 object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Tu Próxima Aventura Comienza Aquí</h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">Explora los destinos más increíbles y vive experiencias inolvidables con nuestros tours personalizados.</p>
          <Link href="/tours">
            <span className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
              Ver Tours
            </span>
          </Link>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Destinos Populares</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularDestinations.map((destination) => (
              <div key={destination.slug} className="bg-white rounded-lg shadow-xl overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
                <div className="relative h-64">
                  <Image src={destination.image} alt={destination.name} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">{destination.name}</h3>
                  <p className="text-gray-600 mb-4">{destination.description}</p>
                  <Link href={`/destinos/${destination.slug}`}>
                    <span className="text-teal-500 hover:text-teal-600 font-semibold cursor-pointer group-hover:text-teal-700 transition-colors">
                      Explorar &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Tours Recomendados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTours.map((tour) => (
              <div key={tour.slug} className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                <div className="relative h-64">
                  <Image src={tour.image} alt={tour.name} fill className="object-cover" />
                </div>
                <div className="p-6 flex flex-col">
                  <h3 className="text-xl font-bold mb-2 text-gray-800 flex-grow">{tour.name}</h3>
                  <p className="text-gray-500 mb-2 text-sm">{tour.duration}</p>
                  <p className="text-3xl font-bold text-teal-500 mb-4">{tour.price}</p>
                  <Link href={`/tours/${tour.slug}`}>
                    <span className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-4 rounded-lg w-full block text-center transition-colors duration-300 cursor-pointer">
                      Ver Detalles
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
