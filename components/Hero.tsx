
import React from 'react';
import { ViewState } from '../types';
import { Code, Shirt, ArrowRight, Zap } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden bg-slate-950 min-h-[95vh] flex items-center">
      {/* Abstract Animated Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] mix-blend-screen animate-blob"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] mix-blend-screen animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-600/5 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-4000 opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <div className="sm:text-center md:max-w-3xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="animate-slide-up">
              <div className="inline-flex items-center px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-bold mb-8 backdrop-blur-md shadow-[0_0_20px_rgba(34,211,238,0.1)]">
                <Zap size={14} className="mr-2 animate-pulse text-cyan-300" />
                Version 2.0 : Tech & Style Fusion
              </div>
            </div>
            
            <h1 className="text-5xl tracking-tight font-extrabold text-white sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl animate-slide-up delay-100 leading-tight">
              <span className="block">Visez l'Excellence</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500">
                Digital & Lifestyle
              </span>
            </h1>
            
            <p className="mt-8 text-lg text-slate-400 sm:mt-10 sm:text-xl lg:text-lg xl:text-xl leading-relaxed animate-slide-up delay-200 max-w-2xl">
              Plus qu'une entreprise, New Version est votre partenaire d'évolution. Nous fusionnons l'innovation numérique avec l'élégance urbaine pour propulser votre carrière et votre image.
            </p>
            
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4 animate-slide-up delay-300">
              <button
                onClick={() => onNavigate(ViewState.SERVICES)}
                className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-white bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 transition-all shadow-[0_0_30px_rgba(8,145,178,0.3)] hover:shadow-[0_0_40px_rgba(8,145,178,0.5)] hover:-translate-y-1 w-full sm:w-auto"
              >
                <Code className="mr-2" size={20} />
                Nos Services Tech
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
              
              <button
                onClick={() => onNavigate(ViewState.SHOP)}
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-slate-200 bg-slate-900 border border-slate-700 hover:border-fuchsia-500/50 hover:bg-slate-800 transition-all hover:-translate-y-1 w-full sm:w-auto mt-4 sm:mt-0"
              >
                <Shirt className="mr-2 group-hover:-translate-y-1 transition-transform" size={20} />
                Boutique Mode
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm animate-slide-up delay-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                   <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-slate-950 object-cover border-2 border-slate-800" src={`https://picsum.photos/seed/user${i}/100`} alt=""/>
                ))}
              </div>
              <p className="font-medium"><span className="text-cyan-400">+500</span> clients nous font confiance</p>
            </div>
          </div>
          
          <div className="mt-16 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center animate-slide-up delay-500">
            <div className="relative mx-auto w-full lg:max-w-md">
              <div className="relative block w-full bg-slate-900 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800 group transition-all duration-700 hover:border-cyan-500/50">
                <img
                  className="w-full h-[500px] object-cover transform transition-transform duration-1000 group-hover:scale-110"
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                  alt="Tech & Style New Version"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
                <div className="absolute bottom-8 left-8 right-8">
                   <div className="inline-block px-3 py-1 rounded bg-cyan-500 text-slate-950 font-black text-[10px] uppercase tracking-widest mb-3">Innovation</div>
                   <p className="text-white font-extrabold text-2xl leading-tight">L'impact Digital,<br/>Le Style en plus.</p>
                </div>
              </div>
              
              {/* Floating Tech Card */}
              <div className="absolute -top-10 -right-10 z-20 animate-bounce transition-all duration-[3000ms] ease-in-out">
                <div className="bg-slate-900/90 backdrop-blur-xl border border-cyan-500/30 p-4 rounded-2xl shadow-2xl">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                         <Code size={20} />
                      </div>
                      <div>
                         <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">Web Dev</p>
                         <p className="text-sm text-white font-bold">100% On-Track</p>
                      </div>
                   </div>
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-indigo-600/30 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
