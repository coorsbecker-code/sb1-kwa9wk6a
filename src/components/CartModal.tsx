import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, CreditCard, Gift } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const total = getTotalPrice();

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
            initial={{ scale: 0.9, opacity: 0, x: 300 }}
            animate={{ scale: 1, opacity: 1, x: 0 }}
            exit={{ scale: 0.9, opacity: 0, x: 300 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <Gift className="text-red-500" size={24} />
                  <h2 className="text-2xl font-bold text-gray-900">{t('cart')}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🎁</div>
                  <p className="text-gray-500">Your cart is empty</p>
                  <p className="text-sm text-gray-400 mt-2">Add some rings to see beautiful gift wrapping!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.ring.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="relative flex items-center space-x-4 bg-gradient-to-r from-red-50 via-white to-green-50 rounded-xl p-4 border-2 border-dashed border-red-200"
                    >
                      {/* Gift wrapped ring image */}
                      <div className="relative">
                        <img
                          src={item.ring.image}
                          alt={item.ring.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        {/* Gift wrap overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-green-500/20 rounded-lg flex items-center justify-center">
                          <Gift className="text-red-600" size={20} />
                        </div>
                        {/* Ribbon effect */}
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 transform -translate-y-1/2" />
                        <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400 to-yellow-500 transform -translate-x-1/2" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {t(`rings.${item.ring.id}.name`)}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <p className="text-sm text-gray-500">${item.ring.price}</p>
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">已包装</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.ring.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.ring.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-200"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => removeFromCart(item.ring.id)}
                        className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors duration-200"
                      >
                        <Trash2 size={14} />
                      </button>
                      
                      {/* Gift bow decoration */}
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
            
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-6">
                {/* Gift wrapping notice */}
                <div className="bg-gradient-to-r from-red-50 to-green-50 border border-red-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <Gift className="text-red-500" size={16} />
                    <span className="text-gray-700">所有商品均已精美包装，免费礼品盒装</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">{t('total')}</span>
                  <span className="text-2xl font-bold text-gray-900">
                    ${total.toLocaleString()}
                  </span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold py-4 rounded-xl hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <CreditCard size={18} />
                    <Gift size={18} />
                    <span>{t('checkout')}</span>
                  </span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartModal;