
import { Service, Product, PortfolioItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Packs Formation & E-learning',
    description: 'Montez en compétences avec nos modules complets : Bureautique (Office), Développement Web & Bases de données, Marketing Digital, SEO, Entrepreneuriat et Développement personnel.',
    icon: 'graduation-cap',
    priceStart: 'Sur devis'
  },
  {
    id: 's2',
    title: 'Création de Documents',
    description: 'Optimisez votre impact professionnel. Rédaction de CV modernes, lettres de motivation percutantes, et conception de présentations PowerPoint interactives.',
    icon: 'file-text',
    priceStart: 'À partir de 650 FCFA'
  },
  {
    id: 's3',
    title: 'Design & Graphisme',
    description: 'Identité visuelle forte pour votre marque : Création de logos, flyers, affiches, visuels publicitaires pour réseaux sociaux et retouche photo professionnelle.',
    icon: 'palette',
    priceStart: 'À partir de 1 500 FCFA'
  },
  {
    id: 's4',
    title: 'Services Littéraires',
    description: 'Gagnez du temps dans vos lectures. Recherche de livres rares (introuvables sur le net), rédaction de fiches de lecture, résumés et synthèses d\'ouvrages.',
    icon: 'book-open',
    priceStart: 'Sur demande'
  },
  {
    id: 's5',
    title: 'E-commerce & Dropservice',
    description: 'Vente d\'articles vestimentaires tendances, accessoires de mode (montres, sacs, colliers) et solutions de dropservice clés en main.',
    icon: 'shopping-bag',
    priceStart: 'Variable'
  },
  {
    id: 's6',
    title: 'Aide Scolaire Express',
    description: 'Soutien académique personnalisé : Résolution de devoirs, explications détaillées et méthodologie pour garantir la réussite scolaire.',
    icon: 'school',
    priceStart: 'À partir de 1 175 FCFA'
  },
  {
    id: 's7',
    title: 'Digital & Communication',
    description: 'Stratégie de contenu 360° : Community Management, rédaction publicitaire (Copywriting) et campagnes marketing ciblées.',
    icon: 'share-2',
    priceStart: 'Forfaits mensuels'
  },
  {
    id: 's8',
    title: 'Maintenance Informatique',
    description: 'Support technique rapide : Diagnostic, réparation d\'ordinateurs (Hardware/Software), installation de logiciels et optimisation des performances.',
    icon: 'wrench',
    priceStart: 'Sur devis'
  },
  {
    id: 's9',
    title: 'Création de Sites Web',
    description: 'Solutions web professionnelles : Conception de sites vitrines élégants, portfolios interactifs et landing pages optimisées pour votre visibilité.',
    icon: 'globe',
    priceStart: 'Sur devis'
  },
  {
    id: 's10',
    title: 'Services sur Mesure',
    description: 'Un besoin spécifique ? Nous étudions toutes vos demandes particulières (Projets spéciaux, Consulting...) pour vous fournir une solution adaptée.',
    icon: 'sparkles',
    priceStart: 'Selon la demande'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'T-Shirt "Developer Mode"',
    price: 3000,
    category: 'Vêtements',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
    description: '100% coton bio avec une coupe confort. Idéal pour les longues sessions de code.',
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p2',
    name: 'Hoodie "Minimalist Black"',
    price: 5000,
    category: 'Vêtements',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    description: 'Sweat à capuche premium, intérieur polaire doux et logo discret brodé.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p3',
    name: 'Montre Chrono "Executive"',
    price: 4000,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    description: 'Élégance et précision. Bracelet en cuir véritable et cadran chronographe.',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p4',
    name: 'Sac à Dos "Tech-Pack"',
    price: 7500,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    description: 'Conçu pour le nomade digital. Compartiment PC 16", port USB externe et tissu imperméable.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p5',
    name: 'T-Shirt "White Digital"',
    price: 3000,
    category: 'Vêtements',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    description: 'Design épuré avec impression haute définition. Un classique indispensable.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p6',
    name: 'Smartwatch "Neo-Fit"',
    price: 8500,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800',
    description: 'Écran OLED haute résolution, suivi santé complet et notifications smartphone. Design futuriste.',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p7',
    name: 'Casquette "Version 2.0"',
    price: 2500,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
    description: 'Style snapback moderne avec logo New Version en relief.',
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p8',
    name: 'Coque "Circuit Board"',
    price: 1500,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    description: 'Protection premium avec design technique inspiré des circuits intégrés.',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'p9',
    name: 'Montre Sport "Matrix"',
    price: 3500,
    category: 'Accessoires',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
    description: 'Résistante aux chocs et à l\'eau. Idéale pour un look actif et déterminé.',
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=800'
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf1',
    title: 'Plateforme E-learning Corporate',
    category: 'Packs Formation',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    description: 'Déploiement d\'un portail de formation interne pour une grande entreprise locale.'
  },
  {
    id: 'pf2',
    title: 'Identité Visuelle "Lumina"',
    category: 'Design & Graphisme',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
    description: 'Création complète du branding : logo, typographie et supports marketing.'
  },
  {
    id: 'pf3',
    title: 'Site Vitrine Restaurant "Oasis"',
    category: 'Création de Sites Web',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    description: 'Site web moderne avec système de réservation en ligne et menu interactif.'
  },
  {
    id: 'pf4',
    title: 'Audit & Stratégie SEO',
    category: 'Digital & Communication',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    description: 'Optimisation du référencement ayant permis une hausse de 150% du trafic organique.'
  },
  {
    id: 'pf5',
    title: 'Maintenance Parc Informatique',
    category: 'Maintenance Informatique',
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800',
    description: 'Gestion et maintenance préventive de 40 postes de travail pour une PME.'
  },
  {
    id: 'pf6',
    title: 'Application Mobile "Shop Congo"',
    category: 'Création de Sites Web',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    description: 'Développement d\'une application de vente en ligne sous React Native.'
  },
  {
    id: 'pf7',
    title: 'Série de Flyers Événementiels',
    category: 'Design & Graphisme',
    image: 'https://images.unsplash.com/photo-1522152302542-71a8e5132b16?auto=format&fit=crop&q=80&w=800',
    description: 'Conception de supports visuels vibrants, modernes et à fort impact pour événements de prestige.'
  },
  {
    id: 'pf8',
    title: 'Dossier de Presse Startup',
    category: 'Création de Documents',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800',
    description: 'Rédaction et mise en page d\'un dossier de presse pour une levée de fonds.'
  },
  {
    id: 'pf9',
    title: 'Campagne Influence Instagram',
    category: 'Digital & Communication',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800',
    description: 'Gestion d\'une campagne avec 10 influenceurs locaux pour une marque de mode.'
  },
  {
    id: 'pf10',
    title: 'Montage Station de Travail 3D',
    category: 'Maintenance Informatique',
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=800',
    description: 'Configuration Hardware haut de gamme pour un studio d\'architecture.'
  },
  {
    id: 'pf11',
    title: 'Module de Formation IA',
    category: 'Packs Formation',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    description: 'Création d\'un cursus sur l\'utilisation de l\'IA générative en entreprise.'
  },
  {
    id: 'pf12',
    title: 'Portfolio Photographe Pro',
    category: 'Création de Sites Web',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    description: 'Site web minimaliste et immersif pour l\'exposition digitale d\'un artiste.'
  }
];
