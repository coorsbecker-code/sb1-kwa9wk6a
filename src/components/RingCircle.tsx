import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Ring } from '../types';

interface RingCircleProps {
  rings: Ring[];
  onRingClick: (ring: Ring) => void;
  onExploreClick?: () => void;
}

const RingCircle: React.FC<RingCircleProps> = ({ rings, onRingClick, onExploreClick }) => {
  const { t } = useTranslation();
  const radius = 120; // Radius of the circle - moved closer for mobile
  const centerX = -48; // Shift to align with website center
  const centerY = -180; // Move rings 180px upward

  const getPosition = (index: number, total: number) => {
    const angle = (index * 2 * Math.PI) / total - Math.PI / 2; // Start from top
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    return { x, y, angle };
  };

  // Find the Royal Crown ring (index 3 in the array)
  const crownRingIndex = rings.findIndex(ring => ring.id === 'crown');
  const crownPosition = getPosition(crownRingIndex, rings.length);
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Ring circle */}
      <div className="relative w-[400px] h-[400px] md:w-[600px] md:h-[600px] lg:w-[700px] lg:h-[700px] mx-auto">
        {rings.map((ring, index) => {
          const { x, y } = getPosition(index, rings.length);
          
          return (
            <motion.div
              key={ring.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="absolute cursor-pointer group"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => onRingClick(ring)}
            >
              <div className="relative">
                {/* Ring container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-28 h-28 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden shadow-2xl border-2 md:border-4 border-white/20 group-hover:border-yellow-400/60 transition-all duration-300"
                >
                  <img
                    src={ring.image}
                    alt={ring.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>

                {/* Pulsing ring effect */}
                <div className="absolute inset-0 rounded-full border-2 border-yellow-400/30 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                     style={{ transform: 'scale(1.1)' }} />
              </div>
            </motion.div>
          );
        })}
        
        {/* Explore Collection button positioned below Royal Crown */}
        {onExploreClick && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="absolute"
            style={{
              left: `calc(50% + ${crownPosition.x}px)`,
             top: `calc(50% + ${crownPosition.y + 180}px)`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <button 
              onClick={onExploreClick}
             className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black font-bold rounded-full hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300 shadow-2xl hover:shadow-yellow-500/25 transform hover:scale-105 text-sm md:text-base"
             style={{ transform: 'translateX(-5px)' }}
            >
              {t('exploreCollection')}
            </button>
          </motion.div>
        )}
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/20 rounded-full"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default RingCircle;