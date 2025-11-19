import React from 'react';
import { PageRoute, Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  onNavigate: (page: PageRoute) => void;
}

const projectList: Project[] = [
  {
    title: "Tech4Guinee",
    category: "Technologie & Éducation",
    description: "Un programme complet pour promouvoir l'entrepreneuriat numérique et la formation en compétences technologiques (codage, IA, gestion de données) pour les jeunes guinéens, réduisant ainsi la fracture numérique.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Énergie Verte pour Tous",
    category: "Environnement",
    description: "Un projet ambitieux visant à installer des micro-réseaux solaires et des solutions d'énergie renouvelable à faible coût pour électrifier les zones rurales isolées, favorisant l'agriculture et l'éducation.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Santé Solidaire",
    category: "Santé Publique",
    description: "Un partenariat étroit avec les communautés locales pour améliorer l’accès aux soins de santé primaires via des cliniques mobiles et la télémédecine dans les régions sous-desservies.",
    image: "https://images.unsplash.com/photo-1576091160550-217358c7b819?auto=format&fit=crop&w=800&q=80"
  }
];

export const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
  return (
    <div className="pt-12 pb-24 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-6">Nos Initiatives pour un Avenir Durable</h1>
          <p className="text-lg text-gray-600">
            Chaque projet d'Unipod Guinée 2025 est conçu pour avoir un impact tangible et mesurable. Nous concentrons nos efforts sur l'éducation, la santé, la technologie et l'énergie.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {projectList.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
              <div className="h-48 overflow-hidden relative shrink-0">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-guinee-green uppercase tracking-wider shadow-sm">
                  {project.category}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-3 group-hover:text-guinee-green transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                <button className="flex items-center text-sm font-bold text-guinee-dark hover:text-guinee-red transition-colors mt-auto">
                  En savoir plus <ArrowUpRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-guinee-dark rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
             <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" 
                alt="Background pattern" 
                className="w-full h-full object-cover grayscale"
             />
          </div>
          <div className="absolute inset-0 bg-guinee-dark/80"></div>
          
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold mb-6">Vous souhaitez participer ?</h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Que vous soyez un investisseur, un expert technique ou un bénévole, votre contribution peut changer des vies.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => onNavigate('contact')}
                className="bg-guinee-yellow text-guinee-dark px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition-colors"
              >
                Contactez-nous
              </button>
              <button 
                onClick={() => onNavigate('projects')}
                className="border border-white/30 text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                Voir tous nos projets
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};