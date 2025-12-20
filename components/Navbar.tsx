
import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { ShoppingBag, Monitor, Home, Menu, X, Mail, Info, Image as ImageIcon } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  cartCount: number;
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onChangeView, cartCount, toggleCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Accueil', value: ViewState.HOME, icon: <Home size={16} /> },
    { label: 'Services', value: ViewState.SERVICES, icon: <Monitor size={16} /> },
    { label: 'Réalisations', value: ViewState.PORTFOLIO, icon: <ImageIcon size={16} /> },
    { label: 'Boutique', value: ViewState.SHOP, icon: <ShoppingBag size={16} /> },
    { label: 'À propos', value: ViewState.ABOUT, icon: <Info size={16} /> },
    { label: 'Contact', value: ViewState.CONTACT, icon: <Mail size={16} /> },
  ];

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-slate-950/90 border-b border-cyan-500/20 py-2 shadow-2xl' : 'bg-transparent py-5'
    } backdrop-blur-xl`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 cursor-pointer flex items-center gap-3 group" onClick={() => onChangeView(ViewState.HOME)}>
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 bg-white rounded-xl p-1 shadow-lg shadow-cyan-500/10 transition-all duration-500 group-hover:scale-105">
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
              <span className="text-lg sm:text-xl font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 uppercase">
                New Version
              </span>
              <span className="text-[8px] font-black text-cyan-500/70 uppercase tracking-[0.3em] mt-1">
                Digital & Lifestyle
              </span>
            </div>
          </div>

          {/* Horizontal Menu - Visible from 'md' breakpoint (tablets and up) */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onChangeView(item.value)}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-xs lg:text-sm font-bold transition-all duration-300 ${
                  currentView === item.value
                    ? 'text-cyan-400 bg-cyan-400/5'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.icon}
                {item.label}
                {/* Active Indicator */}
                {currentView === item.value && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)]"></span>
                )}
              </button>
            ))}
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleCart}
              className="relative p-2 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-[9px] font-bold text-white shadow-lg ring-1 ring-slate-950">
                  {cartCount}
                </span>
              )}
            </button>
            
            {/* Hamburger Button - Hidden strictly from 'md' breakpoint */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800/50 border border-slate-700 transition-colors"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Side Menu - Overlay style for small screens */}
      <div className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className={`absolute inset-y-0 right-0 w-64 bg-slate-900 border-l border-slate-800 shadow-2xl transition-transform duration-300 transform ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <span className="font-black text-cyan-400 uppercase tracking-widest text-sm">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-500 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="flex-grow py-4 px-2 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    onChangeView(item.value);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    currentView === item.value
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
            <div className="p-6 border-t border-slate-800">
               <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest text-center italic">New Version Upgrade</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
