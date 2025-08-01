import Image from 'next/image';
import Link from 'next/link';
import { destinations } from '@/data/destinations';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Destinos - Turismo Agency',
  description: 'Explora todos nuestros destinos disponibles y encuentra tu próxima aventura.',
};

export default function DestinationsPage() {
  return (
    <div className="bg-gray-50">
      <section className="bg-gray-800 text-white py-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-4 text-center bg-gray-900 bg-opacity-50 backdrop-blur-sm py-10 rounded-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">Nuestros Destinos</h1>
          <p className="mt-4 text-lg text-gray-200">Un mundo de aventuras te espera. Elige tu próximo destino.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {destinations.map((destination) => (
              <div key={destination.slug} className="bg-white rounded-xl shadow-lg overflow-hidden group transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="relative h-64">
                  <Image src={destination.image} alt={destination.name} fill className="object-cover transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">{destination.name}</h3>
                  <p className="text-gray-600 mb-4 h-20 overflow-hidden">{destination.description}</p>
                  <Link href={`/destinos/${destination.slug}`}>
                    <span className="text-teal-500 hover:text-teal-600 font-semibold cursor-pointer group-hover:text-teal-700 transition-colors">
                      Ver Detalles &rarr;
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
