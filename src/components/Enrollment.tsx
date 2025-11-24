import React from 'react';
import { GraduationCap, MessageCircle, Calendar, ArrowRight } from 'lucide-react';

const Enrollment = () => {
  const whatsappEnroll = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20falar%20sobre%20matr%C3%ADcula%20para%202025.';
  const whatsappVisit = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Gostaria%20de%20agendar%20uma%20visita%20para%20conhecer%20a%20escola.';

  return (
    <section className="py-20 bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-400 relative overflow-hidden" id="matrículas-abertas">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
            <GraduationCap className="w-6 h-6 text-white mr-3" />
            <span className="text-white font-semibold">2025</span>
          </div>
          
          <h2 className="text-5xl font-bold text-white mb-6">
            Matrículas <span className="text-amber-100">Abertas</span>
          </h2>
          
          <p className="text-2xl text-amber-100 max-w-4xl mx-auto leading-relaxed">
            Da Educação Infantil ao Ensino Médio, sempre com acolhimento e excelência.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-lg mx-auto">
          <a
            href={whatsappEnroll}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center px-8 py-4 bg-white text-amber-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Falar sobre Matrícula
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
          
          <a
            href={whatsappVisit}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-300 border-2 border-white/30"
          >
            <Calendar className="w-5 h-5 mr-2" />
            Agendar visita
          </a>
        </div>
      </div>
    </section>
  );
};

export default Enrollment;