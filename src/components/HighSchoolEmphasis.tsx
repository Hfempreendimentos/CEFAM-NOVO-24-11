import React from 'react';
import { Users, Lightbulb, Smartphone, Trophy, ArrowRight } from 'lucide-react';

const HighSchoolEmphasis = () => {
  const whatsappMedio = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20mais%20sobre%20o%20Ensino%20M%C3%A9dio.';

  const highlights = [
    {
      icon: Users,
      text: "Mentorias personalizadas"
    },
    {
      icon: Lightbulb,
      text: "Projetos inovadores"
    },
    {
      icon: Smartphone,
      text: "Plataforma COC completa"
    },
    {
      icon: Trophy,
      text: "Apoio ao vestibular"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ensino Médio <span className="text-amber-100">CEFAM-COC</span>
          </h2>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-12 max-w-4xl mx-auto">
            <p className="text-xl text-white leading-relaxed">
              "No Ensino Médio CEFAM-COC, o aluno tem acompanhamento próximo, projetos multidisciplinares, 
              simulados e mentoria, sem deixar de lado a formação integral desde a Educação Infantil até o Fundamental."
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {highlights.map((highlight, index) => (
              <div key={index} className="flex items-center bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center mr-4">
                  <highlight.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-medium">{highlight.text}</span>
              </div>
            ))}
          </div>

          <a
            href={whatsappMedio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-amber-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Saber mais sobre o Ensino Médio
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HighSchoolEmphasis;