
import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { ExternalLink, Tag, Plus } from 'lucide-react';

export const PortfolioSection: React.FC = () => {
  const [filter, setFilter] = useState('Tout');
  const whatsappNumber = "242056318079";
  
  const categories = ['Tout', ...Array.from(new Set(PORTFOLIO_ITEMS.map(item => item.category)))];

  const filteredItems = filter === 'Tout' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  const handleViewProject = (title: string) => {
    const text = `*DEMANDE D'INFORMATION - RÉALISATION*%0A` +
                 `--------------------------------%0A` +
                 `Projet : ${title}%0A` +
                 `--------------------------------%0A` +
                 `Bonjour New Version ! Je viens de voir votre réalisation "${title}" sur votre site et j'aimerais en savoir plus ou discuter d'un projet similaire.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="bg-slate-950 min-h-screen">
       <div className="bg-slate-900/50 py-20 px-4 text-center border-b border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] animate-blob"></div>
          <div className="relative z-10">
            <h2 className="text-sm text-cyan-400 font-black tracking-[0.3em] uppercase mb-4">Showcase</h2>
            <h1 className="text-4xl md:text-5xl font-black text-white">Nos Réalisations</h1>
            <p className="text-slate-400 mt-4 text-lg max-w-2xl mx-auto">Explorez comment nous transformons les idées en expériences numériques impactantes.</p>
          </div>
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-16 animate-slide-up">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                filter === cat 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-cyan-500/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille Galerie */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/50 hover:border-cyan-500/40 transition-all duration-700 animate-slide-up h-[400px] cursor-pointer`}
              style={{ animationDelay: `${(index % 3) * 100}ms` }}
              onClick={() => handleViewProject(item.title)}
            >
              {/* Image de fond */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Gradient de base (toujours présent pour la lisibilité) */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-40"></div>

              {/* Superposition au survol (Cyber-Luxe Overlay) */}
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 md:p-10">
                <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-black text-cyan-400 bg-cyan-400/10 px-3 py-1.5 rounded-full border border-cyan-400/20 uppercase tracking-widest flex items-center gap-2">
                      <Tag size={12} /> {item.category}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">
                    {item.title}
                  </h3>
                  
                  <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mb-6"></div>
                  
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 font-medium">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleViewProject(item.title); }}
                      className="flex items-center gap-2 text-xs font-black text-white uppercase tracking-widest hover:text-cyan-400 transition-all group/btn bg-white/5 py-2 px-4 rounded-xl border border-white/10 hover:bg-white/10"
                    >
                      Voir le projet <Plus size={16} className="group-hover/btn:rotate-90 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Titre minimaliste visible sans survol (Optionnel, pour mobile ou aperçu rapide) */}
              <div className="absolute bottom-8 left-8 right-8 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-xl font-bold text-white shadow-sm">{item.title}</h3>
                <p className="text-cyan-400 text-[10px] font-black uppercase tracking-widest mt-1">{item.category}</p>
              </div>

              {/* Floating Action (Action icon en haut à droite) */}
              <div className="absolute top-6 right-6 h-12 w-12 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                <ExternalLink size={20} />
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24 text-slate-500 italic">
            Aucune réalisation trouvée dans cette catégorie.
          </div>
        )}
      </div>
    </div>
  );
};
