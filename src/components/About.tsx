import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

const About = () => {
  const whatsappVisit = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Gostaria%20de%20agendar%20uma%20visita%20para%20conhecer%20a%20escola.';

  return (
    <section className="py-20 bg-white" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Sobre o <span className="text-amber-500">CEFAM-COC</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Há 34 anos, o Centro Educacional Favo de Mel - CEFAM-COC tem sido referência 
                  em educação de qualidade, oferecendo um ensino que combina tradição e inovação.
                </p>
                <p>
                  Nossa parceria com o Sistema COC nos permite proporcionar uma educação 
                  moderna e tecnológica, sempre com o acolhimento e cuidado que caracterizam 
                  nossa trajetória.
                </p>
                <p>
                  Trabalhamos com dedicação para formar cidadãos preparados para o futuro, 
                  desenvolvendo não apenas conhecimento acadêmico, mas também valores 
                  humanos essenciais.
                </p>
              </div>
            </div>

            <a
              href={whatsappVisit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-amber-400 text-gray-800 font-semibold rounded-full hover:bg-yellow-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Agendar visita
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative max-w-md mx-auto">
              <img
                src="https://i.ibb.co/B5Vw53yy/IMagem-para-colocar-em-alguma-sess-o.png"
                alt="Ambientes modernos do Centro Educacional Favo de Mel CEFAM-COC"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;