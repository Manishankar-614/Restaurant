import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

interface PreloaderProps {
  onCurtainOpen?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onCurtainOpen }) => {
  const [percent, setPercent] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);
  const seamCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Floating seam ember sparks
  useEffect(() => {
    const canvas = seamCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Spark {
      x: number;
      y: number;
      vy: number;
      vx: number;
      size: number;
      alpha: number;
      decay: number;
    }

    const sparks: Spark[] = [];

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      if (!isOpen && Math.random() < 0.6) {
        sparks.push({
          x: centerX + (Math.random() - 0.5) * 16,
          y: canvas.height * 0.35 + Math.random() * canvas.height * 0.55,
          vx: (Math.random() - 0.5) * 1.4,
          vy: -(Math.random() * 2.8 + 1.2),
          size: Math.random() * 2.8 + 1.2,
          alpha: 1,
          decay: Math.random() * 0.015 + 0.01,
        });
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0 || s.y < 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = '#ff5a1f';
        ctx.shadowColor = '#f3d999';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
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
  }, [isOpen]);

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            handleOpen();
          }, 350);
          return 100;
        }
        return prev + 3;
      });
    }, 22);

    return () => clearInterval(timer);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    if (onCurtainOpen) onCurtainOpen();
    setTimeout(() => {
      setIsDone(true);
    }, 1300);
  };

  if (isDone) return null;

  return (
    <div
      id="preloader"
      aria-label="Opening Theatrical Velvet Curtains"
      className={`fixed inset-0 z-[300] flex items-center justify-center overflow-hidden transition-all duration-700 ${
        isOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* 1. TOP SCALLOPED VELVET VALANCE / PELMET WITH GOLD BULLION FRINGE */}
      <div
        className={`fixed top-0 left-0 right-0 h-16 sm:h-20 z-30 pointer-events-none transition-transform duration-1000 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        {/* Scalloped Swags SVG with Velvet Gradient and Gold Fringe */}
        <svg
          viewBox="0 0 1200 80"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-[0_12px_25px_rgba(0,0,0,0.9)]"
        >
          <defs>
            <linearGradient id="pelmetVelvet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a0a07" />
              <stop offset="50%" stopColor="#2e120b" />
              <stop offset="85%" stopColor="#120604" />
              <stop offset="100%" stopColor="#080302" />
            </linearGradient>
            <linearGradient id="goldFringeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="50%" stopColor="#fce49e" />
              <stop offset="100%" stopColor="#996515" />
            </linearGradient>
          </defs>

          {/* 5 Scalloped Swags across top of stage */}
          <path
            d="
              M 0 0 L 1200 0 L 1200 35 
              Q 1080 72 960 35 
              Q 840 72 720 35 
              Q 600 72 480 35 
              Q 360 72 240 35 
              Q 120 72 0 35 Z
            "
            fill="url(#pelmetVelvet)"
            stroke="url(#goldFringeGrad)"
            strokeWidth="2.5"
          />

          {/* Golden Bullion Tassel Trim along the scalloped edge */}
          {[60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 52)`}>
              <circle cx="0" cy="0" r="3" fill="#fce49e" stroke="#996515" strokeWidth="1" />
              <line x1="0" y1="3" x2="0" y2="18" stroke="#d4af37" strokeWidth="2" strokeDasharray="2 1" />
              <circle cx="0" cy="20" r="2" fill="#ff5a1f" />
            </g>
          ))}
        </svg>

        {/* Heavy Brass Pelmet Rod */}
        <div className="absolute top-0 left-0 right-0 h-2.5 bg-gradient-to-r from-[#996515] via-[#fce49e] to-[#59390a] border-b border-[#3d2407] shadow-md" />
      </div>

      {/* 2. LEFT VELVET CURTAIN PANEL (True Accordion Gathering Physics) */}
      <div
        className="fixed top-0 bottom-0 left-0 w-[50.5vw] z-10 will-change-transform shadow-[inset_-35px_0_70px_rgba(0,0,0,0.95)]"
        style={{
          transformOrigin: 'left center',
          transition: 'transform 1250ms cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpen ? 'scaleX(0.08) translateX(-15%)' : 'scaleX(1) translateX(0)',
          background: `
            repeating-linear-gradient(
              90deg,
              #080403 0px,
              #170a07 14px,
              #2d1109 28px,
              #471a0e 42px,
              #5e2313 50px,
              #471a0e 58px,
              #2d1109 72px,
              #170a07 86px,
              #060302 100px
            ),
            linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.85) 100%)
          `,
        }}
      >
        {/* Golden Braided Trim along the opening center edge */}
        <div className="absolute top-0 bottom-0 right-0 w-2.5 bg-gradient-to-r from-[#996515] via-[#fce49e] to-[#59390a] shadow-[-2px_0_10px_rgba(0,0,0,0.9)] border-l border-[#fce49e]/50" />
      </div>

      {/* 3. RIGHT VELVET CURTAIN PANEL (True Accordion Gathering Physics) */}
      <div
        className="fixed top-0 bottom-0 right-0 w-[50.5vw] z-10 will-change-transform shadow-[inset_35px_0_70px_rgba(0,0,0,0.95)]"
        style={{
          transformOrigin: 'right center',
          transition: 'transform 1250ms cubic-bezier(0.76, 0, 0.24, 1)',
          transform: isOpen ? 'scaleX(0.08) translateX(15%)' : 'scaleX(1) translateX(0)',
          background: `
            repeating-linear-gradient(
              90deg,
              #080403 0px,
              #170a07 14px,
              #2d1109 28px,
              #471a0e 42px,
              #5e2313 50px,
              #471a0e 58px,
              #2d1109 72px,
              #170a07 86px,
              #060302 100px
            ),
            linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.85) 100%)
          `,
        }}
      >
        {/* Golden Braided Trim along the opening center edge */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-[#59390a] via-[#fce49e] to-[#996515] shadow-[2px_0_10px_rgba(0,0,0,0.9)] border-r border-[#fce49e]/50" />
      </div>

      {/* 4. GOLDEN BRAIDED TIEBACK ROPES WITH SILK TASSELS (Visible as curtains gather) */}
      {/* Left Wall Tieback */}
      <div
        className={`fixed left-4 top-1/2 -translate-y-1/2 z-25 pointer-events-none transition-all duration-700 delay-500 flex items-center ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
      >
        <div className="relative">
          <div className="w-12 h-6 border-4 border-dashed border-[#fce49e] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.7)]" />
          <div className="absolute top-4 left-4 w-3.5 h-12 bg-gradient-to-b from-[#fce49e] via-[#d4af37] to-[#59390a] rounded-b-md shadow-lg" />
        </div>
      </div>

      {/* Right Wall Tieback */}
      <div
        className={`fixed right-4 top-1/2 -translate-y-1/2 z-25 pointer-events-none transition-all duration-700 delay-500 flex items-center justify-end ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
        }`}
      >
        <div className="relative">
          <div className="w-12 h-6 border-4 border-dashed border-[#fce49e] rounded-full shadow-[0_0_15px_rgba(212,175,55,0.7)]" />
          <div className="absolute top-4 right-4 w-3.5 h-12 bg-gradient-to-b from-[#fce49e] via-[#d4af37] to-[#59390a] rounded-b-md shadow-lg" />
        </div>
      </div>

      {/* 5. RADIANT VOLUMETRIC INCANDESCENT SEAM LIGHT LEAK */}
      <div
        className={`fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-2 z-15 pointer-events-none transition-all duration-700 ease-out ${
          isOpen ? 'opacity-0 scale-x-[45]' : 'opacity-100 scale-x-100'
        }`}
        style={{
          background: 'linear-gradient(180deg, transparent 5%, #ffffff 30%, #fce49e 50%, #ff5a1f 70%, transparent 95%)',
          boxShadow: '0 0 45px 15px rgba(255, 200, 80, 0.95), 0 0 90px 30px rgba(255, 90, 31, 0.75)',
        }}
      />

      {/* Center Seam Floating Sparks Canvas */}
      <canvas
        ref={seamCanvasRef}
        className="fixed inset-0 z-20 pointer-events-none"
      />

      {/* 6. CENTER GRAND WAX-SEAL MEDALLION CREST */}
      <div
        className={`relative z-30 text-center px-8 py-9 rounded-3xl bg-obsidian/92 backdrop-blur-xl border-2 border-champagne/50 shadow-[0_0_90px_rgba(255,90,31,0.5),inset_0_2px_15px_rgba(243,217,153,0.3)] transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen
            ? 'opacity-0 scale-125 -translate-y-6 pointer-events-none'
            : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        {/* Animated Flame Emblem */}
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#fff2a8] via-[#e5a93c] to-[#ff5a1f] text-obsidian flex items-center justify-center shadow-[0_0_35px_rgba(255,90,31,0.8)] mb-4 animate-pulse">
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current" aria-hidden="true">
            <path d="M12.5 2C12.5 2 18 6.4 18 12.2C18 16.3 15.2 20 11.5 20.9C13 19.3 13.6 17.5 13.2 15.6C12.9 14.1 11.8 13.1 11.2 12C10.5 13.7 9.1 14.8 9.1 16.6C9.1 18.2 10 19.7 11.1 20.8C7.6 20.2 5 17.1 5 13.4C5 9.2 7.8 6.3 9.7 4.4C9.5 6.1 10.2 7.5 11.2 8.4C11.1 5.8 11.6 3.7 12.5 2Z" />
          </svg>
        </div>

        <div className="font-editorial text-4xl sm:text-5xl font-bold tracking-[0.24em] text-bone">
          EMBER
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-goldLight mt-1.5 font-bold">
          900&deg;F WOOD-FIRED HEARTH
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-52 h-1.5 rounded-full bg-bone/10 overflow-hidden mx-auto mt-5 p-0.5 border border-bone/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-champagne via-emberOrange to-goldLight transition-all duration-75 shadow-[0_0_10px_#ff5a1f]"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="font-mono text-xs font-bold text-bone/90 mt-2.5">
          {percent}% &bull; Stoking Oak Hearth
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-goldLight hover:text-amber-200 transition-colors underline underline-offset-4 cursor-pointer"
        >
          <span>Enter Restaurant</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
