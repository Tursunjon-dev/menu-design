import { Minus, Plus, Trash2, ImageOff } from 'lucide-react';
import { CartItemData } from './Cart';
import { useState } from 'react';

interface CartItemProps {
  item: CartItemData;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemove: (itemId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const [imageError, setImageError] = useState(false);

  const displayTitle = item.title || 'Item';
  const displayPrice = item.price === 0 ? 'Ask' : `$${item.price.toFixed(2)}`;
  const itemTotal = item.price * item.quantity;

  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrease = () => {
    onUpdateQuantity(item.id, item.quantity + 1);
  };

  return (
    <div className="bg-zinc-950 rounded-xl border border-zinc-900 p-4 hover:border-zinc-800 transition-all group">
      <div className="flex gap-4">
        {/* Image Preview */}
        <div className="relative w-24 h-24 bg-zinc-900 rounded-lg overflow-hidden flex-shrink-0">
          {imageError ? (
            <div className="w-full h-full flex items-center justify-center text-zinc-700">
              <ImageOff className="w-8 h-8" />
            </div>
          ) : (
            <img
              src={item.img}
              alt={displayTitle}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className={`mb-1 ${item.title ? 'text-white' : 'text-zinc-600 italic'}`}>
              {displayTitle}
            </h3>
            <p className="text-zinc-500 text-sm">{item.category}</p>
          </div>

          <div className="flex items-center justify-between mt-2">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleDecrease}
                className="w-8 h-8 bg-zinc-900 hover:bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white transition-all border border-zinc-800 hover:border-zinc-700"
              >
                <Minus className="w-4 h-4" />
              </button>
              
              <span className="w-8 text-center text-white">{item.quantity}</span>
              
              <button
                onClick={handleIncrease}
                className="w-8 h-8 bg-zinc-900 hover:bg-amber-900/30 rounded-lg flex items-center justify-center text-zinc-400 hover:text-amber-500 transition-all border border-zinc-800 hover:border-amber-900/50"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="text-zinc-500 text-xs">{displayPrice} each</p>
              <p className={`mt-0.5 ${item.price === 0 ? 'text-zinc-500 text-sm italic' : 'text-amber-500'}`}>
                {item.price === 0 ? 'Price on request' : `$${itemTotal.toFixed(2)}`}
              </p>
            </div>
          </div>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => onRemove(item.id)}
          className="w-9 h-9 bg-zinc-900 hover:bg-red-950/30 rounded-lg flex items-center justify-center text-zinc-600 hover:text-red-500 transition-all border border-zinc-900 hover:border-red-900/30 opacity-0 group-hover:opacity-100"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
