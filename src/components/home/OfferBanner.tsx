import React from 'react';
import { ScratchCard } from '../common/ScratchCard';
import { useApp } from '../../context/AppContext';
import { Flame, Sparkles } from 'lucide-react';

export const OfferBanner: React.FC = () => {
  const { navigateTo, setIsOfferModalOpen } = useApp();

  const handleReserveClick = () => {
    const el = document.getElementById('reserve-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('reserve');
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-obsidian via-[#140e0b] to-obsidian border-b border-champagne/10 overflow-hidden">
      {/* Background ambient fire glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emberOrange/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="conic-glow relative rounded-[2.5rem] bg-gradient-to-br from-charcoal via-[#1a130e] to-obsidian p-8 sm:p-14 text-center overflow-hidden shadow-2xl border border-moltenGold/40 space-y-8">
          {/* Header */}
          <div className="space-y-3">
            <span className="relative z-10 text-xs uppercase tracking-[0.32em] text-moltenGold font-bold inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Exclusive Ad Campaign Offer</span>
            </span>
            <h2 className="relative z-10 font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold text-champagne max-w-3xl mx-auto leading-tight">
              Unlock Your Complimentary Smoked Old Fashioned or Wagyu Tartare
            </h2>
            <p className="relative z-10 text-muted text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
              Ignite our golden wax seal to reveal your private VIP invitation code, or lock in a front-row Chef's Counter table for tonight.
            </p>
          </div>

          {/* Interactive Scratch-to-Reveal Golden Foil Card embedded directly */}
          <div className="max-w-xl mx-auto relative z-10">
            <ScratchCard showReserveButton={true} />
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setIsOfferModalOpen(true)}
              data-cursor="IGNITE"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-[0_0_25px_rgba(255,90,31,0.5)] transition-all flex items-center gap-2 btn-sheen"
            >
              <Flame className="w-4 h-4" />
              <span>Open Fullscreen VIP Seal Modal</span>
            </button>
            <button
              onClick={handleReserveClick}
              data-cursor="BOOK"
              className="px-7 py-3.5 rounded-2xl bg-obsidian/90 hover:bg-surface border border-champagne/20 text-champagne font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              Reserve Tonight's Table
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
