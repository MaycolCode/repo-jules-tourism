import { destinations } from '@/data/destinations';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';

// This function tells Next.js which routes to pre-render at build time.
export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

// This function generates dynamic metadata for each destination page.
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const destination = destinations.find(d => d.slug === params.slug);

  if (!destination) {
    return {
      title: 'Destino no encontrado',
    }
  }

  return {
    title: `${destination.name} - Turismo Agency`,
    description: destination.description,
  }
}

export default function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const destination = destinations.find(d => d.slug === params.slug);

  if (!destination) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Hero Section with Destination Image */}
      <section className="relative h-[60vh] min-h-[400px] text-white">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end items-start h-full p-8 md:p-16">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">{destination.name}</h1>
          <p className="mt-2 text-lg md:text-xl max-w-2xl drop-shadow-md">{destination.description}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="prose lg:prose-xl max-w-none">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">Descubre {destination.name}</h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{destination.longDescription}</p>
            </article>

            {/* Gallery */}
            {destination.gallery.length > 0 && (
                <>
                    <h3 className="text-2xl font-bold text-gray-800 mt-12 mb-4">Galería de Fotos</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {destination.gallery.map((image, index) => (
                        <div key={index} className="relative h-48 rounded-lg overflow-hidden shadow-md">
                        <Image src={image} alt={`${destination.name} gallery image ${index + 1}`} fill className="object-cover" />
                        </div>
                    ))}
                    </div>
                </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky top-24 self-start">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Información Clave</h3>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-700">Clima</h4>
                <p className="text-gray-600 text-sm mt-1">{destination.climate}</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700">Actividades Populares</h4>
                <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1 text-sm">
                  {destination.activities.map((activity, index) => (
                    <li key={index}>{activity}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
                 <Link href="/reservas">
                    <span className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-lg w-full block text-center transition-colors duration-300">
                        Reservar un Tour
                    </span>
                </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
