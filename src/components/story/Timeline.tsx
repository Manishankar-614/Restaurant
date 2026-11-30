import React, { useRef, useState, useEffect } from 'react';
import { Flame, Award, Clock, Music } from 'lucide-react';

interface Milestone {
  year: string;
  title: string;
  desc: string;
  icon: typeof Flame;
}

const MILESTONES: Milestone[] = [
  {
    year: "2018",
    title: "The Hearth Ignites",
    desc: "Founded on an uncompromising vision: strip cooking of gas burners and sous-vide baths, returning exclusively to seasoned white-oak coals and cast iron.",
    icon: Flame
  },
  {
    year: "2020",
    title: "The Himalayan Salt Aging Vault",
    desc: "Engineered an in-house dry-aging chamber lined with 2,000 lbs of pink Himalayan rock salt, achieving rich tenderness in prime cuts aged 45 to 60 days.",
    icon: Clock
  },
  {
    year: "2022",
    title: "Michelin & Global Acclaim",
    desc: "Recognized for reviving ancient wood-fire techniques with modern precision, earning acclaim as one of the premier culinary hearth theaters.",
    icon: Award
  },
  {
    year: "2024",
    title: "The Vinyl Lounge & Terrace",
    desc: "Expanded to include our analog vinyl cocktail lounge and starlight terrace fire-pits, pairing torched botanical libations with late-night warmth.",
    icon: Music
  }
];

export const Timeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.7;
      const total = rect.height;
      const current = start - rect.top;
      const pct = Math.min(100, Math.max(0, (current / total) * 100));
      setScrollProgress(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative max-w-4xl mx-auto py-12 px-4 sm:px-6">
      {/* Central Progress Line */}
      <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-champagne/10 overflow-hidden">
        <div
          className="w-full bg-gradient-to-b from-moltenGold via-emberOrange to-amber-200 transition-all duration-150"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      <div className="space-y-16">
        {MILESTONES.map((m, idx) => {
          const isEven = idx % 2 === 0;
          const Icon = m.icon;

          return (
            <div
              key={m.year}
              className={`relative flex items-center gap-8 ${
                isEven ? 'sm:flex-row-reverse text-left sm:text-right' : 'sm:flex-row text-left'
              }`}
            >
              {/* Content Card */}
              <div className="w-full sm:w-1/2 pl-16 sm:pl-0">
                <div className="p-6 sm:p-8 rounded-3xl bg-charcoal/90 border border-champagne/15 backdrop-blur-md shadow-xl hover:border-moltenGold/50 transition-all duration-300 group">
                  <span className="font-editorial text-3xl sm:text-4xl font-bold text-moltenGold block">
                    {m.year}
                  </span>
                  <h3 className="font-editorial text-2xl font-bold text-champagne mt-1 group-hover:text-amber-200 transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed font-light">
                    {m.desc}
                  </p>
                </div>
              </div>

              {/* Center Glowing Icon Dot */}
              <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-obsidian border-2 border-moltenGold/60 shadow-[0_0_20px_rgba(229,169,60,0.4)] flex items-center justify-center text-moltenGold z-10">
                <Icon className="w-5 h-5 text-emberOrange" />
              </div>

              {/* Empty placeholder for grid balance */}
              <div className="hidden sm:block sm:w-1/2" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
