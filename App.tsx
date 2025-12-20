
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ShopSection } from './components/ShopSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CartSidebar } from './components/CartSidebar';
import { AIAssistant } from './components/AIAssistant';
import { ContactSection } from './components/ContactSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { ViewState, Product, CartItem } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceTitle: string) => {
    setContactSubject(`Devis pour : ${serviceTitle}`);
    handleNavigate(ViewState.CONTACT);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <div className="animate-fade-in">
            <Hero onNavigate={handleNavigate} />
            <ServicesSection onServiceClick={handleServiceClick} />
            <PortfolioSection />
            <ShopSection addToCart={addToCart} />
            <TestimonialsSection />
            <AboutSection />
            <ContactSection initialSubject={contactSubject} />
          </div>
        );
      case ViewState.SERVICES:
        return (
          <div className="animate-fade-in">
             <div className="bg-slate-900/50 py-16 px-4 text-center border-b border-slate-800">
                <h1 className="text-4xl font-black text-white">Nos Services</h1>
                <p className="text-slate-400 mt-3 text-lg">L'expertise numérique au service de votre vision.</p>
             </div>
            <ServicesSection onServiceClick={handleServiceClick} />
            <TestimonialsSection />
            <ContactSection initialSubject={contactSubject} />
          </div>
        );
      case ViewState.SHOP:
        return (
          <div className="animate-fade-in">
            <div className="bg-slate-900/50 py-16 px-4 text-center border-b border-slate-800">
                <h1 className="text-4xl font-black text-white">La Boutique</h1>
                <p className="text-slate-400 mt-3 text-lg">Affirmez votre style avec nos collections exclusives.</p>
             </div>
            <ShopSection addToCart={addToCart} />
            <TestimonialsSection />
            <ContactSection initialSubject={contactSubject} />
          </div>
        );
      case ViewState.PORTFOLIO:
        return (
          <div className="animate-fade-in">
            <PortfolioSection />
            <ContactSection initialSubject="Demande basée sur vos réalisations" />
          </div>
        );
      case ViewState.ABOUT:
        return (
          <div className="animate-fade-in">
            <AboutSection />
            <TestimonialsSection />
          </div>
        );
      case ViewState.CONTACT:
        return (
          <div className="animate-fade-in">
            <ContactSection initialSubject={contactSubject} />
          </div>
        );
      default:
        return <Hero onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col">
      <Navbar 
        currentView={currentView} 
        onChangeView={handleNavigate} 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        toggleCart={() => setIsCartOpen(true)}
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer onNavigate={handleNavigate} />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
      />
      
      <AIAssistant />
    </div>
  );
}

export default App;
