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

  // Floating seam ember sparks (as in video Frame 000)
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
          x: centerX + (Math.random() - 0.5) * 20,
          y: canvas.height * 0.4 + Math.random() * canvas.height * 0.5,
          vx: (Math.random() - 0.5) * 1.2,
          vy: -(Math.random() * 2.5 + 1.2),
          size: Math.random() * 2.8 + 1,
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
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    if (onCurtainOpen) onCurtainOpen();
    setTimeout(() => {
      setIsDone(true);
    }, 1100);
  };

  if (isDone) return null;

  return (
    <div
      id="preloader"
      aria-label="Opening Velvet Curtains"
      className={`fixed inset-0 z-[300] flex items-center justify-center overflow-hidden transition-all duration-700 ${
        isOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Left Velvet Curtain Panel with 3D Pleated Drapery Folds */}
      <div
        className={`fixed top-0 bottom-0 left-0 w-[50.5vw] z-10 transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] border-r border-goldLight/50 shadow-[inset_-30px_0_70px_rgba(0,0,0,0.92)] ${
          isOpen ? '-translate-x-[104%]' : 'translate-x-0'
        }`}
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.018) 0px,
              rgba(0, 0, 0, 0.28) 24px,
              rgba(212, 175, 55, 0.035) 48px
            ),
            linear-gradient(180deg, #070606 0%, #160f0d 50%, #070606 100%)
          `
        }}
      />

      {/* Right Velvet Curtain Panel with 3D Pleated Drapery Folds */}
      <div
        className={`fixed top-0 bottom-0 right-0 w-[50.5vw] z-10 transition-transform duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] border-l border-goldLight/50 shadow-[inset_30px_0_70px_rgba(0,0,0,0.92)] ${
          isOpen ? 'translate-x-[104%]' : 'translate-x-0'
        }`}
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.018) 0px,
              rgba(0, 0, 0, 0.28) 24px,
              rgba(212, 175, 55, 0.035) 48px
            ),
            linear-gradient(180deg, #070606 0%, #160f0d 50%, #070606 100%)
          `
        }}
      />

      {/* Center Golden Light Leak Beam from Frame 000 */}
      <div
        className={`fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-[6px] z-15 pointer-events-none transition-all duration-500 ${
          isOpen ? 'opacity-0 scale-x-[18]' : 'opacity-100 scale-x-100'
        }`}
        style={{
          background: 'linear-gradient(180deg, transparent, #ffffff 30%, #f3d999 50%, #ff5a1f 70%, transparent)',
          boxShadow: '0 0 35px 10px rgba(255, 180, 50, 0.9), 0 0 70px 20px rgba(255, 90, 31, 0.6)'
        }}
      />

      {/* Center Seam Floating Sparks Canvas */}
      <canvas
        ref={seamCanvasRef}
        className="fixed inset-0 z-20 pointer-events-none"
      />

      {/* Center Grand Monogram Crest */}
      <div
        className={`relative z-30 text-center px-8 py-9 rounded-3xl bg-obsidian/90 backdrop-blur-xl border border-champagne/45 shadow-[0_0_80px_rgba(255,90,31,0.4)] transition-all duration-500 ${
          isOpen ? 'opacity-0 scale-110 -translate-y-4 pointer-events-none' : 'opacity-100 scale-100 translate-y-0'
        }`}
      >
        {/* Animated Flame Emblem */}
        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-goldLight via-champagne to-emberOrange text-obsidian flex items-center justify-center shadow-[0_0_30px_rgba(255,90,31,0.6)] mb-3.5 animate-pulse">
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
            <path d="M12.5 2C12.5 2 18 6.4 18 12.2C18 16.3 15.2 20 11.5 20.9C13 19.3 13.6 17.5 13.2 15.6C12.9 14.1 11.8 13.1 11.2 12C10.5 13.7 9.1 14.8 9.1 16.6C9.1 18.2 10 19.7 11.1 20.8C7.6 20.2 5 17.1 5 13.4C5 9.2 7.8 6.3 9.7 4.4C9.5 6.1 10.2 7.5 11.2 8.4C11.1 5.8 11.6 3.7 12.5 2Z" />
          </svg>
        </div>

        <div className="font-editorial text-4xl sm:text-5xl font-bold tracking-[0.24em] text-bone">
          EMBER
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.34em] text-goldLight mt-1.5 font-semibold">
          900&deg;F WOOD-FIRED HEARTH
        </div>

        {/* Progress Bar & Counter */}
        <div className="w-52 h-1 rounded-full bg-bone/10 overflow-hidden mx-auto mt-5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-champagne via-emberOrange to-goldLight transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="font-mono text-xs font-bold text-bone/80 mt-2.5">
          {percent}% &bull; Igniting Hearth
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted hover:text-goldLight transition-colors underline underline-offset-4 cursor-pointer"
        >
          <span>Enter Restaurant</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
