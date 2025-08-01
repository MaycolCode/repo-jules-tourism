import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Turismo Agency',
  description: 'Artículos, guías y consejos de viaje de nuestros expertos.',
};

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-4">Nuestro Blog de Viajes</h1>
      <p className="text-lg text-gray-600 max-w-2xl">Muy pronto encontrarás aquí artículos, guías de viaje y consejos de nuestros expertos para ayudarte a planificar tu próxima aventura.</p>
    </div>
  );
}
