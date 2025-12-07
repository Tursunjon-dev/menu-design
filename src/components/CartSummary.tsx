import { ShoppingBag } from 'lucide-react';

interface CartSummaryProps {
  subtotal: number;
  tax: number;
  total: number;
  onPlaceOrder: () => void;
}

export function CartSummary({ subtotal, tax, total, onPlaceOrder }: CartSummaryProps) {
  return (
    <div className="bg-zinc-950 rounded-2xl border border-zinc-900 p-6">
      {/* Summary Lines */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-zinc-400">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center justify-between text-zinc-400 text-sm">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="border-t border-zinc-900 pt-3 mt-3">
          <div className="flex items-center justify-between">
            <span className="text-white">Total</span>
            <span className="text-amber-500 text-xl">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <button
        onClick={onPlaceOrder}
        className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white py-4 rounded-xl transition-all shadow-lg shadow-amber-900/30 hover:shadow-xl hover:shadow-amber-900/40 flex items-center justify-center gap-2 group"
      >
        <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
        <span>Place Order</span>
      </button>

      <p className="text-zinc-600 text-xs text-center mt-4">
        Your order will be sent to the kitchen
      </p>
    </div>
  );
}
