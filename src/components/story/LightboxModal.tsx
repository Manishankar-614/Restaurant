import React, { useEffect } from 'react';
import { GalleryItem } from '../../types';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxModalProps {
  images: GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  onClose,
  onNavigate
}) => {
  const currentImg = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % images.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, images.length, onClose, onNavigate]);

  if (!currentImg) return null;

  return (
    <div className="fixed inset-0 z-[220] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/95 backdrop-blur-xl transition-opacity"
      />

      {/* Lightbox Content */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center">
        {/* Top Control Bar */}
        <div className="w-full flex items-center justify-between pb-4 text-champagne">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-charcoal border border-moltenGold/30 text-[10px] uppercase font-bold tracking-widest text-moltenGold">
              {currentImg.cat}
            </span>
            <span className="text-xs text-muted">
              {currentIndex + 1} of {images.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-charcoal border border-champagne/15 text-muted hover:text-champagne transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Center Image with Prev / Next */}
        <div className="relative w-full max-h-[75vh] flex items-center justify-center group">
          <img
            src={currentImg.url}
            alt={currentImg.title}
            className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-champagne/15 select-none"
          />

          {/* Nav Buttons */}
          <button
            onClick={() => onNavigate((currentIndex - 1 + images.length) % images.length)}
            data-cursor="PREV"
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-charcoal/80 border border-champagne/20 text-champagne hover:border-moltenGold transition-all backdrop-blur-md"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => onNavigate((currentIndex + 1) % images.length)}
            data-cursor="NEXT"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-charcoal/80 border border-champagne/20 text-champagne hover:border-moltenGold transition-all backdrop-blur-md"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Caption */}
        <div className="text-center mt-5 space-y-1 max-w-xl">
          <h3 className="font-editorial text-2xl font-bold text-champagne">
            {currentImg.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted font-light">
            {currentImg.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
