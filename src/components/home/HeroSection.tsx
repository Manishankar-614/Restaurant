import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, Award, Calendar, Utensils, MapPin, Clock } from 'lucide-react';
import { MENU_ITEMS } from '../../data/restaurantData';

export const HeroSection: React.FC = () => {
  const { navigateTo, addToCart } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background floating live hearth embers canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Ember {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      fadeSpeed: number;
      hue: number;
    }

    const embers: Ember[] = [];
    const count = window.innerWidth < 640 ? 30 : 60;

    for (let i = 0; i < count; i++) {
      embers.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(Math.random() * 1.1 + 0.3),
        size: Math.random() * 2.2 + 0.8,
        alpha: Math.random() * 0.8 + 0.2,
        fadeSpeed: Math.random() * 0.007 + 0.003,
        hue: Math.random() > 0.5 ? 38 : 18,
      });
    }

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const e of embers) {
        e.y += e.vy;
        e.x += e.vx + Math.sin(e.y * 0.02) * 0.35;
        e.alpha -= e.fadeSpeed;

        if (e.y < -10 || e.alpha <= 0) {
          e.y = canvas.height + 10;
          e.x = Math.random() * canvas.width;
          e.alpha = 0.8;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, e.alpha);
        ctx.fillStyle = e.hue === 38 ? '#f3d999' : '#ff5a1f';
        ctx.shadowColor = e.hue === 38 ? '#f3d999' : '#ff5a1f';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const ribeyeItem = MENU_ITEMS[0]; // 45-Day Dry-Aged Ribeye ($58)
  const cocktailItem = MENU_ITEMS[8]; // Charred Oak Old Fashioned ($19)

  return (
    <section id="hero" className="relative min-h-[calc(100vh-5rem)] flex items-center py-12 lg:py-16 overflow-hidden bg-obsidian">
      {/* Background Floating Ember Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Ambient Radial Fire Glow */}
      <div className="absolute top-1/4 -left-24 w-[480px] h-[480px] rounded-full bg-emberOrange/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[440px] h-[440px] rounded-full bg-champagne/12 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Kinetic Typography & High-Conversion CTAs (Matching Reference 1) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Top Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-charcoal/90 border border-champagne/30 shadow-ember">
              <span className="w-2.5 h-2.5 rounded-full bg-emberOrange animate-pulse" />
              <span className="font-mono text-[11px] tracking-wide text-goldLight font-medium">
                Tonight's 900&deg;F Oak Hearth is Lit &bull; Limited Seats
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-editorial text-5xl sm:text-6xl xl:text-[4.65rem] font-bold text-bone leading-[1.08] tracking-tight">
              Born{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-goldLight via-amber-300 to-emberOrange">
                In Fire
              </span>
              ,<br />
              Crafted For<br />
              Obsession<span className="text-emberOrange">.</span>
            </h1>

            {/* Paragraph Description */}
            <p className="text-muted text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              An ultra-intimate wood-fired sanctuary celebrating 45-day dry-aged prime cuts, zero-gas live white oak smoke, and theatrical botanical cocktails poured past midnight.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigateTo('reserve')}
                className="btn-sheen px-8 py-4 rounded-2xl bg-gradient-to-r from-[#d97706] via-emberOrange to-[#ea580c] hover:from-emberOrange hover:to-[#f97316] text-bone font-bold text-sm shadow-[0_0_25px_rgba(255,90,31,0.5)] transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <span>Reserve a Table</span>
                <Calendar className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('menu')}
                className="px-8 py-4 rounded-2xl bg-charcoal/80 hover:bg-surface border border-bone/20 text-bone font-semibold text-sm transition-all flex items-center gap-2.5 cursor-pointer"
              >
                <span>Explore Menu</span>
                <Utensils className="w-4 h-4 text-champagne" />
              </button>
            </div>

            {/* Restaurant Meta Info */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-muted font-mono">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-champagne" />
                412 Obsidian Row
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-champagne" />
                Daily 5:30 PM &ndash; 12:30 AM
              </span>
            </div>
          </div>

          {/* Right Column: Dish Platter Showcase & Floating Badges (Matching Reference 1) */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[540px] p-6 sm:p-10">
              {/* Top-Left Elevated Badge: Live Fire 900°F Oak Hearth */}
              <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-30 px-4 py-2.5 rounded-2xl bg-[#0c0a09]/92 backdrop-blur-xl border border-champagne/45 shadow-[0_18px_40px_rgba(0,0,0,0.85)] flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-emberOrange/20 border border-emberOrange/45 text-emberOrange flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 fill-current text-emberOrange" />
                </span>
                <div className="leading-tight">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-emberOrange font-bold">
                    Live Fire
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-bone">
                    900&deg;F Oak Hearth
                  </span>
                </div>
              </div>

              {/* Top-Right Elevated Badge: Michelin Guide */}
              <div className="absolute top-3 right-2 sm:top-5 sm:right-3 z-30 px-4 py-2.5 rounded-2xl bg-[#0c0a09]/92 backdrop-blur-xl border border-champagne/45 shadow-[0_18px_40px_rgba(0,0,0,0.85)] flex items-center gap-2.5">
                <Award className="w-4 h-4 text-goldLight shrink-0" />
                <div className="leading-tight">
                  <span className="block text-xs font-bold text-bone">
                    Michelin Guide
                  </span>
                </div>
              </div>

              {/* Concentric Golden Ring Accent from Reference 1 */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full border border-goldLight/40 flex items-center justify-center pointer-events-none z-30">
                <div className="w-2.5 h-2.5 rounded-full bg-goldLight/70" />
              </div>

              {/* Main Dish Showcase Card */}
              <div className="relative z-10 rounded-[2rem] overflow-hidden bg-charcoal border border-champagne/35 shadow-[0_32px_85px_-12px_rgba(0,0,0,0.95)] aspect-[4/4.5] group">
                <img
                  src={ribeyeItem.image}
                  alt={ribeyeItem.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=950&q=85';
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-goldLight font-bold">
                      Signature Cut
                    </span>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-bone leading-tight mt-0.5">
                      {ribeyeItem.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => addToCart(ribeyeItem, e)}
                    className="btn-sheen shrink-0 px-4 py-2.5 rounded-xl bg-gradient-to-r from-goldLight to-champagne text-obsidian font-mono font-extrabold text-sm shadow-[0_0_15px_rgba(255,90,31,0.4)] hover:shadow-[0_0_25px_rgba(255,90,31,0.7)] transition-all cursor-pointer"
                  >
                    + ${ribeyeItem.price}
                  </button>
                </div>
              </div>

              {/* Bottom-Left Elevated Pairing Peek Card */}
              <div className="absolute bottom-1 left-2 sm:bottom-2 sm:left-3 z-30 p-2.5 pr-4 rounded-2xl bg-[#0c0a09]/95 backdrop-blur-xl border border-champagne/40 shadow-[0_20px_45px_rgba(0,0,0,0.9)] flex items-center gap-3">
                <img
                  src={cocktailItem.image}
                  alt={cocktailItem.name}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=200&q=80';
                  }}
                  className="w-11 h-11 rounded-xl object-cover shrink-0 border border-bone/15"
                />
                <div className="leading-tight">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-champagne font-bold">
                    TABLESIDE SMOKE
                  </span>
                  <span className="block text-xs font-bold text-bone truncate max-w-[140px]">
                    {cocktailItem.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
