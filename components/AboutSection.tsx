
import React from 'react';
import { Target, Heart, Award, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Hero Section */}
      <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/50 border-b border-slate-800 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-sm text-cyan-400 font-black tracking-[0.3em] uppercase mb-4">Notre ADN</h2>
          <p className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Qui est <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">New Version</span> ?
          </p>
          <p className="mt-8 max-w-3xl text-lg sm:text-xl text-slate-400 mx-auto leading-relaxed">
            Nous sommes une entreprise hybride innovante qui brise les barrières entre le monde numérique et l'univers de la mode. 
            Notre conviction : votre réussite professionnelle et votre style personnel sont indissociables.
          </p>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="animate-slide-up">
            <h3 className="text-3xl font-black text-white mb-6">Notre Mission</h3>
            <div className="prose prose-invert text-slate-400 text-lg leading-relaxed">
              <p className="mb-6">
                Chez <strong>New Version</strong>, nous croyons en la mise à niveau constante de soi ("Upgrade Yourself"). 
                C'est pourquoi nous avons créé un écosystème unique regroupant 8 pôles d'expertise.
              </p>
              <p className="mb-6">
                D'un côté, nous propulsons votre carrière et votre business grâce à nos <strong>formations de pointe</strong>, 
                notre expertise en <strong>marketing digital</strong> et nos services de <strong>création graphique</strong>.
              </p>
              <p>
                De l'autre, nous soignons votre image avec une sélection exclusive de <strong>vêtements et accessoires</strong>. 
                Car être bien dans ses compétences, c'est bien, mais être bien dans son style, c'est mieux.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-cyan-500/30 transition-all">
                <div className="text-cyan-400 mb-4"><Target size={30} /></div>
                <div className="text-3xl font-black text-white">8+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Pôles d'expertise</div>
              </div>
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-indigo-500/30 transition-all">
                <div className="text-indigo-400 mb-4"><Users size={30} /></div>
                <div className="text-3xl font-black text-white">98%</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Satisfaction Client</div>
              </div>
            </div>
          </div>
          
          <div className="relative group animate-slide-up delay-200">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-indigo-500/20 rounded-[3rem] transform rotate-3 group-hover:rotate-6 transition-transform duration-700"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
              alt="Équipe New Version" 
              className="relative rounded-[3rem] shadow-2xl border border-slate-800 w-full object-cover h-[600px] transform transition-transform duration-700 group-hover:scale-[1.02]"
            />
            
            <div className="absolute top-8 left-8 bg-slate-950/80 backdrop-blur-md px-6 py-2 rounded-2xl border border-white/10 shadow-xl">
                <span className="text-cyan-400 font-black text-xs tracking-widest uppercase">Pionniers du Futur</span>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-32">
          <h3 className="text-3xl font-black text-white text-center mb-16">Pourquoi nous choisir ?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                icon: <Award size={32} />, 
                title: "Excellence", 
                desc: "Que ce soit pour une réparation informatique ou la vente d'une montre, nous visons la qualité irréprochable.",
                color: "text-cyan-400",
                bg: "bg-cyan-500/10"
              },
              { 
                icon: <Target size={32} />, 
                title: "Polyvalence", 
                desc: "Un interlocuteur unique pour vos besoins académiques, professionnels et vestimentaires.",
                color: "text-indigo-400",
                bg: "bg-indigo-500/10"
              },
              { 
                icon: <Heart size={32} />, 
                title: "Proximité", 
                desc: "Une équipe à l'écoute, disponible via WhatsApp pour un accompagnement sur-mesure.",
                color: "text-fuchsia-400",
                bg: "bg-fuchsia-500/10"
              }
            ].map((val, i) => (
              <div key={i} className="bg-slate-900/50 p-10 rounded-3xl border border-slate-800 hover:border-white/10 transition-all group">
                <div className={`w-16 h-16 ${val.bg} ${val.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {val.icon}
                </div>
                <h4 className="text-2xl font-black text-white mb-4">{val.title}</h4>
                <p className="text-slate-400 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
