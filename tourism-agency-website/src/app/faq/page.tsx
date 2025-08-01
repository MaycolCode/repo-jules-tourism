import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes (FAQ) - Turismo Agency',
  description: 'Encuentra respuestas a las preguntas más comunes sobre nuestros tours y servicios.',
};

const faqs = [
  {
    question: '¿Qué debo llevar a los tours de caminata?',
    answer: 'Recomendamos llevar ropa cómoda en capas, zapatos de trekking resistentes, protector solar, sombrero, una botella de agua reutilizable y una mochila pequeña. Para tours de varios días, se proporcionará una lista de empaque detallada al momento de la reserva.'
  },
  {
    question: '¿Cómo es el proceso de reserva?',
    answer: 'Actualmente, las reservas se realizan a través de nuestra página de contacto. En breve, implementaremos un sistema de reservas en línea donde podrás ver la disponibilidad y pagar de forma segura con tarjeta de crédito o PayPal.'
  },
  {
    question: '¿Ofrecen tours personalizados?',
    answer: '¡Sí! Nos especializamos en crear experiencias a medida. Contáctanos con tus ideas y nuestro equipo de expertos trabajará contigo para diseñar el viaje de tus sueños.'
  },
  {
    question: '¿Cuál es su política de cancelación?',
    answer: 'La política de cancelación varía según el tour. Puedes encontrar la política específica en la página de detalle de cada tour. Generalmente, ofrecemos más flexibilidad para cancelaciones realizadas con mayor antelación.'
  }
];

export default function FaqPage() {
  return (
    <div className="bg-white">
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold">Preguntas Frecuentes</h1>
          <p className="mt-2 text-lg text-gray-600">Respuestas a tus dudas más comunes.</p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 max-w-3xl">
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b pb-6">
              <details className="group">
                <summary className="flex justify-between items-center font-semibold cursor-pointer text-xl text-gray-800">
                  <span>{faq.question}</span>
                  <span className="group-open:rotate-180 transition-transform duration-300">&darr;</span>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.answer}</p>
              </details>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
