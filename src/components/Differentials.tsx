import React from 'react';
import { Heart, TrendingUp, Smartphone, Globe, Target, MapPin } from 'lucide-react';

const Differentials = () => {
  const differentials = [
    {
      icon: Heart,
      title: "Acolhimento",
      description: "Ambiente acolhedor e seguro para o desenvolvimento integral"
    },
    {
      icon: TrendingUp,
      title: "Resultados comprovados",
      description: "34 anos de excelência em aprovações e formação de qualidade"
    },
    {
      icon: Smartphone,
      title: "Plataforma COC",
      description: "Tecnologia educacional avançada com conteúdo interativo"
    },
    {
      icon: Globe,
      title: "Inglês diário",
      description: "Imersão na língua inglesa com certificações internacionais"
    },
    {
      icon: Target,
      title: "Simulados ENEM",
      description: "Preparação intensiva com simulados regulares e análise de desempenho"
    },
    {
      icon: MapPin,
      title: "Aulas de Campo",
      description: "Experiências educativas fora da sala de aula para aprendizado vivencial"
    }
  ];

  return (
    <section className="py-20 bg-gray-50" id="diferenciais">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Nossos <span className="text-amber-500">Diferenciais</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça o que torna o CEFAM-COC uma escola única e especial para o desenvolvimento do seu filho.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((differential, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-amber-100 hover:border-amber-200"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-2xl flex items-center justify-center mb-6">
                <differential.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">{differential.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{differential.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;