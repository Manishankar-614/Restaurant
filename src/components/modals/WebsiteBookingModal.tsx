import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Sparkles } from 'lucide-react';

export const WebsiteBookingModal: React.FC = () => {
  const { isWebsiteBookingModalOpen, setIsWebsiteBookingModalOpen, showToast } = useApp();
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [phone, setPhone] = useState('');

  if (!isWebsiteBookingModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brandName = brand.trim() || 'your brand';
    setIsWebsiteBookingModalOpen(false);
    showToast(`Offer slot reserved for ${brandName} (₹3,999 Build)!`, 'sparkles');
    setName('');
    setBrand('');
    setPhone('');
  };

  return (
    <div className="fixed inset-0 z-[215] flex items-center justify-center p-4">
      {/* Dark blur backdrop */}
      <div
        onClick={() => setIsWebsiteBookingModalOpen(false)}
        className="absolute inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Luxury Vault Frame Modal Box */}
      <div className="vault-metal-frame relative z-10 w-full max-w-md rounded-[2rem] p-6 sm:p-8 text-left animate-scaleIn">
        <button
          type="button"
          onClick={() => setIsWebsiteBookingModalOpen(false)}
          aria-label="Close Booking Modal"
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-bone transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne font-bold flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-goldLight" />
          TRIGGER10X &bull; &#8377;3,999 Build
        </span>

        <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-bone mt-2">
          Book Your Website
        </h3>
        <p className="text-xs sm:text-sm text-muted mt-1.5">
          Lock in the &#8377;3,999 all-inclusive animated website package for your brand.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-champagne mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="w-full px-4 py-3 rounded-xl bg-obsidian border border-bone/15 text-sm text-bone placeholder-muted focus:outline-none focus:border-champagne"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-champagne mb-1.5">
              Brand / Business Name *
            </label>
            <input
              type="text"
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Your Restaurant or Brand"
              className="w-full px-4 py-3 rounded-xl bg-obsidian border border-bone/15 text-sm text-bone placeholder-muted focus:outline-none focus:border-champagne"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] uppercase tracking-widest text-champagne mb-1.5">
              WhatsApp / Phone Number *
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-xl bg-obsidian border border-bone/15 text-sm text-bone placeholder-muted focus:outline-none focus:border-champagne"
            />
          </div>

          <button
            type="submit"
            className="btn-sheen w-full py-3.5 rounded-xl bg-gradient-to-r from-goldLight via-champagne to-emberOrange text-obsidian font-mono font-extrabold text-xs uppercase tracking-[0.18em] shadow-[0_0_20px_rgba(255,90,31,0.4)] hover:shadow-[0_0_30px_rgba(255,90,31,0.7)] mt-2 transition-all"
          >
            Claim &#8377;3,999 Offer Slot
          </button>
        </form>
      </div>
    </div>
  );
};
