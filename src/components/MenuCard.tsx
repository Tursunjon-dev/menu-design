import { ImageOff, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../App';
import { useState } from 'react';

interface MenuCardProps {
  item: MenuItem;
  onClick: () => void;
  quantity: number;
  onAddToCart: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function MenuCard({ item, onClick, quantity, onAddToCart, onIncrement, onDecrement }: MenuCardProps) {
  const [imageError, setImageError] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Handle missing title
  const displayTitle = item.title || `Item ${item.id}`;
  
  // Handle price display
  const displayPrice = item.price === 0 
    ? 'Price on request' 
    : `$${item.price.toFixed(2)}`;

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart();
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    onIncrement();
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDecrement();
  };

  return (
    <div
      className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-900 hover:border-amber-900/50 transition-all group hover:shadow-2xl hover:shadow-amber-900/10"
    >
      {/* Image - clickable to view details */}
      <div 
        onClick={onClick}
        className="relative aspect-[4/3] bg-zinc-900 overflow-hidden cursor-pointer"
      >
        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-700">
            <ImageOff className="w-12 h-12 mb-2" />
            <span className="text-xs">Image unavailable</span>
          </div>
        ) : (
          <img
            src={item.img}
            alt={displayTitle}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        
        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-black/70 backdrop-blur-sm text-amber-400 text-xs rounded-full border border-amber-900/30">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title and Price - clickable to view details */}
        <div onClick={onClick} className="cursor-pointer mb-4">
          <h3 className={`mb-2 ${item.title ? 'text-white' : 'text-zinc-600 italic'}`}>
            {displayTitle}
          </h3>
          
          <span className={`${item.price === 0 ? 'text-zinc-500 text-sm italic' : 'text-amber-500'}`}>
            {displayPrice}
          </span>
        </div>

        {/* Add to Cart / Quantity Control */}
        {quantity === 0 ? (
          <button
            onClick={handleAddClick}
            className={`w-full py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-xl transition-all shadow-lg shadow-amber-900/30 hover:shadow-xl hover:shadow-amber-900/40 flex items-center justify-center gap-2 ${
              isAnimating ? 'animate-pulse-scale' : ''
            }`}
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add to Cart</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleDecrement}
              className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-all border border-zinc-800 hover:border-zinc-700 flex items-center justify-center"
            >
              <Minus className="w-4 h-4" />
            </button>
            
            <div className="flex-1 py-3 bg-amber-900/20 border border-amber-900/50 text-amber-400 rounded-xl flex items-center justify-center">
              <span>{quantity}</span>
            </div>
            
            <button
              onClick={handleIncrement}
              className="flex-1 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-xl transition-all shadow-lg shadow-amber-900/30 hover:shadow-xl hover:shadow-amber-900/40 flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}