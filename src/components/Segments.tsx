import React from 'react';
import { Baby, BookOpen, GraduationCap, ArrowRight } from 'lucide-react';

const Segments = () => {
  const whatsappInfantil = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20mais%20sobre%20a%20Educa%C3%A7%C3%A3o%20Infantil.';
  const whatsappFundamental = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20mais%20sobre%20o%20Ensino%20Fundamental.';
  const whatsappMedio = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20saber%20mais%20sobre%20o%20Ensino%20M%C3%A9dio.';

  const segments = [
    {
      icon: Baby,
      title: "Educação Infantil",
      description: "Brincar, explorar e aprender em um ambiente seguro e estimulante, desenvolvendo as primeiras competências e o amor pelo conhecimento.",
      gradient: "from-amber-400 to-yellow-500",
      whatsapp: whatsappInfantil
    },
    {
      icon: BookOpen,
      title: "Ensino Fundamental",
      description: "Base sólida para o futuro com metodologia inovadora, tecnologia integrada e acompanhamento individualizado do desenvolvimento.",
      gradient: "from-yellow-500 to-amber-600",
      whatsapp: whatsappFundamental
    },
    {
      icon: GraduationCap,
      title: "Ensino Médio",
      description: "Aprofundamento acadêmico, projetos multidisciplinares e preparação intensiva para vestibulares e ENEM com mentoria especializada.",
      gradient: "from-amber-600 to-yellow-700",
      whatsapp: whatsappMedio
    }
  ];

  return (
    <section className="py-20 bg-white" id="segmentos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Cuidando de cada etapa do <span className="text-amber-500">aprendizado</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Da Educação Infantil ao Ensino Médio, oferecemos uma jornada educacional completa e personalizada.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {segments.map((segment, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
            >
              <div className={`bg-gradient-to-br ${segment.gradient} p-8 text-center`}>
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <segment.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{segment.title}</h3>
              </div>
              
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-8">{segment.description}</p>
                
                <a
                  href={segment.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-amber-400 text-gray-800 font-semibold rounded-full hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105"
                >
                  Quero saber mais
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Segments;