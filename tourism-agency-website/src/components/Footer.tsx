import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-between text-center md:text-left">
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h3 className="text-xl font-bold mb-2"><span className="text-teal-500">Turis</span>mo</h3>
            <p className="text-gray-400 text-sm">Tu aventura comienza aquí. Descubre los mejores destinos con nosotros.</p>
          </div>
          <div className="w-full md:w-1/3 mb-6 md:mb-0">
            <h4 className="font-semibold mb-2">Enlaces Rápidos</h4>
            <ul className="text-sm">
              <li><Link href="/nosotros"><span className="text-gray-400 hover:text-white transition-colors">Sobre Nosotros</span></Link></li>
              <li><Link href="/contacto"><span className="text-gray-400 hover:text-white transition-colors">Contacto</span></Link></li>
              <li><Link href="/faq"><span className="text-gray-400 hover:text-white transition-colors">Preguntas Frecuentes</span></Link></li>
              <li><Link href="/blog"><span className="text-gray-400 hover:text-white transition-colors">Blog</span></Link></li>
            </ul>
          </div>
          <div className="w-full md:w-1/3">
            <h4 className="font-semibold mb-2">Síguenos</h4>
            <div className="flex space-x-4 justify-center md:justify-start text-sm">
              {/* Add social media icons here */}
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Turismo Agency. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
