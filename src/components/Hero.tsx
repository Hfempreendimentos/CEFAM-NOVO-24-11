import React from 'react';
import { Trophy, Heart, Zap, ArrowRight, Calendar } from 'lucide-react';

const Hero = () => {
  const whatsappGeneric = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20mais%20sobre%20a%20escola.';
  const whatsappVisit = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Gostaria%20de%20agendar%20uma%20visita%20para%20conhecer%20a%20escola.';

  return (
    <section className="relative overflow-hidden" id="início">
      {/* Desktop Version - mantém exatamente como está */}
      <div className="hidden sm:block min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <img
              src="https://i.ibb.co/Zp4psPyn/Banner-sess-o-1.png"
              alt="Centro Educacional Favo de Mel CEFAM-COC - Educação Infantil ao Médio em Pres. Tancredo Neves"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8 pt-8">
              {/* Content space reserved for future elements */}
            </div>
            <div className="hidden lg:block">
              {/* Placeholder for the banner image that shows in background */}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version - nova implementação */}
      <div className="sm:hidden relative w-full h-auto">
        {/* Background image para mobile */}
        <div 
          className="w-full h-0 pb-[75%] bg-center bg-no-repeat bg-contain"
          style={{
            backgroundImage: 'url(https://i.ibb.co/Zp4psPyn/Banner-sess-o-1.png)',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
      </div>
    </section>
  );
};

export default Hero;