import React, { useState } from 'react';
import { WOOD_SOMMELIER, MENU_ITEMS, WoodSommelierItem } from '../../data/restaurantData';
import { useApp } from '../../context/AppContext';
import { Sparkles, Wine, UtensilsCrossed, Plus } from 'lucide-react';

export const WoodSommelierSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isSwapping, setIsSwapping] = useState<boolean>(false);
  const { addToCart, showToast } = useApp();

  const currentWood: WoodSommelierItem = WOOD_SOMMELIER[selectedIdx] || WOOD_SOMMELIER[0];
  const matchedDish = MENU_ITEMS.find((d) => d.id === currentWood.dishId) || MENU_ITEMS[0];
  const matchedDrink = MENU_ITEMS.find((d) => d.id === currentWood.drinkId) || MENU_ITEMS[8];
  const duoTotal = matchedDish.price + matchedDrink.price;

  const handleSelectWood = (idx: number) => {
    if (idx === selectedIdx) return;
    setIsSwapping(true);
    setTimeout(() => {
      setSelectedIdx(idx);
      setIsSwapping(false);
    }, 180);
  };

  const handleOrderPairing = (ev: React.MouseEvent) => {
    addToCart(matchedDish, ev);
    setTimeout(() => {
      addToCart(matchedDrink, ev);
    }, 160);
    showToast(`Added ${currentWood.name} Dish & Cocktail Pairing!`, 'sparkles');
  };

  return (
    <section className="relative py-20 border-y border-bone/10 overflow-hidden bg-charcoal/45">
      {/* Ambient background glow dynamically updated based on active timber */}
      <div
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: currentWood.glow }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.32em] text-champagne font-bold">
              Interactive Tasting Module
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-bone mt-2">
              Wood &amp; Smoke Sommelier
            </h2>
          </div>
          <p className="text-muted text-sm sm:text-base max-w-md">
            Select a live hearth timber to inspect its burn temperature, aroma profile, and our chef's matched dish &amp; cocktail pairing.
          </p>
        </div>

        {/* 4 Timber Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
          {WOOD_SOMMELIER.map((timber, idx) => {
            const isActive = idx === selectedIdx;
            return (
              <button
                key={timber.id}
                type="button"
                onClick={() => handleSelectWood(idx)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-champagne/20 to-emberOrange/15 border-champagne text-bone shadow-[0_0_24px_rgba(255,90,31,0.35)] scale-[1.02]'
                    : 'bg-charcoal/80 border-bone/12 text-muted hover:border-champagne/40 hover:text-bone'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-champagne">
                    Timber 0{idx + 1}
                  </span>
                  <span className="font-mono text-xs font-bold text-emberOrange">
                    {timber.temp}
                  </span>
                </div>
                <div className="font-editorial text-lg font-bold text-bone">
                  {timber.name}
                </div>
                <div className="text-xs text-muted truncate mt-0.5">
                  {timber.origin}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Inspection Panel */}
        <div
          className={`rounded-[2rem] bg-charcoal/95 backdrop-blur-xl border border-champagne/25 p-6 sm:p-9 shadow-2xl transition-all duration-300 ${
            isSwapping ? 'opacity-0 scale-[0.98] translate-y-2' : 'opacity-100 scale-100 translate-y-0'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Burn Metrics & 4 Flavor Meters */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-bone/12">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-champagne font-bold">
                    {currentWood.origin}
                  </span>
                  <h3 className="font-editorial text-4xl font-bold text-bone mt-1">
                    {currentWood.name}
                  </h3>
                </div>
                <div className="flex gap-2.5">
                  <div className="px-3.5 py-2 rounded-xl bg-obsidian border border-bone/12 text-center">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-muted">
                      Burn Temp
                    </span>
                    <span className="font-mono text-sm font-bold text-emberOrange">
                      {currentWood.temp}
                    </span>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-obsidian border border-bone/12 text-center">
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-muted">
                      Duration
                    </span>
                    <span className="font-mono text-sm font-bold text-goldLight">
                      {currentWood.burnTime}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {currentWood.notes}
              </p>

              {/* 4 Interactive Flavor Characteristic Meters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-muted">Smokiness</span>
                    <span className="text-goldLight font-bold">{currentWood.meters.smoke}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-obsidian overflow-hidden border border-bone/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-champagne to-emberOrange transition-all duration-700"
                      style={{ width: `${currentWood.meters.smoke}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-muted">Sweetness</span>
                    <span className="text-amber-300 font-bold">{currentWood.meters.sweet}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-obsidian overflow-hidden border border-bone/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 to-champagne transition-all duration-700"
                      style={{ width: `${currentWood.meters.sweet}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-muted">Char Heat</span>
                    <span className="text-emberOrange font-bold">{currentWood.meters.char}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-obsidian overflow-hidden border border-bone/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-700"
                      style={{ width: `${currentWood.meters.char}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-muted">Earthiness</span>
                    <span className="text-emerald-400 font-bold">{currentWood.meters.earth}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-obsidian overflow-hidden border border-bone/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-amber-300 transition-all duration-700"
                      style={{ width: `${currentWood.meters.earth}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Matched Dish & Cocktail Pairing Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-bone/10">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-champagne font-bold">
                  Chef's Recommended Wood Pairing
                </span>
                <span className="font-mono text-xs text-muted flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-goldLight" />
                  Harmonized Smoke Profile
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Matched Dish Card */}
                <div className="p-3.5 rounded-2xl bg-obsidian/80 border border-bone/10 flex items-center gap-3.5 group hover:border-champagne/40 transition-colors">
                  <img
                    src={matchedDish.image}
                    alt={matchedDish.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-bone/10 group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80';
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted flex items-center gap-1">
                      <UtensilsCrossed className="w-2.5 h-2.5 text-champagne" />
                      Main Course
                    </span>
                    <h4 className="font-editorial text-sm font-bold text-bone truncate mt-0.5">
                      {matchedDish.name}
                    </h4>
                    <span className="font-mono text-xs font-bold text-goldLight mt-1 block">
                      ${matchedDish.price}
                    </span>
                  </div>
                </div>

                {/* Matched Cocktail Card */}
                <div className="p-3.5 rounded-2xl bg-obsidian/80 border border-bone/10 flex items-center gap-3.5 group hover:border-champagne/40 transition-colors">
                  <img
                    src={matchedDrink.image}
                    alt={matchedDrink.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-bone/10 group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=300&q=80';
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-muted flex items-center gap-1">
                      <Wine className="w-2.5 h-2.5 text-emberOrange" />
                      Hearth Elixir
                    </span>
                    <h4 className="font-editorial text-sm font-bold text-bone truncate mt-0.5">
                      {matchedDrink.name}
                    </h4>
                    <span className="font-mono text-xs font-bold text-goldLight mt-1 block">
                      ${matchedDrink.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Pairing Action Box */}
              <div className="p-4 rounded-2xl bg-surface/70 border border-champagne/30 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted block">
                    Complete Wood-Matched Duo
                  </span>
                  <span className="font-mono text-lg font-bold text-goldLight">
                    ${duoTotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleOrderPairing}
                  className="btn-sheen px-6 py-3 rounded-xl bg-gradient-to-r from-goldLight via-champagne to-emberOrange text-obsidian font-mono font-extrabold text-xs uppercase tracking-[0.16em] shadow-[0_0_20px_rgba(255,90,31,0.35)] hover:shadow-[0_0_28px_rgba(255,90,31,0.6)] flex items-center gap-2 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Order Pairing Duo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
