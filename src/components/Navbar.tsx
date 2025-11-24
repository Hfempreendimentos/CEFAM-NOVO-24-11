import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    'Início', 'Sobre', 'Sistema COC', 
    'Diferenciais', 'Projetos', 'Estrutura', 'Depoimentos'
  ];

  const whatsappLink = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20sobre%20matr%C3%ADculas.';

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
    } border-b border-black/6`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="https://i.ibb.co/Wv4sVcd7/Logo.png"
              alt="Centro Educacional Favo de Mel CEFAM-COC - Logo"
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-gray-700 hover:text-amber-500 transition-colors duration-200 text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* WhatsApp Button */}
          <div className="flex items-center space-x-2">
            {/* Mobile WhatsApp Button - Always visible on mobile */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden inline-flex items-center px-3 py-2 bg-amber-400 text-gray-800 font-medium rounded-full hover:bg-yellow-600 transition-all duration-200 text-sm ml-auto"
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              Matrículas
            </a>
            
            {/* Desktop WhatsApp Button */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center px-6 py-3 bg-amber-400 text-gray-800 font-semibold rounded-full hover:bg-yellow-600 transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Matrículas abertas
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden ml-1">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-amber-500 transition-colors p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block px-3 py-2 text-gray-700 hover:text-amber-500 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-amber-400 text-gray-800 font-semibold rounded-full hover:bg-yellow-600 transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Matrículas abertas
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;