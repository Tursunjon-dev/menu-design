import { X, ImageOff, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../App';
import { useState, useEffect } from 'react';

interface ItemDetailModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart?: (item: MenuItem) => void;
}

export function ItemDetailModal({ item, onClose, onAddToCart }: ItemDetailModalProps) {
  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const displayTitle = item.title || `Item ${item.id}`;
  const displayPrice = item.price === 0 
    ? 'Price on request' 
    : `$${item.price.toFixed(2)}`;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(item);
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
      }, 2000);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-8 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-zinc-950 border border-zinc-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl shadow-amber-900/10 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-zinc-900 hover:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-all border border-zinc-800 hover:border-amber-900/50 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Full Width Image */}
        <div className="relative aspect-[16/10] bg-zinc-900 overflow-hidden rounded-t-3xl">
          {imageError ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-zinc-700">
              <ImageOff className="w-16 h-16 mb-3" />
              <span className="text-sm">Image unavailable</span>
            </div>
          ) : (
            <img
              src={item.img}
              alt={displayTitle}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          )}

          {/* Category Badge Overlay */}
          <div className="absolute bottom-4 left-4">
            <span className="px-4 py-2 bg-black/80 backdrop-blur-md text-amber-400 rounded-full border border-amber-900/50 shadow-lg">
              {item.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className={`mb-2 ${item.title ? 'text-white' : 'text-zinc-600 italic'}`}>
                {displayTitle}
              </h2>
              <p className="text-zinc-500 text-sm">
                Category: {item.category}
              </p>
            </div>
          </div>

          <div className="border-t border-zinc-900 pt-6 mt-6">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400">Price</span>
              <span className={`text-2xl ${item.price === 0 ? 'text-zinc-500 italic text-lg' : 'text-amber-500'}`}>
                {displayPrice}
              </span>
            </div>
          </div>

          {/* Placeholder Info */}
          <div className="mt-6 p-4 bg-zinc-900/50 rounded-xl border border-zinc-900">
            <p className="text-zinc-500 text-sm text-center italic">
              Ask the waiter for details
            </p>
          </div>

          {/* Add to Cart Button */}
          {onAddToCart && (
            <button
              onClick={handleAddToCart}
              className={`w-full mt-6 py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 ${
                added
                  ? 'bg-emerald-900/30 border border-emerald-800/50 text-emerald-400'
                  : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white shadow-amber-900/30 hover:shadow-xl hover:shadow-amber-900/40'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{added ? 'Added to Cart!' : 'Add to Cart'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}