import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Mãe do João - 8º ano",
      text: "O CEFAM-COC mudou a vida do meu filho. Ele adora ir para a escola e está sempre animado com os projetos. O acolhimento da equipe é excepcional.",
      rating: 5
    },
    {
      name: "Ana Carolina",
      role: "Ex-aluna - Formada em Medicina",
      text: "Devo muito do meu sucesso ao CEFAM-COC. A preparação para o vestibular foi excelente e os valores que aprendi me acompanham até hoje.",
      rating: 5
    },
    {
      name: "Roberto Santos",
      role: "Pai da Laura - Educação Infantil",
      text: "Nossa filha está na escola desde pequena e vemos o desenvolvimento dela a cada dia. A metodologia é incrível e o carinho com as crianças é visível.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50" id="depoimentos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            <span className="text-amber-500">Depoimentos</span> de Nossa Família
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja o que pais e alunos que confiam em nossa educação têm a dizer sobre o CEFAM-COC.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-amber-100 relative"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="flex items-center mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                <p className="text-sm text-amber-600">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;