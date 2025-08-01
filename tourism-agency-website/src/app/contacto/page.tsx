import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto - Turismo Agency',
  description: 'Ponte en contacto con nosotros para cualquier consulta o para reservar tu próximo viaje.',
};

export default function ContactoPage() {
  return (
    <div className="bg-white">
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">Contáctanos</h1>
          <p className="mt-2 text-lg text-gray-600">¿Tienes preguntas? ¿Listo para reservar? Estamos aquí para ayudarte.</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="prose lg:prose-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Información de Contacto</h2>
            <p><strong>Email:</strong> <a href="mailto:info@turismoagency.com">info@turismoagency.com</a></p>
            <p><strong>Teléfono:</strong> <a href="tel:+51987654321">+51 987 654 321</a></p>
            <p><strong>Dirección:</strong> Av. El Sol 123, Cusco, Perú</p>
            <div className="mt-8">
              {/* Placeholder for map */}
              <div className="h-80 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Mapa interactivo próximamente</p>
              </div>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un Mensaje</h2>
            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <p className="text-gray-600 text-center">Nuestro formulario de contacto con validación y captcha estará disponible aquí muy pronto.</p>
               <p className="text-gray-600 mt-4 text-center">Mientras tanto, no dudes en escribirnos un email directamente.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
