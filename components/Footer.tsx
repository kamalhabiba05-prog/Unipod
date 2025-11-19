import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-display text-2xl font-bold mb-4">Unipod Guinée 2025</h2>
            <p className="text-gray-400 max-w-sm mb-6">
              L'innovation au service du développement durable. Construisons ensemble une Guinée prospère pour les générations futures.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-guinee-yellow transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-guinee-yellow transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-guinee-yellow transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-guinee-yellow transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-3 text-gray-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Accueil</button></li>
              <li><button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors">Nos Projets</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">À Propos</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Légal</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; 2025 Unipod Guinée. Tous droits réservés.</p>
          <p>Conçu pour l'innovation.</p>
        </div>
      </div>
    </footer>
  );
};
