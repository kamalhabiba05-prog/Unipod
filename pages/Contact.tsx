import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">Contactez-nous</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Vous avez des questions ou souhaitez rejoindre nos efforts ? N'hésitez pas à nous contacter pour en savoir plus sur nos programmes ou pour toute collaboration future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Contact Info */}
          <div className="bg-guinee-dark text-white p-10 md:p-16 flex flex-col justify-center relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-guinee-green rounded-full filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-guinee-red rounded-full filter blur-3xl opacity-20 -translate-x-1/2 translate-y-1/2"></div>
            
            <h3 className="font-display text-2xl font-bold mb-8 relative z-10">Informations</h3>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-start gap-4">
                <MapPin className="text-guinee-yellow shrink-0" />
                <p className="text-gray-300">Immeuble Unipod, Commune de Kaloum, Conakry, Guinée</p>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-guinee-yellow shrink-0" />
                <p className="text-gray-300">+224 600 00 00 00</p>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-guinee-yellow shrink-0" />
                <p className="text-gray-300">contact@unipod-guinee2025.org</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-guinee-green focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-guinee-green focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-guinee-green focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white"
                  value={formState.message}
                  onChange={e => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all ${
                  submitted ? 'bg-green-600' : 'bg-guinee-dark hover:bg-gray-900'
                }`}
              >
                {submitted ? 'Message Envoyé !' : (
                  <>
                    Envoyer le message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
