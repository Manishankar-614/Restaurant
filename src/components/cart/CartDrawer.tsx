import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { X, Trash2, Plus, Minus, ShoppingBag, Flame, Sparkles, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartSubtotal,
    promoDiscount,
    cartTotal,
    updateQty,
    removeFromCart,
    clearCart,
    applyPromoCode,
    promoApplied,
    showToast,
    navigateTo
  } = useApp();

  const [inputCode, setInputCode] = useState('');

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      applyPromoCode(inputCode);
      setInputCode('');
    }
  };

  const handlePlaceOrder = () => {
    sound.playChime();

    // Trigger celebration confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E5A93C', '#FF5A1F', '#FCD34D', '#FFFFFF']
    });

    showToast('Your order has been fired into the hearth kitchen!', 'fire');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[180] overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-md transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="absolute top-0 right-0 bottom-0 w-full max-w-md bg-charcoal border-l border-champagne/15 shadow-2xl flex flex-col justify-between animate-slideLeft z-10">
        {/* Drawer Header */}
        <div className="p-6 border-b border-champagne/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-moltenGold/20 border border-moltenGold/40 flex items-center justify-center text-moltenGold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-bold text-champagne">
                Your Hearth Order
              </h2>
              <span className="text-[10px] uppercase tracking-wider text-muted">
                Tableside &bull; Course Prep
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full bg-surface text-muted hover:text-champagne transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length > 0 ? (
            cart.map(({ item, quantity }) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-surface border border-champagne/10 flex items-center justify-between gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-champagne/10 flex-shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="font-editorial text-lg font-bold text-champagne truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-muted truncate">{item.woodProfile}</p>
                  <span className="text-sm font-editorial font-bold text-moltenGold block mt-1">
                    ${item.price * quantity}
                  </span>
                </div>

                {/* Quantity steppers */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-7 h-7 rounded-full bg-charcoal border border-champagne/20 flex items-center justify-center text-champagne hover:border-moltenGold transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-7 h-7 rounded-full bg-charcoal border border-champagne/20 flex items-center justify-center text-champagne hover:border-moltenGold transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1.5 text-muted hover:text-red-400 transition-colors ml-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 space-y-4">
              <Flame className="w-12 h-12 text-muted mx-auto opacity-50" />
              <h3 className="font-editorial text-2xl font-bold text-champagne">
                The Ledger is Empty
              </h3>
              <p className="text-xs text-muted max-w-xs mx-auto">
                No wood-fired delicacies added yet. Browse our signature cuts, octopus, and smoked cocktails.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('menu');
                }}
                className="px-6 py-2.5 rounded-full bg-moltenGold text-obsidian text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <span>Browse Menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-champagne/10 bg-obsidian/70 space-y-4">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Promo code (e.g. EMBER15)..."
                className="flex-1 px-4 py-2 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne uppercase placeholder:normal-case placeholder:text-muted/60 focus:outline-none focus:border-moltenGold"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-charcoal hover:bg-surface border border-champagne/20 text-xs text-champagne font-semibold transition-colors"
              >
                Apply
              </button>
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-muted pt-2 border-t border-champagne/10">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-champagne">${cartSubtotal}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-moltenGold font-medium">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>VIP Privilege (15%)</span>
                  </span>
                  <span>-${promoDiscount}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-editorial font-bold text-champagne pt-2 border-t border-champagne/10">
                <span>Total Due</span>
                <span className="text-2xl text-moltenGold">${cartTotal}</span>
              </div>
            </div>

            {/* Order Action */}
            <button
              onClick={handlePlaceOrder}
              data-cursor="ORDER"
              className="w-full py-4 rounded-full bg-gradient-to-r from-moltenGold via-amber-400 to-emberOrange text-obsidian text-xs font-bold uppercase tracking-[0.2em] shadow-[0_6px_25px_rgba(229,169,60,0.4)] hover:shadow-[0_8px_32px_rgba(255,90,31,0.6)] transition-all flex items-center justify-center gap-2 btn-sheen"
            >
              <Flame className="w-4 h-4" />
              <span>Fire Order to Hearth Kitchen</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
