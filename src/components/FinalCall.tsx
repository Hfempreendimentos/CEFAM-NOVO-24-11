import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';

const FinalCall = () => {
  const whatsappContact = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Gostaria%20de%20agendar%20uma%20visita%20e%20tirar%20d%C3%BAvidas.';

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/8613310/pexels-photo-8613310.jpeg?auto=compress&cs=tinysrgb&w=1600&h=800&dpr=1"
          alt="Crianças sorrindo"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 via-amber-800/70 to-yellow-700/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Faça parte da nossa
            <br />
            <span className="text-amber-200">família educacional</span>
          </h2>
          
          <p className="text-xl text-amber-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Venha conhecer nossa estrutura, metodologia e tudo o que torna o CEFAM-COC especial. 
            Estamos prontos para receber você e sua família.
          </p>

          <a
            href={whatsappContact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-10 py-5 bg-white text-amber-700 font-bold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
          >
            <Calendar className="w-6 h-6 mr-3" />
            Agende uma visita
            <MessageCircle className="w-6 h-6 ml-3" />
          </a>
          
          <p className="text-amber-200 mt-6 text-sm">
            Tire dúvidas pelo WhatsApp
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCall;