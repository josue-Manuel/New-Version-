
export enum ViewState {
  HOME = 'HOME',
  SERVICES = 'SERVICES',
  PORTFOLIO = 'PORTFOLIO',
  SHOP = 'SHOP',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  priceStart: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;     // Image principale (par défaut)
  images?: string[]; // Galerie de 4 images
  description: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
