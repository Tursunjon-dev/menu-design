import { RefreshCw, Wifi, WifiOff, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TopBarProps {
  isOnline: boolean;
  lastSyncTime: string;
  onSync: () => void;
  cartItemCount?: number;
  onCartClick?: () => void;
}

export function TopBar({ isOnline, lastSyncTime, onSync, cartItemCount = 0, onCartClick }: TopBarProps) {
  const [prevCount, setPrevCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (cartItemCount > prevCount) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }
    setPrevCount(cartItemCount);
  }, [cartItemCount, prevCount]);

  return (
    <div className="bg-zinc-950 border-b border-zinc-900 px-8 py-5">
      <div className="flex items-center justify-between">
        {/* Restaurant Logo/Name */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
            <span className="text-xl">🍽️</span>
          </div>
          <div>
            <h1 className="text-amber-500 tracking-wide">RESTAURANT</h1>
            <p className="text-zinc-600 text-xs mt-0.5">Premium Menu</p>
          </div>
        </div>

        {/* Sync Button & Status */}
        <div className="flex items-center gap-4">
          {/* Online/Offline Status */}
          <div className="flex items-center gap-2">
            {isOnline ? (
              <>
                <Wifi className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-zinc-500">Online</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-zinc-600" />
                <span className="text-xs text-zinc-600">Offline</span>
              </>
            )}
          </div>

          {/* Cart Button */}
          {onCartClick && (
            <button
              onClick={onCartClick}
              className={`relative flex items-center gap-2 px-4 py-2 rounded-lg border bg-zinc-900 border-amber-900/30 text-amber-500 hover:bg-zinc-800 hover:border-amber-800/50 hover:shadow-lg hover:shadow-amber-900/10 transition-all ${
                isAnimating ? 'animate-pulse-scale' : ''
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center shadow-lg animate-scale-in">
                  {cartItemCount}
                </span>
              )}
            </button>
          )}

          {/* Sync Button */}
          <button
            onClick={onSync}
            disabled={!isOnline}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg border transition-all
              ${isOnline 
                ? 'bg-zinc-900 border-amber-900/30 text-amber-500 hover:bg-zinc-800 hover:border-amber-800/50 hover:shadow-lg hover:shadow-amber-900/10' 
                : 'bg-zinc-950 border-zinc-900 text-zinc-700 cursor-not-allowed'
              }
            `}
          >
            <RefreshCw className="w-4 h-4" />
            <div className="flex flex-col items-start">
              <span className="text-xs">Sync</span>
              <span className="text-[10px] text-zinc-600">
                Last: {lastSyncTime}
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}