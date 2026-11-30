import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { PageId } from '../../types';
import { ShoppingBag, Flame, Menu, Sparkles, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onToggleMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleMobileMenu }) => {
  const {
    currentPage,
    navigateTo,
    cartCount,
    setIsCartOpen,
    setIsOfferModalOpen,
  } = useApp();

  const scrollProgress = useScrollProgress();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'reserve', label: 'Reserve' },
    { id: 'story', label: 'Story & Gallery' },
  ];

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-bone/10 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.9)]'
          : 'bg-transparent border-transparent py-4'
      }`}
    >
      {/* Scroll Progress Bar Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-goldLight via-emberOrange to-champagne transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo matching Reference 1 */}
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <div className="relative w-9 h-9 rounded-xl bg-charcoal border border-champagne/35 flex items-center justify-center transition-all duration-300 group-hover:border-goldLight group-hover:shadow-[0_0_20px_rgba(255,90,31,0.4)]">
            <Flame className="w-5 h-5 text-emberOrange" />
          </div>
          <div>
            <span className="font-editorial text-lg sm:text-xl font-bold tracking-[0.24em] text-bone block leading-tight">
              EMBER
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-champagne/80 block mt-0.5">
              Kitchen &amp; Bar
            </span>
          </div>
        </button>

        {/* Center Floating Navigation Pill matching Reference 1 */}
        <nav className="hidden md:flex items-center gap-1 bg-charcoal/90 border border-bone/10 rounded-2xl p-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isActive
                    ? 'bg-bone/12 text-bone shadow-sm'
                    : 'text-muted hover:text-bone hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Buttons matching Reference 1 */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* VIP Gift Offer Button */}
          <button
            type="button"
            onClick={() => setIsOfferModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-charcoal/80 hover:bg-surface border border-goldLight/30 text-goldLight text-xs font-bold tracking-wider transition-all hover:border-goldLight cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-goldLight" />
            <span className="uppercase text-[11px]">VIP Gift</span>
          </button>

          {/* Cart Trigger */}
          <button
            id="nav-cart-btn"
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Order Cart"
            className="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-charcoal/80 hover:bg-surface border border-bone/15 text-bone text-xs font-semibold tracking-wider transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline text-[11px]">Order</span>
            {cartCount > 0 && (
              <span className="min-w-[18px] h-4.5 px-1 rounded-full bg-emberOrange text-obsidian text-[10px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Book a Table ↗ (Orange Button from Reference 1) */}
          <button
            type="button"
            onClick={() => navigateTo('reserve')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#d97706] to-emberOrange text-bone font-bold text-xs shadow-[0_0_15px_rgba(255,90,31,0.4)] hover:shadow-[0_0_24px_rgba(255,90,31,0.65)] transition-all cursor-pointer"
          >
            <span>Book a Table</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger Menu */}
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Open Mobile Menu"
            className="md:hidden p-2 rounded-xl bg-charcoal border border-bone/15 text-bone cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
