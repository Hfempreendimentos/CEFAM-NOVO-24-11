import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-2 space-y-6">
            <img 
              src="https://i.ibb.co/Wv4sVcd7/Logo.png" 
              alt="CEFAM-COC Logo" 
              className="h-12 w-auto"
            />
            <p className="text-gray-300 max-w-md leading-relaxed">
              Educação de qualidade do Infantil ao Médio, com 34 anos de tradição 
              e inovação em ensino.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/cefam_coc/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/cefam.coc.3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-amber-400">Contato</h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/5573981123709"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-300 hover:text-amber-400 transition-colors duration-200"
              >
                <Phone className="w-5 h-5" />
                <span>(73) 98112-3709</span>
              </a>
              <a
                href="mailto:Brunarezende436@gmail.com"
                className="flex items-center space-x-3 text-gray-300 hover:text-amber-400 transition-colors duration-200"
              >
                <Mail className="w-5 h-5" />
                <span>Brunarezende436@gmail.com</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>
                  Centro Educacional Favo de Mel<br />
                  Condomínio Imbuí, 41, Bairro Centro<br />
                  Pres. Tancredo Neves - BA
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-amber-400">Links Rápidos</h3>
            <div className="space-y-3">
              {['Sobre', 'Segmentos', 'Diferenciais', 'Estrutura', 'Matrículas'].map((link, index) => (
                <a
                  key={index}
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block text-gray-300 hover:text-amber-400 transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Centro Educacional Favo de Mel – CEFAM-COC. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;