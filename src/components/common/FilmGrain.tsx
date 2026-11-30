import React from 'react';

export const FilmGrain: React.FC = () => {
  return (
    <svg className="fixed inset-0 w-full h-full pointer-events-none z-[120] opacity-[0.038] mix-blend-overlay" aria-hidden="true">
      <filter id="ember-film-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#ember-film-grain)" />
    </svg>
  );
};
