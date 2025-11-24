import React from 'react';
import { Presentation, Users2, TreePine, ArrowRight } from 'lucide-react';

const Projects = () => {
  const whatsappProject = 'https://wa.me/5573981123709?text=Ol%C3%A1%20CEFAM-COC!%20Quero%20participar%20dos%20projetos%20educacionais.';

  const projects = [
    {
      icon: Presentation,
      title: "Mostras Multidisciplinares",
      description: "Eventos que integram diferentes áreas do conhecimento, estimulando a criatividade e o trabalho colaborativo entre os estudantes."
    },
    {
      icon: Users2,
      title: "Projetos Socioeducativos",
      description: "Iniciativas que conectam o aprendizado com a responsabilidade social, desenvolvendo cidadãos conscientes e engajados."
    },
    {
      icon: TreePine,
      title: "Aulas de Campo",
      description: "Experiências educativas em ambientes externos que complementam o aprendizado teórico com vivências práticas e significativas."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-amber-700 to-yellow-800 relative overflow-hidden" id="projetos">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">
            Projetos que <span className="text-amber-200">educam</span>
          </h2>
          <p className="text-xl text-amber-100 max-w-3xl mx-auto">
            Experiências educativas que vão além da sala de aula, proporcionando aprendizado significativo e desenvolvimento integral.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <project.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
              <p className="text-amber-100 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href={whatsappProject}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-white text-amber-700 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Quero participar
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;