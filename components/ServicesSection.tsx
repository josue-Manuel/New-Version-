
import React from 'react';
import { SERVICES } from '../constants';
import { Monitor, ArrowRight, GraduationCap, FileText, Palette, BookOpen, ShoppingBag, School, Share2, Wrench, Globe, Sparkles, Code2, Database, Layout, Smartphone, ShoppingCart, Server, Zap, Image, MessageCircle } from 'lucide-react';

interface ServicesSectionProps {
  onServiceClick?: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onServiceClick }) => {
  const iconSize = 32;

  const serviceThemes: Record<string, { color: string, glow: string, bg: string }> = {
    'graduation-cap': { color: 'text-cyan-400', glow: 'shadow-cyan-500/20', bg: 'bg-cyan-500/10' },
    'file-text': { color: 'text-blue-400', glow: 'shadow-blue-500/20', bg: 'bg-blue-500/10' },
    'palette': { color: 'text-fuchsia-400', glow: 'shadow-fuchsia-500/20', bg: 'bg-fuchsia-500/10' },
    'book-open': { color: 'text-amber-400', glow: 'shadow-amber-500/20', bg: 'bg-amber-500/10' },
    'shopping-bag': { color: 'text-indigo-400', glow: 'shadow-indigo-500/20', bg: 'bg-indigo-500/10' },
    'school': { color: 'text-sky-400', glow: 'shadow-sky-500/20', bg: 'bg-sky-500/10' },
    'share-2': { color: 'text-violet-400', glow: 'shadow-violet-500/20', bg: 'bg-violet-500/10' },
    'wrench': { color: 'text-rose-400', glow: 'shadow-rose-500/20', bg: 'bg-rose-500/10' },
    'globe': { color: 'text-emerald-400', glow: 'shadow-emerald-500/20', bg: 'bg-emerald-500/10' },
    'sparkles': { color: 'text-yellow-400', glow: 'shadow-yellow-500/20', bg: 'bg-yellow-500/10' },
  };

  const getIcon = (iconName: string, theme: any) => {
    switch (iconName) {
      case 'graduation-cap': return <GraduationCap size={iconSize} className={theme.color} />;
      case 'file-text': return <FileText size={iconSize} className={theme.color} />;
      case 'palette': return <Palette size={iconSize} className={theme.color} />;
      case 'book-open': return <BookOpen size={iconSize} className={theme.color} />;
      case 'shopping-bag': return <ShoppingBag size={iconSize} className={theme.color} />;
      case 'school': return <School size={iconSize} className={theme.color} />;
      case 'share-2': return <Share2 size={iconSize} className={theme.color} />;
      case 'wrench': return <Wrench size={iconSize} className={theme.color} />;
      case 'globe': return <Globe size={iconSize} className={theme.color} />;
      case 'sparkles': return <Sparkles size={iconSize} className={theme.color} />;
      default: return <Monitor size={iconSize} className={theme.color} />;
    }
  };

  return (
    <div className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-sm text-cyan-400 font-black tracking-[0.3em] uppercase mb-4">Expertise Digitale</h2>
          <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Des Solutions <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Sans Limites</span>
          </p>
          <p className="mt-6 max-w-2xl text-lg text-slate-400 mx-auto">
            Nous combinons créativité et technologie pour vous offrir les meilleurs services du marché congolais.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const theme = serviceThemes[service.icon] || { color: 'text-slate-400', glow: 'shadow-slate-500/10', bg: 'bg-slate-500/5' };
            
            return (
              <div 
                key={service.id} 
                className={`group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl transition-all duration-500 hover:border-cyan-500/30 hover:-translate-y-2 hover:shadow-2xl ${theme.glow} animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${theme.bg} mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  {getIcon(service.icon, theme)}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-8 h-20 line-clamp-4">
                  {service.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                  <span className="text-[10px] font-black text-cyan-500/60 uppercase tracking-widest flex items-center gap-1.5">
                    <MessageCircle size={12} /> Prix sur devis
                  </span>
                  <button 
                    onClick={() => onServiceClick && onServiceClick(service.title)}
                    className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-cyan-500 hover:text-slate-950 transition-all"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Web Dev Highlight */}
        <div className="mt-24 relative rounded-[2rem] overflow-hidden bg-slate-900 border border-slate-800 p-8 md:p-16 animate-slide-up delay-500">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/10 to-transparent"></div>
           
           <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase mb-6">
                    <Code2 size={14} /> Pôle Développement Web
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black text-white mb-6">Propulsez votre <span className="text-cyan-400">Entreprise</span> en ligne</h3>
                 <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                    De la vitrine au e-commerce complexe, nous créons des expériences numériques qui convertissent vos visiteurs en clients.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <button 
                       onClick={() => onServiceClick && onServiceClick('Site Web Sur Mesure')}
                       className="px-8 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                    >
                       Demander un tarif
                    </button>
                    <div className="flex items-center gap-4 text-slate-500 text-sm font-medium">
                       <Zap size={20} className="text-yellow-400" /> Étude de projet gratuite
                    </div>
                 </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: 'E-commerce', icon: <ShoppingCart size={24} /> },
                   { label: 'Portfolio', icon: <Image size={24} /> },
                   { label: 'SaaS / App', icon: <Database size={24} /> },
                   { label: 'SEO Opti', icon: <Globe size={24} /> },
                 ].map((item, i) => (
                   <div key={i} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 hover:border-cyan-500/40 transition-all group">
                      <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                      <p className="text-white font-bold">{item.label}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
