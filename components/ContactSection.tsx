
import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface ContactSectionProps {
  initialSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSubject = '' }) => {
  const [formData, setFormData] = useState({
    category: 'Service Digital',
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappNumber = "242056318079";

  useEffect(() => {
    if (initialSubject) {
      setFormData(prev => ({ 
        ...prev, 
        subject: initialSubject,
        category: initialSubject.toLowerCase().includes('boutique') ? 'Boutique' : 'Service Digital'
      }));
    }
  }, [initialSubject]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCategoryChange = (category: string) => {
    setFormData(prev => ({ ...prev, category }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
        const text = `*NOUVEAU MESSAGE - NEW VERSION*%0A` +
        `--------------------------------%0A` +
        `📂 *Catégorie:* ${formData.category}%0A` +
        `👤 *Nom:* ${formData.name}%0A` +
        `📧 *Email:* ${formData.email}%0A` +
        `📝 *Sujet:* ${formData.subject || 'Non spécifié'}%0A` +
        `--------------------------------%0A` +
        `*Message:*%0A${formData.message}`;

        window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
        setIsSubmitting(false);
    }, 800);
  };

  const categories = ['Service Digital', 'Boutique', 'Partenariat', 'Autre'];

  return (
    <div className="bg-slate-950 relative overflow-hidden py-24">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-sm text-cyan-400 font-black tracking-[0.3em] uppercase mb-4">Support Direct</h2>
          <p className="mt-2 text-4xl sm:text-5xl font-black tracking-tight text-white">
            Démarrons une <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Conversation</span>
          </p>
          <p className="mt-8 max-w-2xl text-lg text-slate-400 mx-auto">
            Un projet web ? Une commande boutique ? L'équipe New Version est à votre entière disposition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-10 animate-slide-up delay-100">
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] p-10 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4">
                <span className="w-2 h-10 bg-gradient-to-b from-cyan-500 to-indigo-600 rounded-full"></span>
                Coordonnées
              </h3>
              
              <div className="space-y-10">
                {[
                  { icon: <MessageCircle size={24} />, label: "WhatsApp (Réponse Rapide)", value: "+242 05 631 80 79", color: "text-cyan-400", bg: "bg-cyan-500/10" },
                  { icon: <Mail size={24} />, label: "Email", value: "contact@newversion.com", color: "text-indigo-400", bg: "bg-indigo-500/10" },
                  { icon: <MapPin size={24} />, label: "Siège", value: "Brazzaville & Pointe-Noire", color: "text-fuchsia-400", bg: "bg-fuchsia-500/10" }
                ].map((item, i) => (
                  <div key={i} className="flex group">
                    <div className="flex-shrink-0">
                      <div className={`flex items-center justify-center h-16 w-16 rounded-2xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-500`}>
                        {item.icon}
                      </div>
                    </div>
                    <div className="ml-6">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-xl text-white font-bold">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Map */}
            <div className="bg-slate-900/50 rounded-[2.5rem] p-3 border border-slate-800 shadow-2xl h-80 overflow-hidden relative group">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63632.74474779679!2d15.24076615!3d-4.267866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a6a3130dd065d6b%3A0x6335e39660232468!2sBrazzaville%2C%20Congo-Brazzaville!5e0!3m2!1sfr!2s!4v1709220000000!5m2!1sfr!2s" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    className="rounded-[2rem] filter grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                ></iframe>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7 animate-slide-up delay-200">
            <div className="bg-slate-900 rounded-[3rem] p-10 sm:p-12 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black text-white mb-8">Envoyez-nous un message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-4">Objet de votre demande</label>
                    <div className="flex flex-wrap gap-3">
                        {categories.map((cat) => (
                            <button
                                type="button"
                                key={cat}
                                onClick={() => handleCategoryChange(cat)}
                                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                    formData.category === cat 
                                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' 
                                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="name" className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Nom complet</label>
                        <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                        placeholder="Ex: Melchi Aimé"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Email</label>
                        <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                        placeholder="votre@email.com"
                        />
                    </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Sujet</label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="block w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    placeholder="De quoi voulez-vous parler ?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="block w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none"
                    placeholder="Dites-nous en plus..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex justify-center items-center py-5 px-8 border border-transparent rounded-[1.5rem] shadow-xl text-lg font-black text-slate-950 transition-all transform hover:-translate-y-1 ${
                      isSubmitting 
                      ? 'bg-slate-700 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:shadow-cyan-500/25'
                  }`}
                >
                  {isSubmitting ? "Préparation..." : "Envoyer via WhatsApp"}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-32 border-t border-slate-800 pt-24 animate-slide-up delay-300">
            <h3 className="text-3xl font-black text-white text-center mb-16 flex items-center justify-center gap-4">
                <HelpCircle className="text-cyan-400" /> Questions Fréquentes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  { q: "Comment se passe le paiement ?", a: "Nous acceptons Mobile Money (Airtel/MTN) et les espèces à la livraison pour les produits physiques." },
                  { q: "Quels sont les délais ?", a: "Pour Brazzaville : 24h-48h. Pour Pointe-Noire : 2-3 jours ouvrés. Services digitaux : selon devis." },
                  { q: "Proposez-vous des remises ?", a: "Oui, des tarifs étudiants sont disponibles sur présentation de justificatif pour nos formations." }
                ].map((faq, i) => (
                  <div key={i} className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500/30 transition-all">
                      <h4 className="font-bold text-white mb-4">{faq.q}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
