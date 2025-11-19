import React from 'react';
import { PageRoute } from '../types';
import { ArrowRight, Zap, Users, Leaf, Lightbulb, TrendingUp, HandHeart } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageRoute) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <div className="relative bg-guinee-dark overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://guinee.un.org/sites/default/files/styles/featured_image/public/2025-08/OK.jpg?itok=iExf0Kih" 
            alt="Unipod Guinée Innovation" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-guinee-dark/95 via-guinee-dark/85 to-guinee-dark/40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="lg:w-2/3">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              L'Innovation au Service du <span className="text-transparent bg-clip-text bg-gradient-to-r from-guinee-yellow to-guinee-green">Développement Durable</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
              Bienvenue sur le site officiel d'Unipod Guinée 2025. Ensemble, construisons une Guinée prospère, connectée et innovante. Nous transformons les défis actuels en opportunités pour les générations futures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => onNavigate('projects')}
                className="px-8 py-4 bg-guinee-green hover:bg-green-700 text-white font-bold rounded-full transition-all shadow-lg shadow-green-900/20 flex items-center justify-center gap-2"
              >
                Découvrez nos initiatives
                <ArrowRight size={20} />
              </button>
              <button 
                onClick={() => onNavigate('partners')}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 transition-all flex items-center justify-center"
              >
                Devenir partenaire
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">Nos Objectifs</h2>
            <div className="w-20 h-1 bg-guinee-yellow mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-guinee-red hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6 text-guinee-red">
                <Lightbulb size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation Technologique</h3>
              <p className="text-gray-600 leading-relaxed">
                Nous soutenons les projets locaux qui intègrent les nouvelles technologies pour répondre aux besoins réels de la Guinée.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-guinee-green hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-guinee-green">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Croissance Durable</h3>
              <p className="text-gray-600 leading-relaxed">
                Mise en place de solutions qui respectent l’environnement tout en stimulant l'économie locale et nationale.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-guinee-yellow hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6 text-yellow-700">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Renforcer les Communautés</h3>
              <p className="text-gray-600 leading-relaxed">
                Promouvoir l'inclusion sociale, l'accès à l'éducation, à la santé et aux opportunités professionnelles pour tous.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                alt="Collaboration et Travail d'équipe" 
                className="rounded-2xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform duration-500 object-cover h-full w-full"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Nos Valeurs Fondamentales
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-guinee-dark rounded-full flex items-center justify-center text-white">
                    <HandHeart size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Collaboration</h4>
                    <p className="text-gray-600">Nous croyons en la force des partenariats locaux et internationaux pour atteindre des objectifs ambitieux.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-guinee-green rounded-full flex items-center justify-center text-white">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Durabilité</h4>
                    <p className="text-gray-600">Nous travaillons sans relâche pour un avenir plus vert, plus propre et plus responsable.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-guinee-red rounded-full flex items-center justify-center text-white">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Innovation Sociale</h4>
                    <p className="text-gray-600">Nous plaçons l'humain au cœur de notre stratégie, en misant sur des solutions créatives pour améliorer le quotidien.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <button 
                  onClick={() => onNavigate('contact')}
                  className="text-guinee-green font-bold border-b-2 border-guinee-green hover:text-green-800 transition-colors pb-1"
                >
                  Rejoignez-nous dans cette aventure &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Footer Section */}
      <div className="bg-gradient-to-br from-guinee-green to-teal-700 py-16">
        <div className="max-w-5xl mx-auto px-4 text-center text-white">
          <h2 className="font-display text-3xl font-bold mb-6">Prêt à faire la différence ?</h2>
          <p className="text-xl text-green-50 mb-8">Découvrez nos projets en cours et rejoignez-nous vers un avenir meilleur.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => onNavigate('projects')} className="bg-white text-guinee-green px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
              Voir les projets
            </button>
            <button onClick={() => onNavigate('contact')} className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
              Faire un don
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};