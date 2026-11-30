import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, ArrowUpRight, MapPin, Phone, Mail, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, showToast, setIsOfferModalOpen } = useApp();
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      showToast('You have been added to the VIP Ember List', 'sparkles');
      setEmailInput('');
    }
  };

  return (
    <footer className="relative bg-[#090706] border-t border-champagne/10 pt-20 pb-12 overflow-hidden">
      {/* Background radial ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-emberOrange/10 via-moltenGold/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-champagne/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-charcoal border border-moltenGold/30 flex items-center justify-center">
                <Flame className="w-5 h-5 text-emberOrange" />
              </div>
              <div>
                <span className="font-cinzel text-2xl font-bold tracking-[0.28em] text-champagne block">
                  EMBER
                </span>
                <span className="text-[10px] uppercase tracking-[0.32em] text-muted block -mt-0.5">
                  Wood-Fired Kitchen &amp; Bar
                </span>
              </div>
            </div>

            <p className="text-sm text-muted leading-relaxed max-w-sm">
              An elemental dining theater where ancient white-oak embers meet modern culinary alchemy.
              Every cut, ember, and smoke infusion calibrated with relentless precision.
            </p>

            {/* Newsletter signup */}
            <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter email for chef's tastings..."
                required
                className="flex-1 px-4 py-2.5 rounded-full bg-charcoal border border-champagne/15 text-xs text-champagne placeholder:text-muted/60 focus:outline-none focus:border-moltenGold transition-colors"
              />
              <button
                type="submit"
                data-cursor="JOIN"
                className="px-5 py-2.5 rounded-full bg-moltenGold hover:bg-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Join
              </button>
            </form>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-moltenGold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-muted">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="hover:text-champagne transition-colors flex items-center gap-1.5"
                >
                  <span>Live-Fire Hearth</span>
                  <ArrowUpRight className="w-3 h-3 text-muted/60" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('menu')}
                  className="hover:text-champagne transition-colors flex items-center gap-1.5"
                >
                  <span>Seasonal Tasting Menu</span>
                  <ArrowUpRight className="w-3 h-3 text-muted/60" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('reserve')}
                  className="hover:text-champagne transition-colors flex items-center gap-1.5"
                >
                  <span>Blueprint Table Booking</span>
                  <ArrowUpRight className="w-3 h-3 text-muted/60" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('story')}
                  className="hover:text-champagne transition-colors flex items-center gap-1.5"
                >
                  <span>Philosophy &amp; Gallery</span>
                  <ArrowUpRight className="w-3 h-3 text-muted/60" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsOfferModalOpen(true)}
                  className="text-moltenGold hover:underline transition-colors flex items-center gap-1.5"
                >
                  <span>VIP Scratch Card Offer</span>
                  <ArrowUpRight className="w-3 h-3 text-moltenGold" />
                </button>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-moltenGold">
              Hearth Hours
            </h4>
            <div className="space-y-2 text-xs text-muted leading-relaxed">
              <div>
                <span className="text-champagne block font-medium">Tuesday – Thursday</span>
                <span>5:30 PM – 10:30 PM</span>
              </div>
              <div>
                <span className="text-champagne block font-medium">Friday – Saturday</span>
                <span>5:00 PM – 11:30 PM</span>
              </div>
              <div>
                <span className="text-champagne block font-medium">Sunday Hearth Feast</span>
                <span>4:30 PM – 9:30 PM</span>
              </div>
              <p className="text-[11px] text-muted/70 pt-1">
                * Chef's Counter by reservation only.
              </p>
            </div>
          </div>

          {/* Location & Social */}
          <div className="space-y-4">
            <h4 className="font-cinzel text-xs font-bold uppercase tracking-[0.25em] text-moltenGold">
              Location
            </h4>
            <div className="space-y-3 text-xs text-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-moltenGold flex-shrink-0 mt-0.5" />
                <span>420 Obsidian Way, Hearth District, NY 10012</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-moltenGold flex-shrink-0" />
                <span>+1 (555) 792-3623</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-moltenGold flex-shrink-0" />
                <span>hospitality@emberhearth.com</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-charcoal border border-champagne/15 flex items-center justify-center text-muted hover:text-champagne hover:border-moltenGold transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                <a
                  href="#location"
                  aria-label="Directions"
                  className="w-8 h-8 rounded-full bg-charcoal border border-champagne/15 flex items-center justify-center text-muted hover:text-champagne hover:border-moltenGold transition-colors"
                >
                  <Compass className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-muted">
          <p>© {new Date().getFullYear()} EMBER Wood-Fired Kitchen &amp; Bar. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-champagne transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-champagne transition-colors">Terms of Hospitality</a>
            <a href="#accessibility" className="hover:text-champagne transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
