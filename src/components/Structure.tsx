import React from 'react';

const Structure = () => {
  const structureImages = [
    "https://i.ibb.co/Ps92BbwT/Whats-App-Image-2025-11-12-at-12-16-37.jpg",
    "https://i.ibb.co/HDF1V2sV/2.png",
    "https://i.ibb.co/5gh4488G/3.png",
    "https://i.ibb.co/99XfLJcC/4.png",
    "https://i.ibb.co/cSw1G5fZ/5.png",
    "https://i.ibb.co/Rk94sgxP/6.png"
  ];

  return (
    <section className="py-20 bg-white" id="estrutura">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Nossa <span className="text-amber-500">Estrutura</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ambientes modernos e equipados para proporcionar a melhor experiência educacional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {structureImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Hexagonal effect with clip-path */}
              <div className="relative w-full h-80">
                <img
                  src={image}
                  alt={`Estrutura CEFAM-COC ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Structure;