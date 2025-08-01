import { tours } from '@/data/tours';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';

// Generate static pages for each tour
export async function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

// Generate dynamic metadata
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tour = tours.find(t => t.slug === params.slug);
  if (!tour) {
    return {
      title: 'Tour no encontrado',
    }
  }
  return {
    title: `${tour.name} - Turismo Agency`,
    description: tour.description,
  }
}

export default function TourDetailPage({ params }: { params: { slug: string } }) {
  const tour = tours.find(t => t.slug === params.slug);

  if (!tour) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Hero Section with Tour Image */}
      <section className="relative h-[60vh] min-h-[400px] text-white">
        <Image
          src={tour.image}
          alt={tour.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end items-start h-full p-8 md:p-16">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">{tour.name}</h1>
          <p className="mt-2 text-lg md:text-xl max-w-3xl drop-shadow-md">{tour.description}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content: Itinerary */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Itinerario Detallado</h2>
            <div className="space-y-8 border-l-2 border-teal-500 pl-8">
              {tour.itinerary.map((item) => (
                <div key={item.day} className="relative pl-4">
                   <div className="absolute -left-[3.2rem] top-0 h-12 w-12 bg-teal-500 rounded-full text-white flex items-center justify-center font-bold text-lg shadow-md">
                    {item.day}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 -mt-1">Día {item.day}: {item.title}</h3>
                  <p className="mt-2 text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
             <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Política de Cancelación</h3>
                <p className="text-gray-600 text-sm">{tour.cancellationPolicy}</p>
            </div>
          </div>

          {/* Sidebar: Booking Box */}
          <aside className="lg:sticky top-24 self-start">
            <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
              <p className="text-4xl font-extrabold text-teal-500 mb-2">{tour.price}</p>
              <p className="text-gray-600 mb-6 font-semibold">Duración: {tour.duration}</p>
              <Link href="/reservas">
                <span className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-4 px-4 rounded-lg w-full block text-center transition-colors duration-300 text-lg">
                  Reservar Ahora
                </span>
              </Link>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">¿Qué incluye?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {tour.includes.map((item, index) => <li key={index} className="flex items-start"><span className="text-green-500 mr-2">✔</span>{item}</li>)}
              </ul>
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">¿Qué no incluye?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                {tour.notIncludes.map((item, index) => <li key={index} className="flex items-start"><span className="text-red-500 mr-2">✖</span>{item}</li>)}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
