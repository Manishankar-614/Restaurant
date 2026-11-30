import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MENU_ITEMS } from '../../data/restaurantData';
import { MenuItem } from '../../types';
import { ChevronLeft, ChevronRight, Flame, Wine, Plus, Sparkles } from 'lucide-react';

interface SignatureCardProps {
  dish: MenuItem;
  isCenter: boolean;
  onAddToCart: (dish: MenuItem, e: React.MouseEvent) => void;
}

const SignatureCard: React.FC<SignatureCardProps> = ({
  dish,
  isCenter,
  onAddToCart,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTapped, setIsTapped] = useState<boolean>(false);

  // Realistic UX: flips automatically on hover on desktop, or on tap on mobile
  const isFlipped = isHovered || isTapped;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsTapped((prev) => !prev)}
      className={`flip-card-scene relative h-[470px] w-full cursor-pointer transition-transform duration-500 [perspective:1200px] ${
        isCenter ? 'md:-translate-y-3' : 'md:translate-y-2'
      }`}
    >
      <div
        className="flip-card-inner relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
        style={{
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* FRONT FACE (Dish photo, title, quick add) */}
        <div
          className={`flip-card-face flip-card-front absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-[2.2rem] p-6 bg-gradient-to-b from-charcoal via-surface to-charcoal border flex flex-col justify-between shadow-2xl transition-all duration-300 ${
            isCenter
              ? 'border-moltenGold shadow-[0_0_40px_rgba(229,169,60,0.35)]'
              : 'border-champagne/15 hover:border-moltenGold/50'
          }`}
        >
          {/* Top Flame Circle Badge & Category */}
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-obsidian/90 border border-champagne/30 text-goldLight font-mono text-[10px] font-bold uppercase tracking-wider">
              {dish.category}
            </span>
            <div className="w-10 h-10 rounded-full bg-charcoal border border-moltenGold/40 flex items-center justify-center text-emberOrange shadow-[0_0_15px_rgba(255,90,31,0.4)]">
              <Flame className="w-5 h-5 fill-emberOrange" />
            </div>
          </div>

          {/* Center Round Plate Image */}
          <div className="relative w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-full overflow-hidden border-2 border-champagne/20 shadow-xl group">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent pointer-events-none" />
          </div>

          {/* Title & Price */}
          <div className="text-center space-y-1">
            <h3 className="font-editorial text-2xl font-bold text-champagne">
              {dish.name}
            </h3>
            <span className="font-editorial text-xl font-bold text-moltenGold block">
              ${dish.price}
            </span>
          </div>

          {/* Hover Prompt & Quick Add Button */}
          <div className="flex items-center gap-2">
            <div className="flex-1 py-2.5 rounded-full bg-obsidian/80 border border-champagne/30 text-center text-[10px] font-mono uppercase tracking-wider text-muted font-bold flex items-center justify-center gap-1.5 pointer-events-none">
              <Sparkles className="w-3 h-3 text-goldLight animate-pulse" />
              <span>Hover for Notes</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(dish, e);
              }}
              className="px-4 py-2.5 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 shadow-md hover:shadow-[0_0_20px_rgba(255,90,31,0.5)] transition-all transform active:scale-95 btn-sheen cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* BACK FACE (Reveals Tasting Sheet, Wood & Fire, Sommelier Pairing, and Flavor Gauges) */}
        <div className="flip-card-face flip-card-back absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[2.2rem] p-6 bg-gradient-to-br from-[#1c1511] via-[#0d0a08] to-[#201711] border-2 border-moltenGold/70 shadow-2xl flex flex-col justify-between text-left">
          <div>
            {/* Header */}
            <div className="border-b border-champagne/15 pb-2.5 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.22em] text-moltenGold block">
                  TASTING SHEET
                </span>
                <h4 className="font-editorial text-2xl font-bold text-champagne mt-0.5">
                  {dish.name}
                </h4>
              </div>
              <span className="font-mono text-lg font-bold text-moltenGold">
                ${dish.price}
              </span>
            </div>

            {/* Wood & Pairing */}
            <div className="mt-3 space-y-1.5 text-xs">
              <p className="text-amber-200/90 font-medium">
                <strong className="text-moltenGold">Wood:</strong> {dish.woodProfile}
              </p>
              <p className="text-muted flex items-center gap-1.5">
                <Wine className="w-3.5 h-3.5 text-moltenGold flex-shrink-0" />
                <span>PAIRING: {dish.pairing}</span>
              </p>
            </div>

            {/* Flavor Gauge Meters */}
            <div className="space-y-2.5 mt-5">
              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted font-semibold mb-1">
                  <span>Smoke</span>
                  <span className="text-champagne">{dish.meters.smoke}%</span>
                </div>
                <div className="h-1.5 bg-champagne/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-emberOrange rounded-full transition-all duration-700"
                    style={{ width: `${dish.meters.smoke}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted font-semibold mb-1">
                  <span>Char</span>
                  <span className="text-champagne">{dish.meters.char}%</span>
                </div>
                <div className="h-1.5 bg-champagne/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emberOrange to-red-500 rounded-full transition-all duration-700"
                    style={{ width: `${dish.meters.char}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted font-semibold mb-1">
                  <span>Richness</span>
                  <span className="text-champagne">{dish.meters.richness}%</span>
                </div>
                <div className="h-1.5 bg-champagne/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-moltenGold to-amber-200 rounded-full transition-all duration-700"
                    style={{ width: `${dish.meters.richness}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 1-Click Add to Order Button on the Back Face */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(dish, e);
            }}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg btn-sheen cursor-pointer hover:shadow-[0_0_25px_rgba(255,90,31,0.6)] active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Order &bull; ${dish.price}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const SignaturesSection: React.FC = () => {
  const { addToCart, navigateTo } = useApp();
  const [startIndex, setStartIndex] = useState(0);

  const dishes = MENU_ITEMS.filter((item) => item.featured);
  const total = dishes.length;

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const visibleDishes = [
    dishes[startIndex],
    dishes[(startIndex + 1) % total],
    dishes[(startIndex + 2) % total],
  ];

  return (
    <section className="relative py-20 bg-obsidian overflow-hidden border-b border-champagne/10">
      {/* Background ambient center fire glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emberOrange/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.32em] text-goldLight font-bold block mb-1">
              HOVER TO REVEAL TASTING SHEET &bull; TAP ON MOBILE
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-bone tracking-tight">
              Chef's Signatures
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('menu')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-goldLight hover:text-emberOrange transition-colors cursor-pointer group"
          >
            <span>Explore Full Seasonal Menu</span>
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </button>
        </div>

        {/* Carousel Container with Arrows */}
        <div className="relative flex items-center justify-center">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous dishes"
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-charcoal/90 border border-champagne/20 text-champagne hover:border-moltenGold hover:bg-surface flex items-center justify-center transition-all shadow-xl backdrop-blur-md cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Cards Row (3 Cards that flip smoothly on hover) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl px-4 sm:px-8">
            {visibleDishes.map((dish, idx) => {
              const isCenter = idx === 1;

              return (
                <SignatureCard
                  key={`${dish.id}-${idx}`}
                  dish={dish}
                  isCenter={isCenter}
                  onAddToCart={(d, e) => addToCart(d, e)}
                />
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next dishes"
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-charcoal/90 border border-champagne/20 text-champagne hover:border-moltenGold hover:bg-surface flex items-center justify-center transition-all shadow-xl backdrop-blur-md cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {dishes.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStartIndex(i)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                i === startIndex
                  ? 'w-7 h-2 bg-moltenGold shadow-[0_0_8px_rgba(229,169,60,0.8)]'
                  : 'w-2 h-2 bg-champagne/20 hover:bg-champagne/50'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
