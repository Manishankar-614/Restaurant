import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { MENU_ITEMS } from '../../data/restaurantData';
import { Search, ShoppingBag, Plus, Minus, Trash2, X, Sparkles } from 'lucide-react';

const CATEGORIES = ['All Items', 'Steaks', 'Seafood', 'Cocktails', 'Wine'] as const;

export const MenuSectionWithCart: React.FC = () => {
  const {
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    cartSubtotal,
    promoDiscount,
    cartTotal,
    applyPromoCode,
    promoApplied,
    showToast,
    navigateTo
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [promoInput, setPromoInput] = useState('EMBERFREE');

  // Filter dishes based on category and search
  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((dish) => {
      if (activeCategory === 'Steaks') {
        if (!dish.name.toLowerCase().includes('ribeye') && !dish.name.toLowerCase().includes('tartare') && dish.category !== 'Live-Fire Cuts') return false;
      } else if (activeCategory === 'Seafood') {
        if (!dish.name.toLowerCase().includes('octopus') && !dish.name.toLowerCase().includes('cod')) return false;
      } else if (activeCategory === 'Cocktails') {
        if (dish.category !== 'Smoked Cocktails') return false;
      } else if (activeCategory === 'Wine') {
        if (dish.category !== 'Smoked Cocktails' && dish.category !== 'Desserts') return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          dish.name.toLowerCase().includes(q) ||
          dish.woodProfile.toLowerCase().includes(q) ||
          dish.notes.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromoCode(promoInput);
    }
  };

  const handleCheckout = () => {
    showToast('Your order has been sent to the wood-fired hearth!', 'check');
    const el = document.getElementById('reserve-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('reserve');
    }
  };

  return (
    <section id="menu-section" className="relative py-24 sm:py-32 bg-obsidian border-b border-champagne/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emberOrange/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header & Search (Video 00:06) */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-6 border-b border-champagne/15">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.32em] text-moltenGold block">
              Curated Hearth Offerings
            </span>
            <h2 className="font-cinzel text-3xl sm:text-5xl font-bold tracking-wider text-champagne mt-1">
              WOOD-FIRED MENU
            </h2>
          </div>

          {/* Search Bar (Video 00:06) */}
          <div className="relative w-full md:w-84">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cuts, wood, flavors..."
              className="w-full pl-11 pr-10 py-3 rounded-full bg-charcoal border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-champagne"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills (Video 00:06: All Items, Steaks, Seafood, Cocktails, Wine) */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian font-bold shadow-[0_0_20px_rgba(229,169,60,0.4)] scale-105'
                    : 'bg-charcoal/80 border border-champagne/15 text-muted hover:text-champagne hover:border-champagne/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Split Grid: Dishes Grid on Left + Active Side Cart Drawer on Right (Video 00:06) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Dishes Grid */}
          <div className={`${cart.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'} grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 transition-all duration-300`}>
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="group rounded-3xl bg-charcoal/90 border border-champagne/15 hover:border-moltenGold/60 p-4 flex flex-col justify-between shadow-xl transition-all duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(229,169,60,0.15)]"
              >
                <div>
                  {/* Round Dish Image with Floating Price Pill (Video 00:06) */}
                  <div className="relative h-44 rounded-2xl overflow-hidden mb-3.5 bg-obsidian">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute top-2.5 left-2.5 px-3 py-0.5 rounded-full bg-obsidian/90 border border-moltenGold/40 text-[10px] font-bold uppercase tracking-wider text-moltenGold backdrop-blur-md">
                      ${dish.price}
                    </div>
                  </div>

                  <h3 className="font-editorial text-xl font-bold text-champagne line-clamp-1 group-hover:text-amber-200 transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-[11px] text-muted line-clamp-2 mt-1 font-light leading-snug">
                    {dish.notes}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-champagne/10 flex items-center justify-between">
                  <span className="text-[10px] text-amber-200/90 font-medium truncate max-w-[140px]">
                    {dish.woodProfile}
                  </span>
                  <button
                    onClick={(e) => addToCart(dish, e)}
                    className="px-4 py-1.5 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm hover:shadow-[0_0_15px_rgba(255,90,31,0.5)] transition-all active:scale-95 btn-sheen"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Active Side Cart Drawer (Video 00:06) */}
          {cart.length > 0 && (
            <div className="lg:col-span-4 rounded-3xl bg-charcoal border-2 border-moltenGold/40 p-6 shadow-2xl space-y-6 sticky top-28 backdrop-blur-xl">
              {/* Cart Drawer Header (Video 00:06) */}
              <div className="flex items-center justify-between pb-4 border-b border-champagne/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-moltenGold/20 border border-moltenGold/40 flex items-center justify-center text-moltenGold">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <h3 className="font-cinzel text-xl font-bold text-champagne tracking-wider">
                    Cart Drawer
                  </h3>
                </div>
                <span className="px-3 py-0.5 rounded-full bg-emberOrange/20 border border-emberOrange/40 text-emberOrange text-xs font-bold">
                  {cart.reduce((s, i) => s + i.quantity, 0)} Items
                </span>
              </div>

              {/* Items List (Video 00:06) */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-surface border border-champagne/10 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-champagne truncate">{item.name}</p>
                      <span className="text-moltenGold font-editorial font-bold text-sm block mt-0.5">
                        ${item.price * quantity}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-6 h-6 rounded-full bg-charcoal border border-champagne/20 flex items-center justify-center text-champagne hover:border-moltenGold transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-xs w-4 text-center">{quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-6 h-6 rounded-full bg-charcoal border border-champagne/20 flex items-center justify-center text-champagne hover:border-moltenGold transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted hover:text-red-400 p-1 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Form (Video 00:06: EMBERFREE) */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo Code"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-champagne/15 text-xs text-champagne uppercase placeholder:normal-case focus:outline-none focus:border-moltenGold"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-charcoal hover:bg-surface border border-champagne/20 text-xs font-bold uppercase tracking-wider text-champagne transition-colors"
                >
                  Apply
                </button>
              </form>

              {/* Calculations (Video 00:06: Total promo: -$15.00, Total: $128.00) */}
              <div className="space-y-1.5 text-xs text-muted pt-3 border-t border-champagne/10">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-champagne">${cartSubtotal}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Total promo:</span>
                    </span>
                    <span>-${promoDiscount || 15}.00</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-cinzel font-bold text-champagne pt-2 border-t border-champagne/10">
                  <span>Total:</span>
                  <span className="text-2xl text-moltenGold">${cartTotal}</span>
                </div>
              </div>

              {/* Big Gold Button (Video 00:06: Order Now / Checkout) */}
              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-full bg-gradient-to-r from-moltenGold via-amber-400 to-emberOrange text-obsidian text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-[0_0_25px_rgba(255,90,31,0.6)] transition-all btn-sheen"
              >
                Checkout &bull; Reserve Table
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
