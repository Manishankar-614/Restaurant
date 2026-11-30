import React from 'react';
import { useApp } from '../../context/AppContext';
import { PageId } from '../../types';
import { X, Flame, Sparkles, Phone, MapPin } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { currentPage, navigateTo, setIsOfferModalOpen } = useApp();

  if (!isOpen) return null;

  const links: { id: PageId; label: string; desc: string }[] = [
    { id: 'home', label: 'Home', desc: 'Live Fire & Atmosphere' },
    { id: 'menu', label: 'Menu', desc: 'Artisanal Wood-Fired Dishes' },
    { id: 'reserve', label: 'Reservations', desc: 'Select Table & Blueprint' },
    { id: 'story', label: 'Our Story', desc: 'Culinary Philosophy & Heritage' },
  ];

  const handleNav = (id: PageId) => {
    navigateTo(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[135] md:hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-md transition-opacity"
      />

      {/* Drawer */}
      <div className="absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-charcoal border-l border-champagne/10 p-6 flex flex-col justify-between shadow-2xl animate-slideLeft">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-champagne/10">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-emberOrange" />
              <span className="font-cinzel text-lg font-bold tracking-[0.2em] text-champagne">
                EMBER
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-surface text-muted hover:text-champagne transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav List */}
          <div className="flex flex-col gap-2 mt-6">
            {links.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`text-left p-3.5 rounded-2xl transition-all duration-200 flex flex-col ${
                    isActive
                      ? 'bg-gradient-to-r from-moltenGold/20 to-emberOrange/20 border border-moltenGold/40 text-champagne shadow-[0_0_15px_rgba(229,169,60,0.2)]'
                      : 'hover:bg-surface text-muted hover:text-champagne border border-transparent'
                  }`}
                >
                  <span className="font-editorial text-xl font-bold tracking-wide">
                    {link.label}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted mt-0.5">
                    {link.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick VIP Offer Action */}
          <button
            onClick={() => {
              onClose();
              setIsOfferModalOpen(true);
            }}
            className="w-full mt-6 p-3.5 rounded-2xl bg-gradient-to-r from-moltenGold/10 to-emberOrange/10 border border-moltenGold/30 flex items-center gap-3 text-left hover:border-moltenGold transition-colors"
          >
            <Sparkles className="w-5 h-5 text-moltenGold flex-shrink-0" />
            <div>
              <p className="text-xs font-bold text-moltenGold uppercase tracking-wider">
                Secret VIP Offer
              </p>
              <p className="text-[11px] text-muted">Scratch foil to reveal 15% discount</p>
            </div>
          </button>
        </div>

        {/* Footer info in menu */}
        <div className="pt-6 border-t border-champagne/10 space-y-3 text-xs text-muted">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-moltenGold flex-shrink-0" />
            <span>420 Obsidian Way, Hearth District</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-moltenGold flex-shrink-0" />
            <span>+1 (555) 792-3623</span>
          </div>
          <button
            onClick={() => handleNav('reserve')}
            className="w-full py-3 rounded-full bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider text-center block mt-4 shadow-lg"
          >
            Book Table Online
          </button>
        </div>
      </div>
    </div>
  );
};
