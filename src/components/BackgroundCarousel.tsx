import React, { useState, useEffect } from 'react';
import { Ring } from '../types';

interface BackgroundCarouselProps {
  rings: Ring[];
}

const BackgroundCarousel: React.FC<BackgroundCarouselProps> = ({ rings }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % rings.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [rings.length]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {rings.map((ring, index) => (
        <div
          key={ring.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-30' : 'opacity-0'
          }`}
        >
          <img
            src={ring.detailImages[0]}
            alt={ring.name}
            className="w-full h-full object-cover scale-110 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/60 to-slate-900/80" />
        </div>
      ))}
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-transparent to-slate-900/50" />
    </div>
  );
};

export default BackgroundCarousel;