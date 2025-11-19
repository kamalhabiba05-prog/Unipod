import React from 'react';
import { PageRoute } from '../types';

interface AboutProps {
  onNavigate: (page: PageRoute) => void;
}

export const About: React.FC<AboutProps> = () => {
  return (
    <div className="animate-fadeIn">
      {/* Header Image */}
      <div className="h-80 w-full relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80" 
          alt="Équipe Unipod en réunion" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-guinee-green/90 mix-blend-multiply"></div>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white text-center drop-shadow-md">Qui Sommes-Nous ?</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Intro */}
        <div className="prose prose-lg text-gray-600 mb-16">
          <p className="lead text-xl md:text-2xl text-gray-900 font-medium mb-6">
            Unipod Guinée 2025 est une initiative fondée par des acteurs locaux et internationaux engagés dans la transformation positive de la Guinée.
          </p>
          <p>
            Notre équipe est composée d'experts passionnés dans divers domaines : technologie de pointe, développement durable, gestion de projets complexes et politiques publiques. Cette diversité nous permet d'aborder les défis sous plusieurs angles pour créer des solutions holistiques.
          </p>
        </div>

        {/* Mission Card */}
        <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 p-8 md:p-12 rounded-3xl shadow-xl mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-guinee-yellow rounded-full filter blur-3xl opacity-10 translate-x-1/2 -translate-y-1/2"></div>
          
          <h2 className="font-display text-3xl font-bold text-guinee-dark mb-6 relative z-10">Notre Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6 relative z-10">
            Notre mission est de promouvoir une Guinée <strong>connectée, innovante et durable</strong> à travers des projets qui respectent les spécificités locales tout en étant porteurs de solutions globales.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed relative z-10">
            Nous croyons fermement que la Guinée, riche de son potentiel humain et naturel, peut devenir un modèle de croissance inclusive en Afrique de l'Ouest.
          </p>
        </div>

        {/* Partners Teaser */}
        <div className="border-t border-gray-200 pt-16 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">Une Approche Collaborative</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nous collaborons avec des entreprises, des ONG, des institutions gouvernementales et des donateurs pour concrétiser nos projets. Ensemble, nous pouvons aller plus loin.
          </p>
        </div>
      </div>
    </div>
  );
};