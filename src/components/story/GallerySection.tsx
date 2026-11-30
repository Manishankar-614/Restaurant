import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../../data/restaurantData';
import { LightboxModal } from './LightboxModal';
import { sound } from '../../utils/audio';
import { Camera, Maximize2 } from 'lucide-react';

const CATEGORIES = ['All', 'The Fire', 'Plates', 'Cocktails', 'Atmosphere'] as const;

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredImages = GALLERY_IMAGES.filter(
    (img) => activeCategory === 'All' || img.cat === activeCategory
  );

  const handleSelectCategory = (cat: string) => {
    sound.playClick();
    setActiveCategory(cat);
  };

  const handleOpenLightbox = (index: number) => {
    sound.playClick();
    setLightboxIdx(index);
  };

  return (
    <section className="relative py-24 border-t border-champagne/10 overflow-hidden bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal border border-moltenGold/30 text-[11px] font-bold uppercase tracking-[0.25em] text-moltenGold">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Anthology</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-champagne tracking-tight">
            The Living Hearth Gallery
          </h2>
          <p className="text-base text-muted max-w-xl mx-auto font-light leading-relaxed">
            Atmospheric vignettes from our open hearth, dining hall, tableside smoke rituals, and late-night vinyl bar.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleSelectCategory(cat)}
                data-cursor="GALLERY"
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian font-bold shadow-[0_0_15px_rgba(229,169,60,0.35)]'
                    : 'bg-charcoal/80 border border-champagne/15 text-muted hover:text-champagne hover:border-champagne/30'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, idx) => {
            return (
              <div
                key={img.url}
                onClick={() => handleOpenLightbox(idx)}
                data-cursor="VIEW"
                className={`group relative rounded-3xl overflow-hidden bg-charcoal border border-champagne/15 hover:border-moltenGold/60 transition-all duration-500 cursor-pointer shadow-xl ${
                  img.tall ? 'sm:row-span-2 h-[480px]' : 'h-60'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Floating Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                  <span className="self-start px-2.5 py-1 rounded-full bg-obsidian/80 border border-champagne/20 text-[9px] font-bold uppercase tracking-wider text-moltenGold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {img.cat}
                  </span>

                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <h3 className="font-editorial text-xl font-bold text-champagne">
                      {img.title}
                    </h3>
                    <p className="text-[11px] text-muted line-clamp-2 mt-0.5 font-light">
                      {img.caption}
                    </p>
                  </div>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-obsidian/80 border border-champagne/20 flex items-center justify-center text-champagne opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <LightboxModal
          images={filteredImages}
          currentIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={(newIdx) => setLightboxIdx(newIdx)}
        />
      )}
    </section>
  );
};
