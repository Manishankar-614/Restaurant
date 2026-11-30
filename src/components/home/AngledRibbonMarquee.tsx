import React from 'react';

export const AngledRibbonMarquee: React.FC = () => {
  const ribbon1Items = [
    "CHEF'S TASTING COUNTER",
    'LIVE FIRE',
    '900°F OAK HEARTH',
    '45-DAY DRY AGED',
    'EMBER WOOD-FIRED',
  ];

  const ribbon2Items = [
    'OPEN KITCHEN',
    'SMALL BATCH BOURBON',
    'SMOKED BOTANICALS',
    'LIVE SELECTED',
    'MICHELIN GUIDE 2026',
  ];

  return (
    <div className="relative py-8 overflow-hidden select-none w-full my-6">
      {/* Ribbon 1: Tilted Solid Champagne / Molten Gold Ribbon Scrolling Left (Video 00:02) */}
      <div className="bg-gradient-to-r from-champagne via-[#f6d79b] to-champagne text-obsidian py-3.5 -rotate-1 scale-105 shadow-2xl border-y border-moltenGold/60">
        <div className="marquee-left items-center gap-10 font-cinzel text-lg sm:text-xl font-bold tracking-[0.22em] uppercase">
          <div className="flex items-center gap-10">
            {ribbon1Items.map((item, idx) => (
              <React.Fragment key={idx}>
                <span>{item}</span>
                <span>&bull;</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center gap-10" aria-hidden="true">
            {ribbon1Items.map((item, idx) => (
              <React.Fragment key={`dup-${idx}`}>
                <span>{item}</span>
                <span>&bull;</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center gap-10" aria-hidden="true">
            {ribbon1Items.map((item, idx) => (
              <React.Fragment key={`dup2-${idx}`}>
                <span>{item}</span>
                <span>&bull;</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Ribbon 2: Counter-Tilted Outlined Dark Ribbon Scrolling Right (Video 00:02) */}
      <div className="py-3.5 rotate-1 scale-105 mt-2 border-y border-champagne/15 bg-charcoal/90 backdrop-blur-md">
        <div className="marquee-right items-center gap-10 font-cinzel text-xl sm:text-2xl font-bold tracking-[0.26em] uppercase text-stroke-champagne">
          <div className="flex items-center gap-10">
            {ribbon2Items.map((item, idx) => (
              <React.Fragment key={idx}>
                <span>{item}</span>
                <span className="text-moltenGold">&bull;</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center gap-10" aria-hidden="true">
            {ribbon2Items.map((item, idx) => (
              <React.Fragment key={`dup-${idx}`}>
                <span>{item}</span>
                <span className="text-moltenGold">&bull;</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex items-center gap-10" aria-hidden="true">
            {ribbon2Items.map((item, idx) => (
              <React.Fragment key={`dup2-${idx}`}>
                <span>{item}</span>
                <span className="text-moltenGold">&bull;</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
