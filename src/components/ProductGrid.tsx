import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, ArrowLeft, Gift } from 'lucide-react';
import { Ring } from '../types';
import { useCart } from '../context/CartContext';

interface ProductGridProps {
  rings: Ring[];
  onRingClick: (ring: Ring) => void;
  onBack: () => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ rings, onRingClick, onBack }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const [wrappingRingId, setWrappingRingId] = React.useState<string | null>(null);

  const handleAddToCart = (ring: Ring, e: React.MouseEvent) => {
    e.stopPropagation();
    setWrappingRingId(ring.id);
    
    setTimeout(() => {
      addToCart(ring);
      setWrappingRingId(null);
    }, 2000);
  };

  return (
    <div className="relative min-h-screen bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors duration-200"
        >
          <ArrowLeft size={20} />
          <span>返回首页</span>
        </motion.button>

        {/* Page title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
            {t('welcomeTitle')}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            {t('welcomeSubtitle')}
          </p>
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rings.map((ring, index) => (
            <motion.div
              key={ring.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
              onClick={() => onRingClick(ring)}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-400/30 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/10">
                {/* Product image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={ring.image}
                    alt={ring.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Featured badge */}
                  {ring.featured && (
                    <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                      精选
                    </div>
                  )}
                  
                  {/* Stock indicator */}
                  <div className="absolute top-4 right-4">
                    <div className={`w-3 h-3 rounded-full ${
                      ring.inStock ? 'bg-green-500' : 'bg-red-500'
                    }`} />
                  </div>
                  
                  {/* Quick add to cart overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    {wrappingRingId === ring.id ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, rotate: 360 }}
                        className="bg-gradient-to-r from-red-500 to-green-500 text-white font-bold px-6 py-3 rounded-full flex items-center space-x-2"
                      >
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Gift size={18} />
                        </motion.div>
                        <span>包装中...</span>
                      </motion.div>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => handleAddToCart(ring, e)}
                        disabled={!ring.inStock || wrappingRingId !== null}
                        className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 py-3 rounded-full transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ShoppingCart size={18} className="inline mr-2" />
                        {t('addToCart')}
                      </motion.button>
                    )}
                  </div>
                </div>
                
                {/* Product info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors duration-300">
                      {t(`rings.${ring.id}.name`)}
                    </h3>
                    <div className="flex items-center">
                      <Star className="text-yellow-400 fill-current" size={16} />
                    </div>
                  </div>
                  
                  <p className="text-yellow-400/90 text-sm font-medium mb-3">
                    {t(`rings.${ring.id}.meaning`)}
                  </p>
                  
                  <p className="text-white/70 text-sm mb-4 line-clamp-2">
                    {t(`rings.${ring.id}.description`)}
                  </p>
                  
                  {/* Product specs */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                    <div className="bg-white/5 rounded-lg p-2">
                      <p className="text-white/60">{t('material')}</p>
                      <p className="text-white font-medium">{ring.material}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <p className="text-white/60">{t('weight')}</p>
                      <p className="text-white font-medium">{ring.weight}</p>
                    </div>
                  </div>
                  
                  {/* Price and stock */}
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-white">
                      ${ring.price.toLocaleString()}
                    </div>
                    <div className={`text-sm font-medium ${
                      ring.inStock ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {ring.inStock ? t('inStock') : t('outOfStock')}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;