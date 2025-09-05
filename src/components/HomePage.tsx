import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Package, X, Search } from 'lucide-react';
import { rings } from '../data/rings';
import { Ring } from '../types';
import RingCircle from './RingCircle';
import ProductGrid from './ProductGrid';
import BackgroundCarousel from './BackgroundCarousel';

interface HomePageProps {
  onRingClick: (ring: Ring) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onRingClick }) => {
  const { t } = useTranslation();
  const [showProductGrid, setShowProductGrid] = useState(false);
  const [showLogisticsModal, setShowLogisticsModal] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<any>(null);

  const handleTrackingSearch = () => {
    if (!trackingNumber.trim()) return;
    
    // 模拟物流查询结果
    setTrackingResult({
      orderNumber: trackingNumber,
      status: '运输中',
      carrier: '顺丰速运',
      estimatedDelivery: '2024-01-15',
      timeline: [
        { status: '已发货', time: '2024-01-12 10:30', location: '深圳分拣中心', completed: true },
        { status: '运输中', time: '2024-01-13 08:15', location: '广州转运中心', completed: true },
        { status: '派送中', time: '预计 2024-01-15 14:00', location: '目标城市配送站', completed: false },
        { status: '已签收', time: '待更新', location: '收货地址', completed: false }
      ]
    });
  };
  if (showProductGrid) {
    return (
      <ProductGrid 
        rings={rings} 
        onRingClick={onRingClick}
        onBack={() => setShowProductGrid(false)}
      />
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BackgroundCarousel rings={rings} />
      
      {/* Logistics Tracking Button - Fixed position */}
      <motion.button
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={() => setShowLogisticsModal(true)}
        className="fixed top-24 left-6 z-30 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-3 rounded-full shadow-2xl hover:from-blue-500 hover:to-blue-400 transition-all duration-300 transform hover:scale-105"
      >
        <div className="flex items-center space-x-2">
          <Truck size={20} />
          <span className="hidden sm:block font-medium">物流查询</span>
        </div>
      </motion.button>

      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
            {t('welcomeTitle')}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
          </p>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {t('welcomeSubtitle')}
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 flex justify-center items-center min-h-[600px]"
        >
          <RingCircle 
            rings={rings} 
            onRingClick={onRingClick} 
            onExploreClick={() => setShowProductGrid(true)}
          />
        </motion.div>
        
      </div>
      
      {/* Logistics Tracking Modal */}
      <AnimatePresence>
        {showLogisticsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowLogisticsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Package className="text-blue-500" size={24} />
                    <h2 className="text-2xl font-bold text-gray-900">物流查询</h2>
                  </div>
                  <button
                    onClick={() => setShowLogisticsModal(false)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                {/* Search Input */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    请输入订单号或快递单号
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="例如：SF1234567890"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleTrackingSearch}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Search size={18} />
                      <span>查询</span>
                    </button>
                  </div>
                </div>
                
                {/* Tracking Results */}
                {trackingResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    {/* Order Info */}
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-gray-600">订单号</p>
                          <p className="font-semibold">{trackingResult.orderNumber}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">承运商</p>
                          <p className="font-semibold">{trackingResult.carrier}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">当前状态</p>
                          <p className="font-semibold text-blue-600">{trackingResult.status}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">预计送达</p>
                          <p className="font-semibold">{trackingResult.estimatedDelivery}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Timeline */}
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900">物流轨迹</h3>
                      <div className="space-y-3">
                        {trackingResult.timeline.map((item: any, index: number) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className={`w-3 h-3 rounded-full mt-1 ${
                              item.completed ? 'bg-green-500' : 'bg-gray-300'
                            }`} />
                            <div className="flex-1">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className={`font-medium ${
                                    item.completed ? 'text-gray-900' : 'text-gray-500'
                                  }`}>
                                    {item.status}
                                  </p>
                                  <p className="text-sm text-gray-600">{item.location}</p>
                                </div>
                                <p className="text-xs text-gray-500">{item.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Contact Info */}
                    <div className="bg-gray-50 rounded-lg p-4 text-sm">
                      <p className="text-gray-600 mb-1">客服热线</p>
                      <p className="font-semibold">400-811-1111</p>
                      <p className="text-xs text-gray-500 mt-1">
                        如有疑问，请联系承运商客服
                      </p>
                    </div>
                  </motion.div>
                )}
                
                {!trackingResult && (
                  <div className="text-center py-8 text-gray-500">
                    <Truck size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>请输入订单号或快递单号进行查询</p>
                    <p className="text-sm mt-1">支持顺丰、圆通、中通等主要快递</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating particles */}
      <div className="absolute inset-0 z-5">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;