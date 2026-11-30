import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MenuItem } from '../../types';
import { ShoppingBag, Wine, Flame, ChevronDown, ChevronUp } from 'lucide-react';

interface DishCardProps {
  dish: MenuItem;
}

export const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const { addToCart } = useApp();
  const [showMeters, setShowMeters] = useState(false);

  return (
    <div
      data-cursor="DISH"
      className="group rounded-3xl bg-charcoal/90 border border-champagne/15 hover:border-moltenGold/50 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-[0_16px_40px_rgba(0,0,0,0.7),0_0_24px_rgba(229,169,60,0.15)] flex flex-col justify-between"
    >
      <div>
        {/* Image header */}
        <div className="relative h-56 w-full overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />

          {/* Tags */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
            {dish.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-obsidian/85 border border-moltenGold/30 text-[10px] font-bold uppercase tracking-wider text-moltenGold backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Spice indicators */}
          {dish.spice > 0 && (
            <div className="absolute top-4 right-4 flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-obsidian/85 border border-emberOrange/40 backdrop-blur-md">
              {[...Array(dish.spice)].map((_, i) => (
                <Flame key={i} className="w-3 h-3 text-emberOrange fill-emberOrange" />
              ))}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-4">
          <div>
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emberOrange">
                {dish.category}
              </span>
              <span className="font-editorial text-2xl font-bold text-moltenGold">
                ${dish.price}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-bold text-champagne mt-1 group-hover:text-amber-200 transition-colors">
              {dish.name}
            </h3>
            <p className="text-xs text-muted mt-2 leading-relaxed font-light">
              {dish.notes}
            </p>
          </div>

          {/* Wood and Pairing */}
          <div className="pt-3 border-t border-champagne/10 space-y-1.5 text-xs text-muted">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-moltenGold font-semibold">
                Wood:
              </span>
              <span className="text-champagne/90">{dish.woodProfile}</span>
            </div>
            <div className="flex items-center gap-2">
              <Wine className="w-3.5 h-3.5 text-moltenGold flex-shrink-0" />
              <span className="text-champagne/80 truncate">{dish.pairing}</span>
            </div>
          </div>

          {/* Expandable flavor meters toggle */}
          <div className="pt-2">
            <button
              onClick={() => setShowMeters(!showMeters)}
              className="text-[11px] uppercase tracking-wider text-moltenGold hover:text-amber-200 flex items-center gap-1 font-semibold transition-colors"
            >
              <span>{showMeters ? 'Hide Flavor Meters' : 'View Flavor Meters'}</span>
              {showMeters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showMeters && (
              <div className="mt-3 p-3.5 rounded-2xl bg-surface border border-champagne/10 space-y-2 animate-fadeIn">
                <div>
                  <div className="flex justify-between text-[10px] uppercase text-muted mb-1">
                    <span>Smoke</span>
                    <span className="text-champagne">{dish.meters.smoke}%</span>
                  </div>
                  <div className="h-1 bg-champagne/10 rounded-full overflow-hidden">
                    <div className="h-full bg-moltenGold" style={{ width: `${dish.meters.smoke}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] uppercase text-muted mb-1">
                    <span>Char</span>
                    <span className="text-champagne">{dish.meters.char}%</span>
                  </div>
                  <div className="h-1 bg-champagne/10 rounded-full overflow-hidden">
                    <div className="h-full bg-emberOrange" style={{ width: `${dish.meters.char}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] uppercase text-muted mb-1">
                    <span>Richness</span>
                    <span className="text-champagne">{dish.meters.richness}%</span>
                  </div>
                  <div className="h-1 bg-champagne/10 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-200" style={{ width: `${dish.meters.richness}%` }} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Order CTA */}
      <div className="px-6 pb-6 pt-2">
        <button
          onClick={(e) => addToCart(dish, e)}
          data-cursor="ORDER"
          className="w-full py-3 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-[0_0_20px_rgba(255,90,31,0.5)] transition-all transform active:scale-95 btn-sheen"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Order · ${dish.price}</span>
        </button>
      </div>
    </div>
  );
};
