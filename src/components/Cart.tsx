import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { MenuItem } from '../App';

export interface CartItemData extends MenuItem {
  quantity: number;
}

interface CartProps {
  cartItems: CartItemData[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onBack: () => void;
  onPlaceOrder: () => void;
}

export function Cart({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onBack,
  onPlaceOrder 
}: CartProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="bg-zinc-950 border-b border-zinc-900 px-8 py-5 sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-zinc-900 hover:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-all border border-zinc-800 hover:border-zinc-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-amber-500">Your Cart</h1>
                <p className="text-zinc-600 text-xs mt-0.5">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-8">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-zinc-700" />
            </div>
            <p className="text-zinc-500">Your cart is empty</p>
            <button
              onClick={onBack}
              className="mt-4 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg border border-zinc-800 hover:border-zinc-700 transition-all"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cart Items List */}
            <div className="space-y-3">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemove={onRemoveItem}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-zinc-900 my-8"></div>

            {/* Cart Summary */}
            <CartSummary
              subtotal={subtotal}
              tax={tax}
              total={total}
              onPlaceOrder={onPlaceOrder}
            />
          </div>
        )}
      </div>
    </div>
  );
}
