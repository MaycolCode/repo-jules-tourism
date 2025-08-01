import Image from 'next/image';
import Link from 'next/link';
import { tours } from '@/data/tours';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tours y Paquetes - Turismo Agency',
  description: 'Explora nuestra selección de tours y paquetes de aventura. Reserva tu próxima experiencia inolvidable.',
};

export default function ToursPage() {
  return (
    <div className="bg-gray-50">
      <section className="bg-gray-800 text-white py-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1966&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-4 text-center bg-gray-900 bg-opacity-50 backdrop-blur-sm py-10 rounded-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">Nuestros Tours</h1>
          <p className="mt-4 text-lg text-gray-200">Aventuras diseñadas para crear recuerdos imborrables.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {tours.map((tour) => (
              <div key={tour.slug} className="bg-white rounded-xl shadow-lg overflow-hidden group transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col">
                <div className="relative h-64">
                  <Image src={tour.image} alt={tour.name} fill className="object-cover transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{tour.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{tour.duration}</p>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">{tour.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-2xl font-bold text-teal-500">{tour.price}</p>
                    <Link href={`/tours/${tour.slug}`}>
                      <span className="text-white bg-gray-800 hover:bg-gray-900 font-semibold py-2 px-4 rounded-lg transition-colors cursor-pointer">
                        Ver Detalles
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
