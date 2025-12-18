
import React from 'react';
import { Watch } from '../types';
import { Plus, Eye } from 'lucide-react';

interface WatchCardProps {
  watch: Watch;
  onAddToCart: (watch: Watch) => void;
  onViewDetails: (watch: Watch) => void;
}

const WatchCard: React.FC<WatchCardProps> = ({ watch, onAddToCart, onViewDetails }) => {
  return (
    <div className="group relative glass rounded-xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/10">
      <div className="aspect-[4/5] overflow-hidden">
        <img 
          src={watch.image} 
          alt={watch.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={() => onViewDetails(watch)}
            className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors"
          >
            <Eye className="w-6 h-6 text-white" />
          </button>
          <button 
            onClick={() => onAddToCart(watch)}
            className="p-3 bg-amber-500 rounded-full hover:bg-amber-400 transition-colors"
          >
            <Plus className="w-6 h-6 text-black" />
          </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500/80 mb-1">{watch.brand}</p>
            <h3 className="text-xl font-serif font-bold text-white">{watch.name}</h3>
          </div>
          <p className="text-lg font-medium text-white/90">${watch.price.toLocaleString()}</p>
        </div>
        <p className="text-sm text-white/50 line-clamp-2">{watch.description}</p>
      </div>
    </div>
  );
};

export default WatchCard;
