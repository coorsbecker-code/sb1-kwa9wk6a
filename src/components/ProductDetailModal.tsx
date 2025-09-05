import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Star, Gift, Package, Sparkles } from 'lucide-react';
import { Ring } from '../types';
import { useCart } from '../context/CartContext';

interface ProductDetailModalProps {
  ring: Ring | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ ring, isOpen, onClose }) => {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [showAddedAnimation, setShowAddedAnimation] = React.useState(false);
  const [showWrappingAnimation, setShowWrappingAnimation] = React.useState(false);
  const [showBuyNowAnimation, setShowBuyNowAnimation] = React.useState(false);
  const [animationStage, setAnimationStage] = React.useState(0);

  if (!ring) return null;

  const handleBuyNow = () => {
    setShowBuyNowAnimation(true);
    setAnimationStage(1);
    
    // Animation stages with timing
    setTimeout(() => setAnimationStage(2), 800);  // Ring flies to center
    setTimeout(() => setAnimationStage(3), 1600); // Packaging appears
    setTimeout(() => setAnimationStage(4), 2400); // Gift wrapping
    setTimeout(() => setAnimationStage(5), 3200); // Fly to cart
    setTimeout(() => {
      setShowBuyNowAnimation(false);
      setAnimationStage(0);
      // Here you could redirect to checkout
    }, 4000);
  };

  const handleAddToCart = () => {
    setShowWrappingAnimation(true);
    
    // Show wrapping animation first
    setTimeout(() => {
      addToCart(ring);
      setShowWrappingAnimation(false);
      setShowAddedAnimation(true);
      setTimeout(() => setShowAddedAnimation(false), 1500);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors duration-200"
              >
                <X size={20} />
              </button>
              
              <div className="grid md:grid-cols-2 gap-8 p-8">
                {/* Image Section */}
                <div className="space-y-4">
                  <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                    <img
                      src={ring.detailImages[currentImageIndex]}
                      alt={ring.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gift wrapping animation overlay */}
                    <AnimatePresence>
                      {showWrappingAnimation && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-green-500/20 flex items-center justify-center"
                        >
                          {/* Wrapping paper effect */}
                          <motion.div
                            initial={{ scale: 0, rotate: 0 }}
                            animate={{ 
                              scale: [0, 1.2, 1],
                              rotate: [0, 180, 360]
                            }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="w-32 h-32 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-2xl flex items-center justify-center"
                          >
                            <Gift className="text-white" size={48} />
                          </motion.div>
                          
                          {/* Ribbon animation */}
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="absolute top-1/2 left-0 right-0 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 transform -translate-y-1/2"
                          />
                          <motion.div
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="absolute left-1/2 top-0 bottom-0 w-4 bg-gradient-to-b from-yellow-400 to-yellow-500 transform -translate-x-1/2"
                          />
                          
                          {/* Sparkle effects */}
                          {[...Array(8)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ 
                                scale: [0, 1, 0],
                                opacity: [0, 1, 0],
                                x: [0, (Math.random() - 0.5) * 200],
                                y: [0, (Math.random() - 0.5) * 200]
                              }}
                              transition={{ 
                                delay: 1 + i * 0.1,
                                duration: 1,
                                ease: "easeOut"
                              }}
                              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                              style={{
                                left: '50%',
                                top: '50%',
                              }}
                            />
                          ))}
                          
                          {/* Wrapping text */}
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.5 }}
                            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white font-bold text-lg bg-black/50 px-4 py-2 rounded-full"
                          >
                            精美包装中...
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  
                  <div className="flex space-x-2">
                    {ring.detailImages.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors duration-200 ${
                          currentImageIndex === index ? 'border-yellow-500' : 'border-gray-200'
                        }`}
                      >
                        <img
                          src={image}
                          alt={`${ring.name} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Details Section */}
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      {t(`rings.${ring.id}.name`)}
                    </h2>
                    <p className="text-lg text-yellow-600 font-semibold mb-4">
                      {t(`rings.${ring.id}.meaning`)}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {t(`rings.${ring.id}.description`)}
                    </p>
                  </div>
                  
                  {/* Product Specs */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">{t('material')}</p>
                        <p className="font-semibold text-gray-900">{ring.material}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">{t('size')}</p>
                        <p className="font-semibold text-gray-900">{ring.size}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">{t('weight')}</p>
                        <p className="font-semibold text-gray-900">{ring.weight}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">
                          {ring.inStock ? t('inStock') : t('outOfStock')}
                        </p>
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${
                            ring.inStock ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <Star className="text-yellow-500" size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Price and Actions */}
                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="text-3xl font-bold text-gray-900">
                        ${ring.price.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        Free worldwide shipping
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleBuyNow}
                        disabled={!ring.inStock || showBuyNowAnimation}
                        className="relative w-full bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold py-4 rounded-xl hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        <span className={`transition-opacity duration-300 ${
                          showBuyNowAnimation ? 'opacity-0' : 'opacity-100'
                        }`}>
                          {t('buyNow')}
                        </span>
                        
                        {/* Buy Now packaging animation overlay */}
                        <AnimatePresence>
                          {showBuyNowAnimation && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 flex items-center justify-center overflow-hidden"
                            >
                              {/* Stage 1: Ring selection glow */}
                              {animationStage >= 1 && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  className="flex items-center space-x-3 text-white"
                                >
                                  <motion.div
                                    animate={{ 
                                      rotate: [0, 360],
                                      scale: [1, 1.2, 1]
                                    }}
                                    transition={{ 
                                      duration: 0.8,
                                      ease: "easeInOut"
                                    }}
                                  >
                                    <Sparkles size={24} />
                                  </motion.div>
                                  <span className="font-bold">选择戒指中...</span>
                                </motion.div>
                              )}

                              {/* Stage 2: Ring flying to center */}
                              {animationStage >= 2 && (
                                <motion.div
                                  initial={{ x: -100, y: 0, scale: 0.5, opacity: 0 }}
                                  animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.8, ease: "easeOut" }}
                                  className="absolute"
                                >
                                  <motion.div
                                    animate={{ 
                                      rotate: [0, 720],
                                      scale: [1, 1.3, 1]
                                    }}
                                    transition={{ duration: 0.8 }}
                                    className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-2xl"
                                  >
                                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700" />
                                    </div>
                                  </motion.div>
                                </motion.div>
                              )}

                              {/* Stage 3: Packaging box appears */}
                              {animationStage >= 3 && (
                                <motion.div
                                  initial={{ scale: 0, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.6, ease: "backOut" }}
                                  className="absolute"
                                >
                                  <motion.div
                                    animate={{ 
                                      rotateY: [0, 360],
                                    }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="w-32 h-24 bg-gradient-to-br from-amber-100 to-amber-200 rounded-lg shadow-2xl border-2 border-amber-300 flex items-center justify-center"
                                  >
                                    <Package className="text-amber-700" size={48} />
                                  </motion.div>
                                </motion.div>
                              )}

                              {/* Stage 4: Gift wrapping */}
                              {animationStage >= 4 && (
                                <>
                                  {/* Gift box with ribbon */}
                                  <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.6 }}
                                    className="absolute w-36 h-28 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-2xl"
                                  >
                                    {/* Horizontal ribbon */}
                                    <motion.div
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: 1 }}
                                      transition={{ delay: 0.2, duration: 0.4 }}
                                      className="absolute top-1/2 left-0 right-0 h-4 bg-gradient-to-r from-yellow-400 to-yellow-500 transform -translate-y-1/2"
                                    />
                                    {/* Vertical ribbon */}
                                    <motion.div
                                      initial={{ scaleY: 0 }}
                                      animate={{ scaleY: 1 }}
                                      transition={{ delay: 0.4, duration: 0.4 }}
                                      className="absolute left-1/2 top-0 bottom-0 w-4 bg-gradient-to-b from-yellow-400 to-yellow-500 transform -translate-x-1/2"
                                    />
                                    {/* Bow */}
                                    <motion.div
                                      initial={{ scale: 0, rotate: 0 }}
                                      animate={{ scale: 1, rotate: 360 }}
                                      transition={{ delay: 0.6, duration: 0.6, ease: "backOut" }}
                                      className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full shadow-lg"
                                    >
                                      <div className="absolute inset-1.5 bg-yellow-300 rounded-full" />
                                    </motion.div>
                                  </motion.div>

                                  {/* Sparkle effects around gift */}
                                  {[...Array(8)].map((_, i) => (
                                    <motion.div
                                      key={i}
                                      initial={{ scale: 0, opacity: 0 }}
                                      animate={{ 
                                        scale: [0, 1, 0],
                                        opacity: [0, 1, 0],
                                        x: [0, (Math.cos(i * 45 * Math.PI / 180) * 80)],
                                        y: [0, (Math.sin(i * 45 * Math.PI / 180) * 80)]
                                      }}
                                      transition={{ 
                                        delay: 0.8 + i * 0.1,
                                        duration: 1,
                                        ease: "easeOut"
                                      }}
                                      className="absolute w-3 h-3 bg-yellow-300 rounded-full"
                                    />
                                  ))}
                                </>
                              )}

                              {/* Stage 5: Fly to cart */}
                              {animationStage >= 5 && (
                                <motion.div
                                  initial={{ x: 0, y: 0, scale: 1 }}
                                  animate={{ 
                                    x: 200, 
                                    y: -100, 
                                    scale: 0.3,
                                    rotate: 720
                                  }}
                                  transition={{ duration: 0.8, ease: "easeInOut" }}
                                  className="absolute flex items-center space-x-2 text-white"
                                >
                                  <Gift size={28} />
                                  <ShoppingCart size={28} />
                                </motion.div>
                              )}

                              {/* Status text */}
                              <motion.div
                                className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white font-bold text-base bg-black/40 px-4 py-2 rounded-full"
                                key={animationStage}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                              >
                                {animationStage === 1 && "正在选择戒指..."}
                                {animationStage === 2 && "戒指准备中..."}
                                {animationStage === 3 && "准备包装盒..."}
                                {animationStage === 4 && "精美包装中..."}
                                {animationStage === 5 && "添加到购物车..."}
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAddToCart}
                        disabled={!ring.inStock || showWrappingAnimation}
                        className="relative w-full bg-slate-800 text-white font-semibold py-4 rounded-xl hover:bg-slate-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                      >
                        <span className={`flex items-center justify-center space-x-2 transition-opacity duration-300 ${
                          showWrappingAnimation ? 'opacity-0' : 'opacity-100'
                        }`}>
                          <ShoppingCart size={18} />
                          <span>{t('addToCart')}</span>
                        </span>
                        
                        {/* Wrapping animation overlay */}
                        <AnimatePresence>
                          {showWrappingAnimation && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 bg-gradient-to-r from-red-500 to-green-600 flex items-center justify-center"
                            >
                              <motion.div
                                animate={{ 
                                  rotate: [0, 360],
                                  scale: [1, 1.2, 1]
                                }}
                                transition={{ 
                                  duration: 2,
                                  ease: "easeInOut"
                                }}
                                className="text-white"
                              >
                                <Gift size={24} />
                              </motion.div>
                              <motion.span
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="ml-3 text-white font-bold"
                              >
                                精美包装中...
                              </motion.span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        
                        {showAddedAnimation && (
                          <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1] }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold"
                          >
                            <div className="flex items-center space-x-2">
                              <Gift size={20} />
                              <span>已精美包装并加入购物车! ✓</span>
                            </div>
                          </motion.div>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModal;