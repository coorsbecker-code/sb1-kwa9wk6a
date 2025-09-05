import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CartProvider } from './context/CartContext';
import { Ring } from './types';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ProductDetailModal from './components/ProductDetailModal';
import CartModal from './components/CartModal';
import './i18n';

function App() {
  const { i18n } = useTranslation();
  const [selectedRing, setSelectedRing] = useState<Ring | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);

  useEffect(() => {
    // Set default language based on browser or user preference
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  useEffect(() => {
    // Save language preference
    localStorage.setItem('language', i18n.language);
  }, [i18n.language]);

  const handleRingClick = (ring: Ring) => {
    setSelectedRing(ring);
    setIsProductModalOpen(true);
  };

  const handleCartClick = () => {
    setIsCartModalOpen(true);
  };

  const handleCloseModals = () => {
    setIsProductModalOpen(false);
    setIsCartModalOpen(false);
    setSelectedRing(null);
  };

  return (
    <CartProvider>
      <div className="bg-slate-900 min-h-screen">
        <Header onCartClick={handleCartClick} />
        
        <main className="pt-16">
          <HomePage onRingClick={handleRingClick} />
        </main>
        
        <ProductDetailModal
          ring={selectedRing}
          isOpen={isProductModalOpen}
          onClose={handleCloseModals}
        />
        
        <CartModal
          isOpen={isCartModalOpen}
          onClose={() => setIsCartModalOpen(false)}
        />
        
        {/* Subtle scroll indicator */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full">
            <div className="w-1 h-3 bg-white/60 rounded-full mx-auto mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </CartProvider>
  );
}

export default App;