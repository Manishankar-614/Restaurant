import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Flame } from 'lucide-react';

export const StickyVipBadge: React.FC = () => {
  const { setIsOfferModalOpen } = useApp();
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // Smart scroll: hide while browsing the hero so hero buttons have 100% unobstructed room
      setIsVisible(window.scrollY > 340);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => setIsOfferModalOpen(true)}
      aria-label="Claim Exclusive VIP Offer"
      className={`fixed bottom-6 left-6 z-[150] flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-charcoal/95 border border-champagne/40 backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.9),0_0_22px_rgba(255,90,31,0.35)] hover:scale-105 hover:border-goldLight transition-all duration-500 text-left group cursor-pointer ${
        isVisible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-10 opacity-0 pointer-events-none'
      }`}
    >
      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-goldLight via-champagne to-emberOrange flex items-center justify-center text-obsidian shadow-sm shrink-0 group-hover:rotate-6 transition-transform">
        <Flame className="w-4 h-4 fill-current text-obsidian" />
      </span>
      <div className="leading-tight pr-1">
        <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-goldLight font-bold">
          Exclusive Ad Gift
        </span>
        <span className="block text-xs font-bold text-bone tracking-wide">
          CLAIM VIP OFFER
        </span>
      </div>
    </button>
  );
};
