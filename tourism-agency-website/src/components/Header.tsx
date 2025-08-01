import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/destinos', label: 'Destinos' },
  { href: '/tours', label: 'Tours' },
  { href: '/reservas', label: 'Reservas' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'Preguntas Frecuentes' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-gray-800">
            <Link href="/">
              <span className="text-teal-500">Turis</span>mo
            </Link>
          </div>
          <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className="text-gray-600 hover:text-teal-500 transition-colors duration-300 font-medium">{link.label}</span>
              </Link>
            ))}
          </nav>
          <div className="hidden md:flex items-center space-x-2">
             <button className="px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-md hover:bg-teal-600 transition-colors">
              Reserva Ahora
            </button>
          </div>
          <div className="md:hidden">
            {/* Mobile menu button will go here */}
            <button className="text-gray-600 hover:text-teal-500 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
