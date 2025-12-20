
import React from 'react';
import { Star, Quote } from 'lucide-react';

// Données internes
const TESTIMONIALS = [
  {
    id: 1,
    name: "Melchi Aimé M.",
    role: "Étudiant",
    service: "Pack Formation Bureautique",
    content: "Grâce à la formation Excel et Word, j'ai pu valider mon stage sans problème. Les explications sont claires et les exercices très pratiques. Je recommande à 100% !",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "Yolande M.",
    role: "Cliente Boutique",
    service: "Achat Mode",
    content: "J'ai commandé le Hoodie Noir Minimalist. La qualité du tissu est incroyable et la livraison a été super rapide. Enfin une marque locale qui allie style et sérieux.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Beni Silver B.",
    role: "Fondateur Jeunes Inspirés",
    service: "Design & Logo",
    content: "New Version a refait toute notre identité visuelle. Les flyers et le nouveau logo ont vraiment modernisé notre image auprès de nos partenaires. Travail très pro.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 4,
    name: "Devin B.",
    role: "Particulier",
    service: "Maintenance Informatique",
    content: "Mon ordinateur était devenu très lent. Le service maintenance a fait un diagnostic rapide et tout nettoyé. Il fonctionne comme au premier jour !",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 5,
    name: "Chloé D.",
    role: "Étudiante",
    service: "Aide Scolaire & Livres",
    content: "Impossible de trouver un livre spécifique pour mon mémoire sur internet. L'équipe me l'a trouvé en version numérique en moins de 24h. Un vrai gain de temps.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 6,
    name: "Fabrice T.",
    role: "Entrepreneur",
    service: "Marketing Digital",
    content: "La gestion de ma page Facebook par New Version a boosté mes ventes. Les textes publicitaires sont percutants. Merci pour l'accompagnement.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <div className="bg-gray-900 py-16 border-t border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-blue-400 font-semibold tracking-wide uppercase">Avis Clients</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Ils nous font confiance
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            Découvrez les stories et retours de ceux qui ont choisi New Version pour leur style et leurs projets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="bg-gray-800 rounded-xl p-8 border border-gray-700 relative hover:border-blue-500 transition-colors duration-300 flex flex-col group">
              <div className="absolute top-6 right-8 text-gray-600">
                <Quote size={40} className="opacity-20" />
              </div>
              
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < item.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"} 
                  />
                ))}
              </div>

              <p className="text-gray-300 mb-8 relative z-10 italic flex-grow leading-relaxed">
                "{item.content}"
              </p>

              <div className="border-t border-gray-700 pt-6 mt-auto">
                <div className="flex items-center">
                  <div className="relative flex-shrink-0">
                    <img 
                      className="h-12 w-12 rounded-full object-cover border-2 bg-gray-700 border-gray-600" 
                      src={item.image} 
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${item.name}&background=0D8ABC&color=fff`;
                      }} 
                    />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-white font-bold text-sm flex items-center gap-2">
                            {item.name}
                        </h4>
                        <p className="text-xs text-gray-500">{item.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right mt-3">
                    <span className="text-xs font-medium px-2 py-1 rounded bg-blue-900/30 text-blue-400 border border-blue-900/50 inline-block">
                        {item.service}
                    </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};