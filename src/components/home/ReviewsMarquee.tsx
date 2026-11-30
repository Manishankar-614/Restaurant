import React from 'react';
import { REVIEWS } from '../../data/restaurantData';
import { Star, Quote } from 'lucide-react';

export const ReviewsMarquee: React.FC = () => {
  return (
    <section className="relative py-20 bg-charcoal/30 border-b border-champagne/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-moltenGold block">
          Critical Acclaim
        </span>
        <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-champagne mt-1">
          Words from the Hearth Pass
        </h3>
      </div>

      {/* Marquee Row */}
      <div className="flex overflow-hidden select-none gap-6 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex gap-6 animate-marquee-scroll whitespace-nowrap hover:[animation-play-state:paused]">
          {[...REVIEWS, ...REVIEWS].map((rev, idx) => (
            <div
              key={idx}
              className="w-[340px] sm:w-[420px] p-6 rounded-3xl bg-charcoal/90 border border-champagne/15 backdrop-blur-md shadow-xl flex flex-col justify-between whitespace-normal flex-shrink-0"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-moltenGold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-moltenGold" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-champagne/20" />
                </div>
                <p className="font-editorial text-lg text-champagne/90 italic leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-champagne/10 flex items-center justify-between">
                <span className="font-editorial font-bold text-champagne text-base">
                  {rev.name}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-moltenGold font-medium">
                  {rev.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
