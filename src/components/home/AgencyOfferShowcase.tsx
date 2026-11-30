import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowUpRight, Sparkles, QrCode } from 'lucide-react';

export const AgencyOfferShowcase: React.FC = () => {
  const { setIsWebsiteBookingModalOpen } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background floating ember sparks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      decay: number;
    }

    const sparks: Spark[] = [];

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.4) {
        sparks.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -(Math.random() * 2.2 + 0.8),
          size: Math.random() * 2.2 + 0.8,
          alpha: 0.9,
          decay: Math.random() * 0.008 + 0.004,
        });
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0 || s.y < -10) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = '#ff5a1f';
        ctx.shadowColor = '#f3d999';
        ctx.shadowBlur = 8;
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
  }, []);

  return (
    <section
      id="agency-offer-showcase"
      className="relative border-t-2 border-champagne/30 bg-gradient-to-b from-[#060505] via-[#120e0c] to-[#070606] py-24 lg:py-32 overflow-hidden text-center"
    >
      {/* Background Floating Ember Sparks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Ambient background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,90,31,0.18),transparent_65%)] pointer-events-none" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-emberOrange/12 blur-[160px] pointer-events-none" />
      <div className="absolute -right-20 top-1/3 w-[500px] h-[500px] rounded-full bg-goldLight/12 blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prototype Announcement Header */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-charcoal/90 border border-goldLight/40 shadow-ember mb-6 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 text-goldLight" />
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-goldLight font-bold">
            PROTOTYPE SHOWCASE &bull; SPECIAL LAUNCH OFFER
          </span>
        </div>

        <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-bone max-w-3xl mx-auto leading-tight">
          We Build Websites Like This For Your Brand.
        </h2>
        <p className="text-muted text-sm sm:text-base max-w-xl mx-auto mt-3 font-light leading-relaxed">
          Cinema-grade motion graphics, interactive 3D elements, live booking blueprints, and conversion-optimized luxury engineering.
        </p>

        {/* 3D Trio of Floating Devices matching Video Frames 026-029 */}
        <div className="relative my-14 flex items-center justify-center">
          <div className="relative w-full max-w-4xl h-[340px] sm:h-[440px] flex items-center justify-center">
            {/* Left Angled Tablet: EMBER Live Hearth Experience */}
            <div className="animate-device-desktop absolute left-2 sm:left-12 top-6 sm:top-8 w-[240px] sm:w-[350px] aspect-[16/10] rounded-2xl bg-charcoal border border-champagne/30 shadow-[0_25px_60px_rgba(0,0,0,0.95)] -rotate-6 transition-transform hover:-rotate-3 duration-500 overflow-hidden hidden sm:block">
              <div className="h-6 px-3 bg-[#110e0c] border-b border-bone/10 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
              </div>
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80"
                alt="EMBER Live Hearth Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent flex items-end p-3">
                <span className="font-mono text-[9px] uppercase tracking-widest text-goldLight font-bold">
                  Live-Fire Interactive Web Design
                </span>
              </div>
            </div>

            {/* Right Angled Tablet: Open Kitchen Plating */}
            <div className="animate-device-desktop absolute right-2 sm:right-12 top-6 sm:top-8 w-[240px] sm:w-[350px] aspect-[16/10] rounded-2xl bg-charcoal border border-champagne/30 shadow-[0_25px_60px_rgba(0,0,0,0.95)] rotate-6 transition-transform hover:rotate-3 duration-500 overflow-hidden hidden sm:block">
              <div className="h-6 px-3 bg-[#110e0c] border-b border-bone/10 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
              </div>
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
                alt="Culinary Plating Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent flex items-end p-3">
                <span className="font-mono text-[9px] uppercase tracking-widest text-goldLight font-bold">
                  Chef's Tasting Counter &amp; Floorplan
                </span>
              </div>
            </div>

            {/* Center Floating Smartphone with VIP Gold Pass & 900°F Red Wax Seal (Frames 026-029) */}
            <div className="animate-device-mobile relative z-20 w-[190px] sm:w-[230px] aspect-[9/18] rounded-[2.2rem] p-2 bg-gradient-to-b from-goldLight via-[#2c2117] to-emberOrange shadow-[0_30px_70px_rgba(0,0,0,0.98),0_0_40px_rgba(255,90,31,0.4)]">
              <div className="relative w-full h-full rounded-[1.85rem] overflow-hidden bg-obsidian border border-bone/20 p-3.5 flex flex-col justify-between text-center">
                {/* Speaker pill notch */}
                <div className="w-12 h-2.5 rounded-full bg-charcoal mx-auto mb-2" />

                {/* VIP Pass Header */}
                <div className="border-b border-champagne/20 pb-2">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-goldLight block font-bold">
                    VIP DINING PASS &bull; CONFIRMED
                  </span>
                  <div className="font-editorial text-sm font-bold text-bone mt-0.5">
                    EMBER
                  </div>
                </div>

                {/* 3D Red 900°F Wax Seal */}
                <div className="my-auto py-2">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-gradient-to-br from-[#b91c1c] via-[#991b1b] to-[#450a0a] border-2 border-goldLight/70 shadow-[0_0_20px_rgba(185,28,28,0.7)] flex flex-col items-center justify-center text-center hover:scale-105 transition-transform">
                    <span className="font-editorial text-xs sm:text-sm font-extrabold text-amber-200 leading-none">
                      900&deg;F
                    </span>
                    <span className="font-mono text-[7px] uppercase tracking-widest text-amber-300/80">
                      EMBER
                    </span>
                  </div>
                </div>

                {/* QR Code and Pass ID */}
                <div className="pt-2 border-t border-bone/15 flex flex-col items-center gap-1.5">
                  <div className="p-1 rounded-lg bg-white text-obsidian shadow-sm">
                    <QrCode className="w-8 h-8" />
                  </div>
                  <span className="font-mono text-[8px] text-muted">
                    PASS #EMB-2026-VIP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3D Ribbon Banner, 90% OFF Badge & ₹3,999 Pricing (Matching Video Finale 026-029) */}
        <div className="relative max-w-xl mx-auto space-y-6">
          {/* Ribbon & 90% OFF badge cluster */}
          <div className="flex items-center justify-center gap-3">
            {/* 3D Metallic Gold Ribbon with Light Sweep Sheen */}
            <div className="animate-gold-sweep px-7 sm:px-9 py-2.5 rounded-xl bg-gradient-to-r from-[#b8860b] via-[#f3d999] via-[#ffffff] to-[#b8860b] text-obsidian font-mono text-xs sm:text-sm font-black tracking-[0.26em] uppercase shadow-[0_8px_25px_rgba(212,175,55,0.45)] border-y-2 border-white/60">
              YEAR END SALE
            </div>

            {/* 90% OFF Shield Badge with Neon Pulse */}
            <div className="animate-badge-glow px-4 py-2 rounded-xl bg-gradient-to-b from-[#1c1815] to-obsidian border-2 border-goldLight text-goldLight font-mono text-xs sm:text-sm font-black tracking-wider uppercase">
              90% OFF
            </div>
          </div>

          {/* Giant 3D Typography */}
          <div className="space-y-1">
            <div className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-bone leading-none drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
              &#8377;3,999 -
            </div>
            <div className="font-mono text-sm sm:text-xl uppercase tracking-[0.36em] text-goldLight font-bold">
              ALL-INCLUSIVE BUILD
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted font-light max-w-md mx-auto leading-relaxed">
            As this is a live prototype demonstration, we can build a fully custom, cinema-grade animated website like this for your brand at &#8377;3,999 (90% off standard commercial pricing).
          </p>

          {/* Golden CTA Pill Button with Orbiting Particles */}
          <div className="relative pt-4 inline-block">
            {/* 3D Orbiting Golden Particle Ring (Video Frame 029) */}
            <div className="absolute inset-0 -m-3 pointer-events-none flex items-center justify-center">
              <div className="animate-orbit-ring w-full h-full rounded-full border border-goldLight/40 shadow-[0_0_15px_rgba(212,175,55,0.6)]" />
            </div>

            <button
              type="button"
              onClick={() => setIsWebsiteBookingModalOpen(true)}
              className="btn-sheen relative z-10 inline-flex items-center justify-center gap-3 px-10 py-4.5 rounded-full bg-gradient-to-r from-[#c89b3c] via-goldLight to-champagne hover:from-goldLight hover:to-emberOrange text-obsidian font-mono font-black text-xs sm:text-sm uppercase tracking-[0.24em] shadow-[0_0_35px_rgba(255,90,31,0.6)] hover:shadow-[0_0_50px_rgba(255,90,31,0.9)] transition-all cursor-pointer"
            >
              <span>BOOK YOUR WEBSITE</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-muted/80 leading-relaxed pt-2">
            Limited prototype launch slots available &bull; Excludes domain &amp; hosting &bull; T&amp;C Apply
          </p>
        </div>
      </div>
    </section>
  );
};
