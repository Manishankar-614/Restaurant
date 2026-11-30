import React from 'react';

interface FloorBlueprintProps {
  selectedTableId: string;
  onSelectTable: (tableId: string) => void;
  partySize: number;
}

interface TableVantageInfo {
  title: string;
  zone: string;
  sightline: string;
  atmosphere: string;
  capacity: string;
  perk: string;
}

export const TABLE_VANTAGES: Record<string, TableVantageInfo> = {
  C1: {
    title: "Chef's Tasting Counter • Left Hearth Perch",
    zone: "Chef's Counter",
    sightline: "Front-row vantage directly facing our 900°F White Oak Hearth. Watch live searing, ember stoking, and plating action.",
    atmosphere: "Theatrical • High Heat • Interactive",
    capacity: "2 Guests (Bar Stool Seating)",
    perk: "Includes complimentary smoked Maldon salt flight & Chef's welcome amuse-bouche.",
  },
  C2: {
    title: "Chef's Tasting Counter • Center Prime Stage",
    zone: "Chef's Counter",
    sightline: "Center hearth spotlight. Direct eye-level line of sight to Head Chef searing 45-day dry-aged cuts over incandescent coals.",
    atmosphere: "Ultra-Immersive • Culinary Spotlight",
    capacity: "2 Guests (Bar Stool Seating)",
    perk: "Includes tableside wood-smoke cocktail infusion & seasonal palate cleanser.",
  },
  C3: {
    title: "Chef's Tasting Counter • Plating & Carving Station",
    zone: "Chef's Counter",
    sightline: "Unobstructed view of tableside slicing, dry-age bone-marrow basting, and charcoal finishing.",
    atmosphere: "Theatrical • High-Energy • Dynamic",
    capacity: "2 Guests (Bar Stool Seating)",
    perk: "Direct pairings served by Head Sommelier with curated wood-pairing notes.",
  },
  C4: {
    title: "Chef's Tasting Counter • Botanical Cocktail Pass",
    zone: "Chef's Counter",
    sightline: "Right beside the artisanal elixir station. Witness live torching of rosemary, cinnamon bark, and smoked ice domes.",
    atmosphere: "Vibrant • Mixology Focus",
    capacity: "2 Guests (Bar Stool Seating)",
    perk: "Complimentary charred oak old fashioned or zero-proof smoked botanical.",
  },
  T1: {
    title: "Main Hearth Hall • Candlelit Intimate Booth",
    zone: "Main Hearth Hall",
    sightline: "Warm leather banquette with sweeping panoramic view of the open oak hearth kitchen.",
    atmosphere: "Warm • Romantic • Cathedral Ceilings",
    capacity: "Up to 4 Guests (Leather Booth)",
    perk: "Tableside carving of bone-in prime cuts with warm herb marrow butter.",
  },
  T2: {
    title: "Main Hearth Hall • Obsidian Feast Table",
    zone: "Main Hearth Hall",
    sightline: "Grand centerpiece stone table in the heart of the dining room beneath hand-blown amber chandeliers.",
    atmosphere: "Celebratory • Lively • Grand",
    capacity: "Up to 6 Guests (Private Stone Table)",
    perk: "Dedicated tableside decanting service & reserve cellar wine flight.",
  },
  T3: {
    title: "Main Hearth Hall • Amber Sconce Alcove",
    zone: "Main Hearth Hall",
    sightline: "Tucked-away intimate table flanked by softly glowing raw copper sconces and warm brickwork.",
    atmosphere: "Quiet • Intimate • Low-Lit",
    capacity: "2 Guests (Intimate Two-Top)",
    perk: "Complimentary house-churned smoked honeycomb butter & artisan hearth bread.",
  },
  T4: {
    title: "Main Hearth Hall • Vinyl Console Banquette",
    zone: "Main Hearth Hall",
    sightline: "Cozy upholstered booth near our bespoke analog vinyl listening console and warm hearth ambiance.",
    atmosphere: "Soulful • Acoustic Ambiance • Relaxed",
    capacity: "Up to 4 Guests (Corner Banquette)",
    perk: "Vinyl soundtrack pairing card curated specifically for your dining course.",
  },
  T5: {
    title: "Main Hearth Hall • Hearth Corridor Table",
    zone: "Main Hearth Hall",
    sightline: "Prime dining room viewpoint overlooking both the bustling kitchen pass and the vintage wine cellar.",
    atmosphere: "Bustling • Dynamic • Prime Sightlines",
    capacity: "Up to 4 Guests (Center Hall Table)",
    perk: "Includes custom wood-sommelier tasting guide with every course.",
  },
  L1: {
    title: "Velvet Lounge • Low-Lit Speakeasy Nook",
    zone: "Velvet Lounge",
    sightline: "Deep emerald velvet banquette bathed in candle glow, secluded from the main dining room.",
    atmosphere: "Sensual • Speakeasy • Private",
    capacity: "Up to 4 Guests (Velvet Lounge)",
    perk: "Exclusive access to vintage single-barrel bourbon & rare amaro trolley.",
  },
  L2: {
    title: "Velvet Lounge • VIP Sommelier Corner",
    zone: "Velvet Lounge",
    sightline: "Private corner banquette surrounded by brass display cabinets housing vintage reserve bottles.",
    atmosphere: "Exclusive • Ultra-Plush • Discreet",
    capacity: "Up to 6 Guests (Corner VIP Lounge)",
    perk: "Private tableside consultation with our Master Sommelier.",
  },
  R1: {
    title: "Starlight Terrace • Open-Air Fire Pit Table",
    zone: "Starlight Terrace",
    sightline: "Surrounded by dancing flames from our outdoor stone fire pit under open starlight.",
    atmosphere: "Crisp Night Air • Romantic • Starlit",
    capacity: "2 Guests (Fire Pit Round)",
    perk: "Heated granite seats & complimentary wood-fired artisan s'mores tasting.",
  },
  R2: {
    title: "Starlight Terrace • Garden Hearth Pergola",
    zone: "Starlight Terrace",
    sightline: "Sheltered under an iron cedar pergola wrapped in fairy lights, overlooking the terrace fire garden.",
    atmosphere: "Enchanting • Al Fresco • Warm",
    capacity: "Up to 4 Guests (Garden Pergola)",
    perk: "Thermal cashmere wraps provided + warm spiced winter botanical digestif.",
  },
  R3: {
    title: "Starlight Terrace • Starlight Lookout",
    zone: "Starlight Terrace",
    sightline: "Terrace edge with elevated view of the illuminated courtyard fire pits.",
    atmosphere: "Starlit • Celebratory • Open Sky",
    capacity: "2 Guests (Lookout Round)",
    perk: "Champagne toast poured tableside over smoking dry-ice botanical glass.",
  },
};

