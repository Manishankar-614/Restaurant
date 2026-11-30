import React from 'react';
import { useApp } from '../../context/AppContext';
import { ScratchCard } from '../common/ScratchCard';
import { X, Sparkles } from 'lucide-react';

export const ScratchFoilModal: React.FC = () => {
  const { isOfferModalOpen, setIsOfferModalOpen } = useApp();

  if (!isOfferModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={() => setIsOfferModalOpen(false)}
        className="absolute inset-0 bg-obsidian/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-lg rounded-[2.5rem] bg-charcoal border border-moltenGold/50 p-6 sm:p-8 backdrop-blur-xl shadow-2xl animate-scaleIn space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-champagne/10">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-moltenGold" />
            <h3 className="font-editorial text-2xl font-bold text-champagne">
              The Chef's Secret Ember Foil
            </h3>
          </div>
          <button
            onClick={() => setIsOfferModalOpen(false)}
            className="p-2 rounded-full bg-surface text-muted hover:text-champagne transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-muted leading-relaxed text-center font-light">
          Swipe across the molten gold seal below with your pointer or touch to unlock your private 15% VIP privilege.
        </p>

        {/* Reusable Scratch Card */}
        <ScratchCard onSuccess={() => {}} showReserveButton={true} />
      </div>
    </div>
  );
};
