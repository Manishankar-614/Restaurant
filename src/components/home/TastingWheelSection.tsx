import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WHEEL_DISHES } from '../../data/restaurantData';
import { sound } from '../../utils/audio';
import { ChevronLeft, ChevronRight, ShoppingBag, Utensils } from 'lucide-react';

export const TastingWheelSection: React.FC = () => {
  const { addToCart } = useApp();
  const [wheelIdx, setWheelIdx] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  const currentDish = WHEEL_DISHES[wheelIdx];

  const handleStep = (delta: number) => {
    sound.playClick();
    setIsSpinning(true);
    setTimeout(() => {
      setWheelIdx((prev) => (prev + delta + WHEEL_DISHES.length) % WHEEL_DISHES.length);
      setIsSpinning(false);
    }, 200);
  };

  const handleSelect = (idx: number) => {
    if (idx === wheelIdx) return;
    sound.playClick();
    setIsSpinning(true);
    setTimeout(() => {
      setWheelIdx(idx);
      setIsSpinning(false);
    }, 200);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-obsidian overflow-hidden border-b border-champagne/10">
      {/* Ambient center radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-moltenGold/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-moltenGold/30 text-[11px] font-bold uppercase tracking-[0.25em] text-moltenGold">
            <Utensils className="w-3.5 h-3.5" />
            <span>Curated Progression</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-champagne tracking-tight">
            The Chef's Tasting Carousel
          </h2>
          <p className="text-base text-muted max-w-xl mx-auto font-light leading-relaxed">
            A continuous orbit through our signature 5-course wood-fired progression, from raw cherrywood-kissed starters to torched dessert ganache.
          </p>
        </div>

        {/* Carousel Center Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left / Center Platter Orbit */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
              {/* Outer Orbit Line with rotating dashed border */}
              <div className="absolute inset-0 rounded-full border border-dashed border-moltenGold/30 animate-spin-slow pointer-events-none" />

              {/* Glowing Inner Platter Rim */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-charcoal via-surface to-charcoal border-2 border-moltenGold/40 shadow-[0_0_50px_rgba(229,169,60,0.2)]" />

              {/* Platter Image */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden shadow-2xl border-2 border-champagne/20">
                <img
                  src={currentDish.image}
                  alt={currentDish.name}
                  className={`w-full h-full object-cover transition-all duration-500 ease-out ${
                    isSpinning ? 'rotate-45 scale-90 opacity-20' : 'rotate-0 scale-100 opacity-100'
                  }`}
                />
              </div>

              {/* Course Dots Orbit */}
              <div className="absolute -bottom-6 flex items-center gap-2 bg-charcoal/90 border border-champagne/15 px-4 py-2 rounded-full backdrop-blur-md">
                {WHEEL_DISHES.map((d, i) => (
                  <button
                    key={d.id}
                    onClick={() => handleSelect(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === wheelIdx
                        ? 'w-7 h-2.5 bg-emberOrange'
                        : 'w-2.5 h-2.5 bg-champagne/20 hover:bg-champagne/50'
                    }`}
                    aria-label={`Go to course ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.25em] text-emberOrange">
                Course 0{wheelIdx + 1} &bull; {currentDish.category}
              </span>
              <h3 className="font-editorial text-4xl sm:text-5xl font-bold text-champagne mt-2">
                {currentDish.name}
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed mt-4 max-w-xl font-light">
                {currentDish.notes}
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              <span className="px-3 py-1 rounded-full bg-charcoal border border-champagne/15 text-xs text-amber-200 font-medium">
                {currentDish.woodProfile}
              </span>
              {currentDish.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-charcoal/80 border border-champagne/10 text-xs text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Controls & Add to Order */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleStep(-1)}
                  data-cursor="PREV"
                  className="p-3.5 rounded-full bg-charcoal hover:bg-surface border border-champagne/15 hover:border-moltenGold text-champagne transition-all"
                  aria-label="Previous course"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleStep(1)}
                  data-cursor="NEXT"
                  className="p-3.5 rounded-full bg-charcoal hover:bg-surface border border-champagne/15 hover:border-moltenGold text-champagne transition-all"
                  aria-label="Next course"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <button
                onClick={(e) => addToCart(currentDish, e)}
                data-cursor="ORDER"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-[0_0_30px_rgba(255,90,31,0.55)] transition-all flex items-center justify-center gap-2 btn-sheen"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Order &bull; ${currentDish.price}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
