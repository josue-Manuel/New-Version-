
import React, { useState, useEffect } from 'react';
import { X, ClipboardCheck, Smartphone, Lock, CheckCircle, Loader2, ShieldCheck, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
  items?: CartItem[];
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, total, onSuccess, items = [] }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [clientPhone, setClientPhone] = useState('');
  const [clientName, setClientName] = useState('');

  const COMPANY_PHONE = "242056318079";

  useEffect(() => {
    if (isOpen) {
      setIsProcessing(false);
      setIsSuccess(false);
      setClientPhone('');
      setClientName('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      const itemList = items.map(item => `- ${item.name} (Qté: ${item.quantity})`).join('%0A');
      
      const message = `*DEMANDE DE DEVIS - NEW VERSION*%0A` +
                      `--------------------------------%0A` +
                      `👤 *Client:* ${clientName || 'Non spécifié'}%0A` +
                      `📱 *Tel:* ${clientPhone}%0A` +
                      `--------------------------------%0A` +
                      `📝 *SÉLECTION :*%0A${itemList}%0A` +
                      `--------------------------------%0A` +
                      `Je souhaite connaître vos tarifs et modalités pour ces articles. Merci de me recontacter !`;

      window.open(`https://wa.me/${COMPANY_PHONE}?text=${message}`, '_blank');
      
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1000);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-slate-950/90 backdrop-blur-md" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>

        <div className="inline-block align-bottom bg-slate-900 rounded-[2.5rem] text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full border border-slate-800">
          
          <div className="bg-slate-950/50 px-6 py-4 flex justify-between items-center border-b border-slate-800">
            <h3 className="text-lg font-black text-white flex items-center gap-2 uppercase tracking-tight">
              <ClipboardCheck size={20} className="text-cyan-400" />
              Finaliser ma demande
            </h3>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-all">
              <X size={20} />
            </button>
          </div>

          <div className="px-6 py-8">
            {isSuccess ? (
              <div className="text-center py-10 animate-fade-in">
                <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-cyan-900/30 mb-6 border border-cyan-500/20">
                  <CheckCircle size={48} className="text-cyan-400" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Transmission...</h3>
                <p className="text-slate-400">Ouverture de WhatsApp pour finaliser votre devis.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-black uppercase tracking-widest mb-4">
                    <MessageCircle size={14} /> Devis Gratuit & Rapide
                  </div>
                  <h4 className="text-white text-xl font-bold">Prêt pour votre Upgrade ?</h4>
                  <p className="text-slate-500 text-sm mt-2">Laissez-nous vos coordonnées pour recevoir notre meilleure offre tarifaire.</p>
                </div>

                <div className="space-y-6 mb-8">
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Votre Nom Complet</label>
                        <input 
                            type="text" 
                            placeholder="Ex: Melchi Aimé" 
                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 focus:outline-none transition-all placeholder:text-slate-700" 
                            required 
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                        />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Numéro de téléphone</label>
                      <div className="relative">
                        <input 
                            type="tel" 
                            placeholder="Format: +242..." 
                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white pl-12 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500/50 focus:outline-none transition-all placeholder:text-slate-700" 
                            required 
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                        />
                        <Smartphone size={18} className="absolute left-4 top-4 text-slate-600" />
                      </div>
                    </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center py-5 px-4 rounded-[1.5rem] shadow-xl text-base font-black text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="mr-2" size={20} />
                      Demander mon Devis WhatsApp
                    </>
                  )}
                </button>
                
                <div className="mt-6 flex items-center justify-center text-[10px] text-slate-600 font-black uppercase tracking-widest gap-2">
                    <ShieldCheck size={14} className="text-cyan-600" />
                    <span>Confidentiel • Réponse sous 24h</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
