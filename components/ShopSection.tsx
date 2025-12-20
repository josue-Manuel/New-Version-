
import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Plus, Search, Star, MessageCircle, ImageOff } from 'lucide-react';

interface ShopSectionProps {
  addToCart: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; addToCart: (p: Product) => void }> = ({ product, addToCart }) => {
  const [activeImage, setActiveImage] = useState(product.image);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-indigo-500/50 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full">
      <div className="relative h-80 overflow-hidden bg-slate-800">
        {!imageError ? (
          <img
            src={activeImage}
            alt={product.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-500"><ImageOff size={40} /></div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-6 right-6 p-4 bg-white text-slate-950 rounded-2xl shadow-xl transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-indigo-500 hover:text-white"
        >
          <Plus size={24} />
        </button>

        <div className="absolute top-4 left-4">
           <span className="px-3 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 text-[10px] font-black text-white uppercase tracking-widest">
              {product.category}
           </span>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-indigo-400 transition-colors">{product.name}</h3>
        <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
           <div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 text-left flex items-center gap-1.5">
                <MessageCircle size={12} /> Prix sur demande
              </p>
              <p className="text-sm text-slate-500 font-medium italic">
                Contactez-nous pour le tarif
              </p>
           </div>
           <div className="flex text-yellow-500">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" className="text-slate-700" />
           </div>
        </div>
      </div>
    </div>
  );
};

export const ShopSection: React.FC<ShopSectionProps> = ({ addToCart }) => {
  const [filter, setFilter] = useState('Tout');
  const [searchQuery, setSearchQuery] = useState('');

  const processedProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCat = filter === 'Tout' || p.category === filter;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [filter, searchQuery]);

  const categories = ['Tout', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  return (
    <div className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 animate-slide-up">
          <div>
             <h2 className="text-sm text-indigo-400 font-black tracking-[0.3em] uppercase mb-4">New Version Store</h2>
             <p className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">Le Style <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-fuchsia-500">Sans Compromis</span></p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
             <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                   type="text" 
                   placeholder="Rechercher un article..." 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   className="pl-12 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-2xl text-white focus:outline-none focus:border-indigo-500 transition-all w-full md:w-64"
                />
             </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-6 scrollbar-hide mb-8">
           {categories.map(cat => (
              <button 
                 key={cat} 
                 onClick={() => setFilter(cat)}
                 className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    filter === cat ? 'bg-indigo-500 text-slate-950 shadow-lg shadow-indigo-500/20' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                 }`}
              >
                 {cat}
              </button>
           ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {processedProducts.map((p, i) => (
            <div key={p.id} className="animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
               <ProductCard product={p} addToCart={addToCart} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
