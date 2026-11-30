import React from 'react';
import { Timeline } from './Timeline';
import { GallerySection } from './GallerySection';
import { useApp } from '../../context/AppContext';
import { Flame, Shield, Compass, Sparkles, Star } from 'lucide-react';

const PILLARS = [
  {
    icon: Flame,
    title: "Elemental Primacy",
    desc: "Cooking purely over embers of seasoned white oak and cedar. No modern gas shortcuts, only raw heat and attentive intuition."
  },
  {
    icon: Shield,
    title: "45-Day Dry Aging",
    desc: "Every heritage cut rests within our Himalayan salt vault, concentrating rich umami and melting marrow texture."
  },
  {
    icon: Compass,
    title: "Micro-Seasonal Foraging",
    desc: "Heirloom wild mushrooms, orchard fruits, and coastal botanicals harvested at peak vitality from sustainable family growers."
  },
  {
    icon: Sparkles,
    title: "Analog Hospitality",
    desc: "Candlelit obsidian stone tables, curated vinyl acoustics, and warm tableside culinary theater designed for genuine connection."
  }
];

export const StoryPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <section id="story-section" className="relative py-24 sm:py-32 bg-obsidian text-champagne border-b border-champagne/10 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-44 left-1/3 w-[800px] h-[500px] bg-emberOrange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Hero Title (as in video 00:09: ELEVATE YOUR DINING EXPERIENCE) */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-moltenGold/30 text-[11px] font-bold uppercase tracking-[0.25em] text-moltenGold">
            <Star className="w-3.5 h-3.5 fill-moltenGold" />
            <span>Michelin Guide Selected</span>
          </div>
          <h1 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[0.14em] text-champagne uppercase leading-tight">
            ELEVATE YOUR DINING EXPERIENCE
          </h1>
          <p className="text-base text-muted max-w-xl mx-auto font-light leading-relaxed">
            Where live white-oak fire meets architectural obsidian stone. Immerse yourself in an elemental dining theater forged with relentless culinary craft.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={() => navigateTo('reserve')}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-moltenGold via-amber-400 to-emberOrange text-obsidian text-xs font-bold uppercase tracking-[0.2em] shadow-lg hover:shadow-[0_0_25px_rgba(255,90,31,0.5)] transition-all btn-sheen"
            >
              Reserve Experience
            </button>
            <button
              onClick={() => navigateTo('menu')}
              className="px-7 py-3.5 rounded-full bg-charcoal hover:bg-surface border border-champagne/20 text-champagne text-xs font-bold uppercase tracking-[0.18em] transition-colors"
            >
              Explore Menu
            </button>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-8 rounded-3xl bg-charcoal/80 border border-champagne/15 backdrop-blur-md shadow-xl hover:border-moltenGold/50 transition-all duration-300 space-y-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-moltenGold/10 border border-moltenGold/30 flex items-center justify-center text-moltenGold group-hover:scale-110 group-hover:bg-moltenGold/20 transition-all">
                  <Icon className="w-6 h-6 text-emberOrange" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-champagne">
                  {p.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Timeline Section */}
        <div className="mb-24">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] uppercase font-bold tracking-[0.28em] text-moltenGold block">
              Evolution of the Flame
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-champagne mt-1">
              Our Journey Over Time
            </h2>
          </div>
          <Timeline />
        </div>

        {/* Gallery Section */}
        <GallerySection />
      </div>
    </section>
  );
};
