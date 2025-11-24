import React from 'react';
import { Smartphone, Target, Globe, Heart, ArrowRight } from 'lucide-react';

const SystemCOC = () => {
  const whatsappMore = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20conhecer%20mais%20sobre%20o%20Sistema%20COC.';

  const features = [
    {
      icon: Smartphone,
      title: "Plataforma Digital",
      description: "Trilhas personalizadas de aprendizagem com conteúdo interativo e acompanhamento individualizado."
    },
    {
      icon: Target,
      title: "Projeto de Vida & Simulados",
      description: "Foco no futuro com orientação profissional e preparação intensiva para o ENEM e vestibulares."
    },
    {
      icon: Globe,
      title: "Inglês no dia a dia",
      description: "Prática constante da língua inglesa com certificações internacionais e metodologia inovadora."
    },
    {
      icon: Heart,
      title: "Apoio socioemocional",
      description: "Acolhimento integral das famílias com suporte psicopedagógico e desenvolvimento de competências emocionais."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50" id="sistema-coc">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Educação + <span className="text-amber-500">Tecnologia</span> com o COC
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O Sistema COC oferece recursos tecnológicos avançados e metodologia comprovada 
            para uma educação completa e inovadora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-amber-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href={whatsappMore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-amber-400 text-gray-800 font-semibold rounded-full hover:bg-yellow-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Conhecer mais
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default SystemCOC;