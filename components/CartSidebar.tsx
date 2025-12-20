
import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ArrowRight, ClipboardList } from 'lucide-react';
import { PaymentModal } from './PaymentModal';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  removeFromCart: (id: string) => void;
  clearCart?: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cartItems, removeFromCart, clearCart }) => {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const handleCheckout = () => {
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = () => {
    if (clearCart) clearCart();
    onClose();
  };

  return (
    <>
      <div className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose}></div>
        
        <div className={`fixed inset-y-0 right-0 max-w-md w-full flex transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="w-full bg-slate-900 shadow-2xl flex flex-col h-full border-l border-slate-800">
            
            <div className="flex items-center justify-between px-6 py-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <ClipboardList className="text-cyan-400" />
                <h2 className="text-lg font-black text-white uppercase tracking-tight">Ma Sélection</h2>
              </div>
              <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-hide">
              {cartItems.length === 0 ? (
                <div className="text-center text-slate-500 mt-20">
                  <ClipboardList size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="font-medium italic">Votre sélection est vide.</p>
                  <button onClick={onClose} className="mt-6 text-cyan-400 font-black uppercase text-xs tracking-widest hover:underline">
                    Explorer la boutique
                  </button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex items-center py-4 bg-slate-950/50 rounded-2xl p-4 border border-slate-800/50">
                      <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-slate-800">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="ml-4 flex-1">
                        <h3 className="text-sm font-bold text-white">{item.name}</h3>
                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{item.category}</p>
                        <div className="flex items-center justify-between mt-2">
                           <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/20">Qté: {item.quantity}</span>
                           <button 
                            type="button" 
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-slate-800 bg-slate-950/50 px-6 py-8">
              <div className="mb-6">
                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2 text-center">Estimation Personnalisée</p>
                <p className="text-sm text-slate-500 text-center italic leading-relaxed">
                  L'équipe New Version vous recontactera avec les meilleurs tarifs pour votre sélection.
                </p>
              </div>
              
              <button
                onClick={handleCheckout}
                disabled={cartItems.length === 0}
                className="w-full flex justify-center items-center px-6 py-4 rounded-2xl shadow-xl text-base font-black text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1"
              >
                Demander les tarifs <ArrowRight className="ml-2" size={20} />
              </button>
            </div>

          </div>
        </div>
      </div>

      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        total={0} // On passe 0 car le total n'est plus calculé/affiché
        onSuccess={handlePaymentSuccess}
        items={cartItems}
      />
    </>
  );
};
