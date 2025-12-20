
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { ViewState } from '../types';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl bg-white p-1.5 shadow-2xl ring-1 ring-gray-800">
                <img 
                  src="logo.png" 
                  alt="New Version Logo" 
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1633409361618-c73427e4e206?auto=format&fit=crop&q=80&w=200";
                  }}
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-2xl font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-blue-400 to-green-500 uppercase">
                  NEW VERSION
                </h3>
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.25em] mt-1.5">
                  Digital Services
                </span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              L'alliance parfaite entre le digital et le style. Nous transformons vos compétences et votre image pour une version augmentée de vous-même.
            </p>
            <div className="flex space-x-3">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-xl bg-gray-900 flex items-center justify-center text-gray-400 hover:bg-gradient-to-br hover:from-blue-600 hover:to-green-600 hover:text-white transition-all duration-300 shadow-lg border border-gray-800">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-green-500 rounded-full"></span>
              Explorer
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'Accueil', view: ViewState.HOME },
                { name: 'Nos Services', view: ViewState.SERVICES },
                { name: 'Réalisations', view: ViewState.PORTFOLIO },
                { name: 'Boutique Mode', view: ViewState.SHOP },
                { name: 'À Propos', view: ViewState.ABOUT }
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => onNavigate(link.view)} 
                    className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group text-sm font-medium"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /> 
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded-full"></span>
              Expertises
            </h4>
            <ul className="space-y-4 text-sm text-gray-400 font-medium">
              <li className="hover:text-gray-200 transition-colors">Développement Web Fullstack</li>
              <li className="hover:text-gray-200 transition-colors">Marketing & Com Digitale</li>
              <li className="hover:text-gray-200 transition-colors">Design Graphique & Branding</li>
              <li className="hover:text-gray-200 transition-colors">Formation & E-learning</li>
              <li className="hover:text-gray-200 transition-colors">Maintenance & Support Tech</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-blue-600 to-blue-400 rounded-full"></span>
              Nous trouver
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-gray-400 group">
                <div className="p-2.5 rounded-lg bg-blue-900/20 text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <MapPin size={18} />
                </div>
                <span className="text-sm">Brazzaville & Pointe-Noire,<br />République du Congo</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400 group">
                <div className="p-2.5 rounded-lg bg-green-900/20 text-green-400 border border-green-500/20 group-hover:bg-green-600 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <span className="text-sm font-bold">+242 05 631 80 79</span>
              </li>
              <li className="flex items-center gap-4 text-gray-400 group">
                <div className="p-2.5 rounded-lg bg-gray-800 text-gray-400 border border-gray-700 group-hover:bg-gray-700 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <span className="text-sm">contact@newversion.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p className="font-medium uppercase tracking-widest">© {new Date().getFullYear()} NEW VERSION. UPGRADE YOUR LIFE.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Conditions</a>
            <a href="#" className="hover:text-white transition-colors underline-offset-4 hover:underline">Légal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
