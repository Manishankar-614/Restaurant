import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { sound } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles, Copy, Check, Flame, ArrowRight } from 'lucide-react';

interface ScratchCardProps {
  onSuccess?: () => void;
  showReserveButton?: boolean;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ onSuccess, showReserveButton = false }) => {
  const { applyPromoCode, showToast, navigateTo } = useApp();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isRevealed, setIsRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);

  const promoCode = 'EMBERGOLD';
  const isScratchingRef = useRef(false);
  const strokeCountRef = useRef(0);

  // Initialize Brushed Molten Gold Canvas
  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = wrapper.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width || wrapper.clientWidth || 360));
    const height = Math.max(130, Math.floor(rect.height || wrapper.clientHeight || 140));

    canvas.width = width;
    canvas.height = height;
    canvas.style.opacity = '1';
    canvas.style.pointerEvents = 'auto';

    ctx.globalCompositeOperation = 'source-over';

    // Brushed molten gold metallic foil texture
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#b57c1e');
    grad.addColorStop(0.25, '#f6d379');
    grad.addColorStop(0.5, '#d89226');
    grad.addColorStop(0.75, '#fce49e');
    grad.addColorStop(1, '#9c6312');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Metallic diagonal grain strokes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -height; i < width + height; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - height, height);
      ctx.stroke();
    }

    // Circular wax seal stamp outline in center
    ctx.strokeStyle = 'rgba(18, 12, 6, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, 42, 0, Math.PI * 2);
    ctx.stroke();

    // Embossed text
    ctx.fillStyle = 'rgba(18, 12, 6, 0.85)';
    ctx.font = '700 13px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '0.18em';
    ctx.fillText('SWIPE TO BURN GOLDEN SEAL', width / 2, height / 2 - 2);

    ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(18, 12, 6, 0.68)';
    ctx.fillText('OR CLICK "IGNITE SEAL" BELOW', width / 2, height / 2 + 16);
  }, []);

  useEffect(() => {
    const timer = setTimeout(initCanvas, 40);
    window.addEventListener('resize', initCanvas);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', initCanvas);
    };
  }, [initCanvas]);

  const triggerReveal = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    setScratchProgress(100);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.opacity = '0';
      canvas.style.pointerEvents = 'none';
    }

    sound.playChime();

    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#E5A93C', '#FF5A1F', '#FCD34D', '#FFF4CC']
    });

    showToast('Secret VIP Code EMBERGOLD Unveiled!', 'gift');
    if (onSuccess) onSuccess();
  }, [isRevealed, onSuccess, showToast]);

  const scratchAt = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 4 === 0) {
      sound.playClick();
      setScratchProgress((prev) => Math.min(95, prev + 8));
    }

    if (strokeCountRef.current > 20) {
      triggerReveal();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isScratchingRef.current = true;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isScratchingRef.current) {
      scratchAt(e.clientX, e.clientY);
    }
  };

  const handlePointerUp = () => {
    isScratchingRef.current = false;
  };

  const handleInstantIgnite = () => {
    sound.playSizzle();
    triggerReveal();
  };

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(promoCode);
      setCopied(true);
      showToast('Code EMBERGOLD copied to clipboard!', 'check');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleApplyToCart = () => {
    applyPromoCode(promoCode);
  };

  return (
    <div className="w-full space-y-4">
      {/* Scratch Box Wrapper */}
      <div
        ref={wrapperRef}
        data-cursor="SCRATCH"
        className="relative h-36 sm:h-40 w-full rounded-2xl overflow-hidden border-2 border-moltenGold/50 bg-[#0c0907] select-none touch-none shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]"
      >
        {/* UNDERLYING SECRET OFFER */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#1a130e] via-[#0d0907] to-[#1f150e] text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] uppercase font-bold tracking-widest mb-1">
            <Sparkles className="w-3 h-3" />
            <span>VIP Privilege Unlocked</span>
          </div>
          <span className="font-cinzel text-3xl sm:text-4xl font-bold tracking-[0.25em] text-champagne text-transparent bg-clip-text bg-gradient-to-r from-moltenGold via-amber-200 to-emberOrange">
            {promoCode}
          </span>
          <span className="text-[11px] text-muted mt-1">
            Enjoy 15% off all prime cuts, sides &amp; tableside cocktails
          </span>
        </div>

        {/* BRUSHED GOLD FOIL CANVAS */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full cursor-crosshair z-10 transition-opacity duration-300"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>

      {/* Progress & Actions */}
      <div className="space-y-3">
        {!isRevealed && scratchProgress > 0 && (
          <div className="w-full bg-champagne/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-moltenGold to-emberOrange h-full rounded-full transition-all duration-300"
              style={{ width: `${scratchProgress}%` }}
            />
          </div>
        )}

        {isRevealed ? (
          <div className="space-y-3 animate-fadeIn">
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCopyCode}
                data-cursor="COPY"
                className="py-3 px-4 rounded-xl bg-charcoal hover:bg-surface border border-champagne/20 text-champagne text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-moltenGold" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button
                onClick={handleApplyToCart}
                data-cursor="APPLY"
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-moltenGold to-emberOrange text-obsidian text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(255,90,31,0.5)] transition-all btn-sheen"
              >
                <Flame className="w-4 h-4" />
                <span>Apply to Order</span>
              </button>
            </div>

            {showReserveButton && (
              <button
                onClick={() => navigateTo('reserve')}
                data-cursor="RESERVE"
                className="w-full py-3.5 rounded-xl bg-charcoal/90 hover:bg-surface border border-moltenGold/40 text-champagne text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Reserve a Table With Offer</span>
                <ArrowRight className="w-4 h-4 text-moltenGold" />
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-muted flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-moltenGold" />
              <span>Drag your pointer across the foil to burn the seal</span>
            </span>

            <button
              onClick={handleInstantIgnite}
              data-cursor="IGNITE"
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-moltenGold/15 hover:bg-moltenGold/25 border border-moltenGold/40 text-moltenGold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm hover:border-moltenGold"
            >
              <Flame className="w-4 h-4 text-emberOrange" />
              <span>Ignite Seal (Instant)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
