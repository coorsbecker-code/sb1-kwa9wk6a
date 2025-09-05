import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Diamond } from 'lucide-react';
import { useCart } from '../context/CartContext';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartClick }) => {
  const { t } = useTranslation();
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Diamond className="text-yellow-400" size={28} />
            <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">
              Eternal Rings
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <button
              onClick={onCartClick}
              className="relative flex items-center space-x-2 px-4 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
              <span className="hidden sm:block">{t('cart')}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;