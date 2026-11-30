import React from 'react';
import { useApp } from '../../context/AppContext';

export const PageCurtain: React.FC = () => {
  const { isCurtainActive, curtainSubtitle } = useApp();

  return (
    <div
      id="page-curtain"
      className={`fixed inset-0 z-[165] bg-gradient-to-r from-obsidian via-[#17110d] to-obsidian border-l-2 border-r-2 border-l-moltenGold/75 border-r-emberOrange/75 flex flex-col items-center justify-center pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isCurtainActive ? 'translate-x-0 pointer-events-all' : 'translate-x-full'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 flex items-center justify-center animate-flame-emblem">
          <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 6C32 6 22 22 22 36C22 46.5 28.5 54 32 58C35.5 54 42 46.5 42 36C42 22 32 6 32 6Z"
              fill="#FF5A1F"
            />
            <path
              d="M32 20C32 20 26 29 26 38C26 44 29.5 48 32 51C34.5 48 38 44 38 38C38 29 32 20 32 20Z"
              fill="#E5A93C"
            />
          </svg>
        </div>
        <h2 className="font-cinzel text-2xl sm:text-3xl tracking-[0.34em] font-bold text-champagne">
          EMBER
        </h2>
        <p className="text-xs uppercase tracking-[0.38em] text-moltenGold font-medium">
          {curtainSubtitle}
        </p>
      </div>
    </div>
  );
};
