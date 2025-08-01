import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reservas - Turismo Agency',
  description: 'Reserva tu próximo tour con nosotros. Proceso de reserva en línea próximamente.',
};

export default function ReservasPage() {
  return (
    <div className="container mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-4">Sistema de Reservas</h1>
      <p className="text-lg text-gray-600 max-w-2xl">Nuestro sistema de reservas en línea, con calendario de disponibilidad y pagos seguros, estará disponible muy pronto.</p>
      <p className="mt-4 text-gray-800">Por ahora, para reservar un tour, por favor contáctanos directamente a través de nuestra página de contacto.</p>
    </div>
  );
}
