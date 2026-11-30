import React, { useState } from 'react';
import { ReservationData } from '../../types';
import { useApp } from '../../context/AppContext';
import confetti from 'canvas-confetti';
import { X, QrCode, Sparkles, Check, Copy } from 'lucide-react';

interface VipPassModalProps {
  reservation: ReservationData;
  onClose: () => void;
}

export const VipPassModal: React.FC<VipPassModalProps> = ({ reservation, onClose }) => {
  const { showToast, applyPromoCode } = useApp();
  const [isScratched, setIsScratched] = useState(false);
  const [copied, setCopied] = useState(false);

  const promoCode = 'EMBERFREE';

  const handleReveal = () => {
    setIsScratched(true);
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#E5A93C', '#FF5A1F', '#FCD34D', '#FFFFFF'],
    });
    showToast('VIP Privilege Unlocked: 50% Off Tasting Menu!', 'gift');
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(promoCode);
      setCopied(true);
      showToast('Code EMBERFREE copied to clipboard!', 'check');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleAddOffer = () => {
    applyPromoCode(promoCode);
    showToast('VIP Privilege added to your order!', 'gift');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center p-4">
      {/* Dark backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl transition-opacity"
      />

      {/* Golden Ray Flares in Background (as in video 00:08) */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[800px] h-[800px] bg-gradient-to-r from-moltenGold/20 via-emberOrange/20 to-transparent rounded-full blur-[140px] animate-pulse" />
      </div>

      {/* Main Ticket Modal Frame */}
      <div className="relative z-10 w-full max-w-xl flex flex-col items-center space-y-6 animate-scaleIn">
        {/* Header (Video 00:08: VIP OFFER REVEAL) */}
        <div className="text-center">
          <span className="font-cinzel text-3xl sm:text-5xl font-bold tracking-[0.25em] text-champagne block">
            VIP OFFER REVEAL
          </span>
          <span className="text-[11px] uppercase tracking-[0.35em] text-moltenGold font-bold mt-1 block">
            Exclusive Dining Privilege
          </span>
        </div>

        {/* Holographic Gold VIP Pass Card (Video 00:08) */}
        <div className="relative w-full rounded-[2.2rem] bg-gradient-to-br from-[#2a1e15] via-[#150f0b] to-[#261910] border-2 border-moltenGold p-6 sm:p-8 shadow-[0_20px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(229,169,60,0.4)] overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-charcoal/80 text-muted hover:text-champagne transition-colors z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Card Top Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-5 border-b border-champagne/15">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.26em] text-moltenGold block">
                VIP DINING REVEAL
              </span>
              <h3 className="font-editorial text-2xl font-bold text-champagne mt-0.5">
                TABLE {reservation.tableId || 'T3'} &bull; CONFIRMED
              </h3>
            </div>

            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] uppercase font-bold tracking-wider text-emerald-400">
              Priority Seated
            </span>
          </div>

          {/* Center Golden Scratch/Reveal Zone (Video 00:08) */}
          <div className="my-6">
            <div
              onClick={handleReveal}
              className="relative h-32 rounded-2xl overflow-hidden border-2 border-moltenGold/60 bg-[#0e0906] flex items-center justify-center cursor-pointer shadow-inner group"
            >
              {/* Underlying Code Revealed */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-r from-moltenGold/15 via-emberOrange/20 to-moltenGold/15 text-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-moltenGold mb-0.5">
                  Chef's Private Privilege
                </span>
                <span className="font-cinzel text-3xl sm:text-4xl font-extrabold tracking-[0.26em] text-champagne text-transparent bg-clip-text bg-gradient-to-r from-moltenGold via-amber-200 to-emberOrange">
                  {promoCode}
                </span>
                <span className="text-xs font-semibold text-emerald-400 mt-1">
                  50% OFF Chef's Tasting Menu
                </span>
              </div>

              {/* Brushed Gold Foil Overlay (dissolves on click/scratch) */}
              {!isScratched && (
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#b57c1e] via-[#f6d379] to-[#9c6312] p-4 flex flex-col items-center justify-center transition-opacity duration-500 group-hover:brightness-105">
                  <Sparkles className="w-6 h-6 text-obsidian animate-spin-slow mb-1" />
                  <span className="font-cinzel text-base font-bold tracking-[0.2em] text-obsidian uppercase">
                    Click to Burn Seal
                  </span>
                  <span className="text-[10px] uppercase font-semibold text-obsidian/75 tracking-wider mt-0.5">
                    Unveil 50% Tasting Pass
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Card Footer with QR Code (Video 00:08) */}
          <div className="flex items-center justify-between pt-4 border-t border-champagne/15 text-xs text-muted">
            <div className="space-y-0.5">
              <span className="text-champagne font-bold block">
                {reservation.guestName || 'Celebrated Guest'} &bull; {reservation.partySize || 2} Guests
              </span>
              <span className="text-[11px] text-muted">
                {reservation.date} &bull; {reservation.time}
              </span>
            </div>

            {/* Stylized QR Code */}
            <div className="w-12 h-12 rounded-xl bg-obsidian border border-champagne/20 flex items-center justify-center text-moltenGold">
              <QrCode className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Bottom Actions (Video 00:08: ADD TO ORDER / COPY CODE) */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full">
          <button
            onClick={handleAddOffer}
            className="flex-1 py-4 px-6 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-[0_0_25px_rgba(255,90,31,0.6)] transition-all flex items-center justify-center gap-2 btn-sheen"
          >
            <span>ADD TO ORDER</span>
          </button>
          <button
            onClick={handleCopy}
            className="py-4 px-6 rounded-full bg-charcoal hover:bg-surface border border-champagne/20 text-champagne text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-moltenGold" />}
            <span>{copied ? 'COPIED' : 'COPY CODE'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
