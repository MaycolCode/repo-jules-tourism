import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Sobre Nosotros - Turismo Agency',
  description: 'Conoce más sobre nuestra misión, visión y el equipo detrás de Turismo Agency.',
};

export default function NosotrosPage() {
  return (
    <div className="bg-white">
      <section className="bg-gray-800 text-white py-20 text-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-4 bg-gray-900 bg-opacity-50 backdrop-blur-sm py-10 rounded-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold">Nuestra Historia</h1>
          <p className="mt-4 text-lg text-gray-200">Apasionados por los viajes, dedicados a crear experiencias únicas.</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="prose lg:prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">¿Quiénes Somos?</h2>
            <p className="text-gray-600">
              Turismo Agency nació de un amor profundo por la aventura y el deseo de compartir la belleza de nuestros destinos con el mundo. Somos un equipo de viajeros expertos, guías locales y profesionales del turismo comprometidos con ofrecerte no solo un viaje, sino una experiencia que recordarás para siempre.
            </p>
            <p className="text-gray-600">
              Nuestra misión es promover un turismo responsable y sostenible, que beneficie a las comunidades locales y preserve la riqueza cultural y natural de los lugares que visitamos. Creemos que viajar es una fuerza para el bien, y nos esforzamos por tener un impacto positivo en cada uno de nuestros tours.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1522881451255-f59ad836fdfb?q=80&w=1974&auto=format&fit=crop"
              alt="Equipo de la agencia de turismo sonriendo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