export const FloorBlueprint: React.FC<FloorBlueprintProps> = ({
  selectedTableId,
  onSelectTable,
}) => {
  const currentVantage = TABLE_VANTAGES[selectedTableId] || TABLE_VANTAGES['C2'];

  return (
    <div className="relative w-full rounded-[2rem] bg-[#090807] border border-champagne/25 p-5 sm:p-7 shadow-2xl overflow-hidden flex flex-col justify-between">
      {/* Blueprint Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,239,230,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,239,230,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Header & Legend matching Reference 4 */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-bone/10 relative z-10">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-champagne font-bold block">
            ARCHITECTURAL BLUEPRINT
          </span>
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-bone mt-0.5">
            Interactive Dining Room
          </h3>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3.5 text-xs font-mono text-muted">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emberOrange shadow-[0_0_8px_#ff5a1f]" />
            <span className="text-[11px] text-bone">Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-charcoal border border-bone/20" />
            <span className="text-[11px] text-muted">Open</span>
          </div>
        </div>
      </div>

      {/* Blueprint Map Container */}
      <div className="relative z-10 w-full rounded-2xl bg-obsidian/90 border border-bone/10 p-4 sm:p-5">
        {/* 900°F Oak Hearth Glowing Top Badge */}
        <div className="flex justify-center mb-6">
          <div className="relative px-6 py-1.5 rounded-full bg-[#1b100a] border border-emberOrange/60 text-center shadow-[0_0_25px_rgba(255,90,31,0.5)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-amber-300 font-bold">
              900&deg;F OAK HEARTH
            </span>
          </div>
        </div>

        {/* Zone 1: Chef's Counter */}
        <div className="text-center mb-6">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted block mb-3">
            CHEF'S COUNTER
          </span>
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            {['C1', 'C2', 'C3', 'C4'].map((tableId) => {
              const isSelected = selectedTableId === tableId;
              return (
                <button
                  key={tableId}
                  type="button"
                  onClick={() => onSelectTable(tableId)}
                  className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full font-mono text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'bg-emberOrange text-obsidian shadow-[0_0_20px_rgba(255,90,31,0.9)] scale-110 border-2 border-amber-300 z-20'
                      : 'bg-charcoal/90 border border-bone/20 text-bone hover:border-goldLight hover:scale-105'
                  }`}
                >
                  <span className="relative z-10">{tableId}</span>
                  {isSelected && (
                    <>
                      {/* Radar sweep pulse rings matching Video Frame 018 */}
                      <span className="absolute -inset-2 rounded-full border-2 border-emberOrange/80 animate-ping opacity-75 pointer-events-none" />
                      <span className="absolute -inset-4 rounded-full border border-goldLight/60 animate-pulse pointer-events-none" />
                      <span className="absolute -inset-6 rounded-full border border-emberOrange/25 pointer-events-none" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashed Separator */}
        <div className="border-t border-dashed border-bone/15 my-6" />

        {/* Zone 2 & 3: Main Hearth Hall (left) & Velvet Lounge (right) */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          {/* Main Hearth Hall */}
          <div className="sm:col-span-8 text-center sm:text-left">
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted block mb-3 text-center">
              MAIN HEARTH HALL
            </span>
            <div className="grid grid-cols-3 gap-3 justify-items-center mb-3">
              {['T1', 'T2', 'T3'].map((tableId) => {
                const isSelected = selectedTableId === tableId;
                return (
                  <button
                    key={tableId}
                    type="button"
                    onClick={() => onSelectTable(tableId)}
                    className={`relative w-14 h-9 sm:w-16 sm:h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                      isSelected
                        ? 'bg-emberOrange text-obsidian shadow-[0_0_20px_rgba(255,90,31,0.9)] scale-105 border border-amber-300 z-20'
                        : 'bg-charcoal/90 border border-bone/20 text-bone hover:border-goldLight hover:scale-105'
                    }`}
                  >
                    <span className="relative z-10">{tableId}</span>
                    {isSelected && (
                      <>
                        <span className="absolute -inset-1.5 rounded-xl border-2 border-emberOrange/80 animate-ping opacity-75 pointer-events-none" />
                        <span className="absolute -inset-3 rounded-xl border border-goldLight/50 animate-pulse pointer-events-none" />
                      </>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="grid grid-cols-2 gap-3 justify-items-center max-w-[160px] mx-auto">
              {['T4', 'T5'].map((tableId) => {
                const isSelected = selectedTableId === tableId;
                return (
                  <button
                    key={tableId}
                    type="button"
                    onClick={() => onSelectTable(tableId)}
                    className={`relative w-14 h-9 sm:w-16 sm:h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                      isSelected
                        ? 'bg-emberOrange text-obsidian shadow-[0_0_20px_rgba(255,90,31,0.9)] scale-105 border border-amber-300 z-20'
                        : 'bg-charcoal/90 border border-bone/20 text-bone hover:border-goldLight hover:scale-105'
                    }`}
                  >
                    <span className="relative z-10">{tableId}</span>
                    {isSelected && (
                      <>
                        <span className="absolute -inset-1.5 rounded-xl border-2 border-emberOrange/80 animate-ping opacity-75 pointer-events-none" />
                        <span className="absolute -inset-3 rounded-xl border border-goldLight/50 animate-pulse pointer-events-none" />
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Velvet Lounge */}
          <div className="sm:col-span-4 text-center border-t sm:border-t-0 sm:border-l border-bone/10 pt-4 sm:pt-0 sm:pl-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted block mb-3">
              VELVET LOUNGE
            </span>
            <div className="flex flex-col items-center gap-3">
              {['L1', 'L2'].map((tableId) => {
                const isSelected = selectedTableId === tableId;
                return (
                  <button
                    key={tableId}
                    type="button"
                    onClick={() => onSelectTable(tableId)}
                    className={`relative w-20 h-9 sm:w-22 sm:h-10 rounded-xl font-mono text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                      isSelected
                        ? 'bg-emberOrange text-obsidian shadow-[0_0_20px_rgba(255,90,31,0.9)] scale-105 border border-amber-300 z-20'
                        : 'bg-charcoal/90 border border-bone/20 text-bone hover:border-goldLight hover:scale-105'
                    }`}
                  >
                    <span className="relative z-10">{tableId}</span>
                    {isSelected && (
                      <>
                        <span className="absolute -inset-1.5 rounded-xl border-2 border-emberOrange/80 animate-ping opacity-75 pointer-events-none" />
                        <span className="absolute -inset-3 rounded-xl border border-goldLight/50 animate-pulse pointer-events-none" />
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dashed Separator */}
        <div className="border-t border-dashed border-bone/15 my-6" />

        {/* Zone 4: Starlight Terrace */}
        <div className="text-center">
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted block mb-3">
            STARLIGHT TERRACE
          </span>
          <div className="flex items-center justify-center gap-6 sm:gap-8">
            {['R1', 'R2', 'R3'].map((tableId) => {
              const isSelected = selectedTableId === tableId;
              return (
                <button
                  key={tableId}
                  type="button"
                  onClick={() => onSelectTable(tableId)}
                  className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full font-mono text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                    isSelected
                      ? 'bg-emberOrange text-obsidian shadow-[0_0_20px_rgba(255,90,31,0.9)] scale-110 border-2 border-amber-300 z-20'
                      : 'bg-charcoal/90 border border-bone/20 text-bone hover:border-goldLight hover:scale-105'
                  }`}
                >
                  <span className="relative z-10">{tableId}</span>
                  {isSelected && (
                    <>
                      <span className="absolute -inset-2 rounded-full border-2 border-emberOrange/80 animate-ping opacity-75 pointer-events-none" />
                      <span className="absolute -inset-4 rounded-full border border-goldLight/60 animate-pulse pointer-events-none" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* LUXURY CHEF'S VANTAGE SIGHTLINE PREVIEW CARD */}
      <div className="relative z-10 mt-5 p-4 rounded-2xl bg-gradient-to-br from-[#1c140e] via-[#0d0a08] to-[#140e0a] border border-champagne/35 shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between pb-2.5 border-b border-bone/10 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emberOrange animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-goldLight font-bold">
              CHEF'S VANTAGE SIGHTLINE
            </span>
          </div>
          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-obsidian border border-bone/20 text-champagne font-bold">
            Table {selectedTableId}
          </span>
        </div>

        <h4 className="font-editorial text-base sm:text-lg font-bold text-bone">
          {currentVantage.title}
        </h4>
        <p className="text-xs text-muted leading-relaxed mt-1">
          {currentVantage.sightline}
        </p>

        <div className="flex flex-wrap items-center gap-2 mt-3 pt-2.5 border-t border-bone/10 text-[10px] font-mono">
          <span className="px-2 py-0.5 rounded-md bg-obsidian border border-bone/15 text-goldLight">
            {currentVantage.atmosphere}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-obsidian border border-bone/15 text-muted">
            {currentVantage.capacity}
          </span>
        </div>

        <div className="mt-2 text-[11px] text-amber-200/90 font-medium flex items-center gap-1.5">
          <span className="text-amber-400">✨</span>
          <span>{currentVantage.perk}</span>
        </div>
      </div>
    </div>
  );
};
