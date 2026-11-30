import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../../context/AppContext';
import { ALCHEMY_STAGES, MENU_ITEMS } from '../../data/restaurantData';
import { Flame, Plus, Minus } from 'lucide-react';

export const FireAlchemySection: React.FC = () => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(3); // Default to 900°F
  const [isSwapping, setIsSwapping] = useState<boolean>(false);
  const [wheelRotationDeg, setWheelRotationDeg] = useState<number>(315); // Default 900°F
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const { addToCart } = useApp();

  const roaringCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dialContainerRef = useRef<HTMLDivElement | null>(null);
  const dragCenterRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const currentStage = ALCHEMY_STAGES[activeStageIdx] || ALCHEMY_STAGES[3];
  const currentDish = MENU_ITEMS.find((d) => d.id === currentStage.dishId) || MENU_ITEMS[0];

  // Map temperature stage to rotation angle:
  // Stage 0: 250°F -> 45°
  // Stage 1: 450°F -> 135°
  // Stage 2: 700°F -> 225°
  // Stage 3: 900°F -> 315°
  const STAGE_ANGLES = [45, 135, 225, 315];

  // Emit a burst of golden micro-ember sparks
  const emitSparks = useCallback((count = 24) => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      decay: number;
      color: string;
    }

    const sparks: Spark[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5.5;
      const dist = 110 + Math.random() * 30;
      sparks.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 2,
        vy: Math.sin(angle) * speed - (1 + Math.random() * 3),
        size: 1.5 + Math.random() * 3,
        alpha: 1,
        decay: 0.025 + Math.random() * 0.035,
        color: Math.random() > 0.4 ? '#ff5a1f' : '#fde047',
      });
    }

    let animId: number;
    const animateSparks = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;

      for (const s of sparks) {
        if (s.alpha <= 0) continue;
        alive++;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.08; // subtle gravity
        s.alpha -= s.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (alive > 0) {
        animId = requestAnimationFrame(animateSparks);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    animId = requestAnimationFrame(animateSparks);
    return () => cancelAnimationFrame(animId);
  }, []);

  const selectStage = useCallback(
    (idx: number) => {
      const clampedIdx = Math.max(0, Math.min(ALCHEMY_STAGES.length - 1, idx));
      if (clampedIdx === activeStageIdx) return;
      setIsSwapping(true);
      setWheelRotationDeg(STAGE_ANGLES[clampedIdx]);
      emitSparks(30);

      setTimeout(() => {
        setActiveStageIdx(clampedIdx);
        setIsSwapping(false);
      }, 160);
    },
    [activeStageIdx, emitSparks]
  );

  const handleStepTemp = (delta: number) => {
    selectStage(activeStageIdx + delta);
  };

  // Spark canvas sizing
  useEffect(() => {
    const canvas = sparkCanvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }, []);

  // Roaring Fire Particle Canvas
  useEffect(() => {
    const canvas = roaringCanvasRef.current;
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

    interface FlameTongue {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      life: number;
      maxLife: number;
      colorGrad: string[];
    }

    const flames: FlameTongue[] = [];
    const intensity = currentStage.flameIntensity;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const spawnCount = Math.floor(16 * intensity + 4);
      const centerX = canvas.width / 2;
      const centerY = canvas.height * 0.58;

      for (let i = 0; i < spawnCount; i++) {
        const spreadX = (Math.random() - 0.5) * 150 * intensity;
        const pLife = 26 + Math.random() * 34;
        flames.push({
          x: centerX + spreadX,
          y: centerY + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * (2.8 * intensity),
          vy: -(Math.random() * 5.6 + 3.2) * intensity,
          radius: (Math.random() * 34 + 18) * intensity,
          life: pLife,
          maxLife: pLife,
          colorGrad:
            currentStage.temp >= 700
              ? ['#ffffff', '#fde047', '#ff5a1f', '#b91c1c']
              : ['#fef08a', '#f59e0b', '#d97706', '#78350f'],
        });
      }

      for (let i = flames.length - 1; i >= 0; i--) {
        const f = flames[i];
        f.x += f.vx + Math.sin(f.y * 0.04) * 1.5;
        f.y += f.vy;
        f.radius *= 0.965;
        f.life--;

        if (f.life <= 0 || f.radius < 1) {
          flames.splice(i, 1);
          continue;
        }

        const alpha = (f.life / f.maxLife) * (0.85 * intensity);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, f.colorGrad[0]);
        grad.addColorStop(0.25, f.colorGrad[1]);
        grad.addColorStop(0.65, f.colorGrad[2]);
        grad.addColorStop(1, 'transparent');

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = grad;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [currentStage.flameIntensity, currentStage.temp]);

  // Touch and Mouse Dragging for the 3D Brass Wheel
  const handlePointerDown = (e: React.PointerEvent) => {
    if (!dialContainerRef.current) return;
    const rect = dialContainerRef.current.getBoundingClientRect();
    dragCenterRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragCenterRef.current.x;
    const dy = e.clientY - dragCenterRef.current.y;
    let deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;

    setWheelRotationDeg(deg);

    // Find closest stage while dragging
    let bestIdx = 0;
    let minDiff = 999;
    STAGE_ANGLES.forEach((ang, idx) => {
      const diff = Math.abs(ang - deg);
      if (diff < minDiff) {
        minDiff = diff;
        bestIdx = idx;
      }
    });

    if (bestIdx !== activeStageIdx) {
      setActiveStageIdx(bestIdx);
      emitSparks(8);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);

    // Snap to the exact stage angle
    setWheelRotationDeg(STAGE_ANGLES[activeStageIdx]);
    emitSparks(24);
  };

  const needleRotation = wheelRotationDeg - 90;

  return (
    <section
      id="fire-alchemy-section"
      className="relative py-24 lg:py-32 border-y border-bone/10 overflow-hidden bg-gradient-to-b from-charcoal/60 via-[#100c0a] to-charcoal/60"
    >
      {/* Dynamic ambient fire glow responding to active heat */}
      <div
        className="absolute inset-0 transition-all duration-700 pointer-events-none"
        style={{ background: currentStage.ambient }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cinema-Grade Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-obsidian border border-bone/15 mb-3 shadow-ember">
            <span className="w-2 h-2 rounded-full bg-emberOrange animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-goldLight font-bold">
              INTERACTIVE WOOD-FIRED ENGINEERING
            </span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-bone mt-2">
            900&deg;F Fire Alchemy
          </h2>
          <p className="text-muted text-sm sm:text-base mt-3 font-light leading-relaxed">
            Rotate our heavy machined brass hearth regulator—or select temperature stages—to witness live flames erupt and forge each signature cut.
          </p>
        </div>

        {/* 2-Column Split: Realistic 3D Brass Valve on Left, Forged Dish on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Realistic 3D Machined Brass Regulator Valve (Video Frames 006-010) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {/* The Valve & Flame Stage */}
            <div
              ref={dialContainerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full max-w-[430px] aspect-square flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none"
            >
              {/* Explosive Roaring Fire Flames Canvas directly behind the brass valve */}
              <canvas
                ref={roaringCanvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none z-0"
              />

              {/* Spark Emitter Canvas */}
              <canvas
                ref={sparkCanvasRef}
                className="absolute inset-0 w-full h-full pointer-events-none z-30"
              />

              {/* Glowing Background Radial Aura */}
              <div
                className="absolute w-72 h-72 rounded-full transition-all duration-700 blur-[80px] pointer-events-none"
                style={{ background: currentStage.glow }}
              />

              {/* INDUSTRIAL BRASS VALVE ASSEMBLY */}
              <div className="relative z-10 w-72 h-72 sm:w-88 sm:h-88 flex items-center justify-center">
                {/* Horizontal Machined Brass Pipe Fitting (Right Side Pipe Thread Connection) */}
                <div
                  className="absolute right-[-10px] w-32 sm:w-40 h-14 sm:h-16 rounded-r-xl border-y-2 border-r-2 border-[#f3d999]/70 shadow-[0_12px_30px_rgba(0,0,0,0.9)] z-10 flex items-center justify-end pr-2 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, #d4af37 0%, #fce49e 18%, #996515 50%, #422806 82%, #1a1004 100%)',
                  }}
                >
                  {/* Pipe Thread Grooves */}
                  <div className="flex gap-1.5 h-full items-center opacity-90">
                    <span className="w-1.5 h-full bg-[#3d2407] border-r border-[#f3d999]/40" />
                    <span className="w-1.5 h-full bg-[#3d2407] border-r border-[#f3d999]/40" />
                    <span className="w-1.5 h-full bg-[#3d2407] border-r border-[#f3d999]/40" />
                    <span className="w-2.5 h-full bg-[#52320b] border-r-2 border-[#f3d999]/60" />
                  </div>
                </div>

                {/* Left Pipe Flange Connection */}
                <div
                  className="absolute left-[-10px] w-14 sm:w-18 h-14 sm:h-16 rounded-l-xl border-y-2 border-l-2 border-[#f3d999]/70 shadow-[0_12px_30px_rgba(0,0,0,0.9)] z-10 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, #d4af37 0%, #fce49e 18%, #996515 50%, #422806 82%, #1a1004 100%)',
                  }}
                />

                {/* Cast Brass Outer Valve Body Housing */}
                <div
                  className="absolute w-56 h-56 sm:w-68 sm:h-68 rounded-full border-4 border-[#fce49e] shadow-[0_25px_60px_rgba(0,0,0,0.95),inset_0_4px_16px_rgba(255,255,255,0.45)] z-20 flex items-center justify-center"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 35%, #fff5be 0%, #d4af37 32%, #8c5912 68%, #2e1d05 100%)',
                  }}
                >
                  {/* Knurled Brass Grip Texture Ring */}
                  <div className="absolute inset-1.5 rounded-full border border-bone/25 opacity-35 bg-[repeating-conic-gradient(#000_0deg_3deg,#fff_3deg_6deg)] pointer-events-none" />

                  {/* Hex Rivet Studs around perimeter (8 Rivets) */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <div
                      key={angle}
                      className="absolute w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#8c5912] to-[#2e1d05] border border-[#f3d999] shadow-sm pointer-events-none"
                      style={{
                        transform: `rotate(${angle}deg) translate(0, -96px)`,
                      }}
                    />
                  ))}

                  {/* 4-SPOKE ROTATING MACHINED WHEEL HANDLES (Frames 006-010) */}
                  <div
                    className={`absolute inset-0 w-full h-full rounded-full z-30 ${
                      isDragging ? '' : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    }`}
                    style={{ transform: `rotate(${wheelRotationDeg}deg)` }}
                  >
                    {/* Spoke 1 (Top) */}
                    <div className="absolute top-[-30px] sm:top-[-40px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#d4af37] to-[#452c08] border-2 border-[#fce49e] shadow-[0_8px_18px_rgba(0,0,0,0.85)] flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1b140d]" />
                      </div>
                      <div className="w-3.5 sm:w-4 h-8 sm:h-10 bg-gradient-to-r from-[#8c5912] via-[#fce49e] to-[#452c08] border-x border-[#fce49e]/60" />
                    </div>

                    {/* Spoke 2 (Right) */}
                    <div className="absolute right-[-30px] sm:right-[-40px] top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                      <div className="h-3.5 sm:h-4 w-8 sm:h-10 w-8 sm:w-10 bg-gradient-to-b from-[#8c5912] via-[#fce49e] to-[#452c08] border-y border-[#fce49e]/60" />
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#d4af37] to-[#452c08] border-2 border-[#fce49e] shadow-[0_8px_18px_rgba(0,0,0,0.85)] flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1b140d]" />
                      </div>
                    </div>

                    {/* Spoke 3 (Bottom) */}
                    <div className="absolute bottom-[-30px] sm:bottom-[-40px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
                      <div className="w-3.5 sm:w-4 h-8 sm:h-10 bg-gradient-to-r from-[#8c5912] via-[#fce49e] to-[#452c08] border-x border-[#fce49e]/60" />
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#d4af37] to-[#452c08] border-2 border-[#fce49e] shadow-[0_8px_18px_rgba(0,0,0,0.85)] flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1b140d]" />
                      </div>
                    </div>

                    {/* Spoke 4 (Left) */}
                    <div className="absolute left-[-30px] sm:left-[-40px] top-1/2 -translate-y-1/2 flex items-center pointer-events-none">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#d4af37] to-[#452c08] border-2 border-[#fce49e] shadow-[0_8px_18px_rgba(0,0,0,0.85)] flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1b140d]" />
                      </div>
                      <div className="h-3.5 sm:h-4 w-8 sm:w-10 bg-gradient-to-b from-[#8c5912] via-[#fce49e] to-[#452c08] border-y border-[#fce49e]/60" />
                    </div>
                  </div>

                  {/* Recessed Center Dial Face with Engraved Degrees */}
                  <div className="relative z-40 w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#120e0b] border-2 border-[#d4af37]/70 shadow-[inset_0_12px_28px_rgba(0,0,0,0.98)] flex flex-col items-center justify-center p-2">
                    {/* Degree Tick Arc SVG */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 180 180">
                      <circle cx="90" cy="90" r="74" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
                      <circle
                        cx="90"
                        cy="90"
                        r="74"
                        fill="none"
                        stroke="#ff5a1f"
                        strokeWidth="6"
                        strokeDasharray={464.95}
                        strokeDashoffset={464.95 * (1 - (currentStage.temp / 900) * 0.88)}
                        strokeLinecap="round"
                        className="transition-all duration-700 ease-out"
                      />
                    </svg>

                    {/* Precision Steel/Brass Indicator Needle */}
                    <div
                      className={`absolute w-full h-full flex items-center justify-center pointer-events-none z-10 ${
                        isDragging ? '' : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                      }`}
                      style={{ transform: `rotate(${needleRotation}deg)` }}
                    >
                      <div className="relative h-24 w-3.5 -top-7 flex flex-col items-center">
                        <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[50px] border-b-[#ff5a1f] filter drop-shadow-[0_0_8px_#ff5a1f]" />
                        <div className="w-2.5 h-16 bg-gradient-to-b from-[#ff5a1f] via-[#d4af37] to-[#8c5912] rounded-sm shadow-md" />
                      </div>
                    </div>

                    {/* Central Brass Bolt Pivot Cap */}
                    <div className="relative z-20 w-9 h-9 rounded-full bg-gradient-to-br from-[#fff2a8] via-[#d4af37] to-[#3d2708] border-2 border-[#fce49e] shadow-lg flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#17110a] border border-[#d4af37]/40 flex items-center justify-center">
                        <div className="w-1.5 h-0.5 bg-[#d4af37]" />
                      </div>
                    </div>

                    {/* Live Digital Temperature Readout */}
                    <div className="relative z-20 text-center mt-3 pointer-events-none">
                      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-goldLight font-bold block">
                        STAGE 0{activeStageIdx + 1}
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-black text-bone block leading-none drop-shadow-md mt-0.5">
                        {currentStage.temp}&deg;F
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-wider text-amber-300 block mt-1">
                        {currentStage.shortLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tactile Machined Step Buttons & 4 Temperature Presets */}
            <div className="mt-8 flex flex-col items-center gap-3.5 w-full max-w-md">
              {/* Turn Up / Cool Down Buttons */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleStepTemp(-1)}
                  disabled={activeStageIdx === 0}
                  className="px-4 py-2 rounded-xl bg-charcoal/90 border border-champagne/30 text-champagne hover:border-goldLight hover:bg-surface disabled:opacity-35 disabled:cursor-not-allowed flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                  <span>Cool Down</span>
                </button>

                <div className="px-3 py-1 rounded-full bg-obsidian border border-bone/15 font-mono text-[10px] uppercase tracking-[0.2em] text-goldLight font-bold">
                  Drag Wheel or Click Stage
                </div>

                <button
                  type="button"
                  onClick={() => handleStepTemp(1)}
                  disabled={activeStageIdx === ALCHEMY_STAGES.length - 1}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-champagne/20 via-emberOrange/30 to-champagne/20 border border-emberOrange/60 text-amber-200 hover:text-bone hover:border-amber-300 disabled:opacity-35 disabled:cursor-not-allowed flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <span>Turn Up Heat</span>
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* 4 Discrete Temperature Stages */}
              <div className="grid grid-cols-4 gap-2.5 w-full">
                {ALCHEMY_STAGES.map((st, idx) => {
                  const isActive = idx === activeStageIdx;
                  return (
                    <button
                      key={st.temp}
                      type="button"
                      onClick={() => selectStage(idx)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-br from-[#2a170e] via-charcoal to-[#1f110a] border-emberOrange text-bone shadow-[0_0_20px_rgba(255,90,31,0.5)] scale-105'
                          : 'bg-obsidian/70 border-bone/12 text-muted hover:border-champagne/40 hover:text-bone'
                      }`}
                    >
                      <span className="block font-mono text-xs sm:text-sm font-bold text-bone">
                        {st.temp}&deg;F
                      </span>
                      <span className="block text-[9px] uppercase tracking-wider text-goldLight opacity-85 mt-0.5 truncate font-medium">
                        {st.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Forged Dish Showcase Card */}
          <div className="lg:col-span-6">
            <div
              className={`p-6 sm:p-8 rounded-[2rem] bg-gradient-to-b from-charcoal/90 via-surface to-charcoal border border-champagne/25 shadow-2xl transition-all duration-300 ${
                isSwapping ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              }`}
            >
              {/* Dish Header & Temperature Banner */}
              <div className="flex items-center justify-between pb-4 border-b border-bone/10 mb-6">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-emberOrange animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-goldLight font-bold">
                    FORGED AT {currentStage.temp}&deg;F
                  </span>
                </div>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-obsidian border border-bone/20 text-muted">
                  Wood: {currentStage.wood}
                </span>
              </div>

              {/* Dish Hero Image with subtle glow */}
              <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-bone/15 mb-6 group">
                <img
                  src={currentDish.image}
                  alt={currentDish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />

                {/* Price Tag Overlay */}
                <div className="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-obsidian/90 border border-goldLight/50 text-goldLight font-mono text-sm font-bold shadow-lg">
                  ${currentDish.price}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-bone mb-2">
                {currentDish.name}
              </h3>
              <p className="text-muted text-xs sm:text-sm leading-relaxed mb-6">
                {currentStage.technique}
              </p>

              {/* Quick Add CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-bone/10">
                <div className="text-xs text-muted">
                  <span className="text-goldLight font-bold">Wood Profile:</span>{' '}
                  {currentDish.woodProfile}
                </div>
                <button
                  type="button"
                  onClick={(e) => addToCart(currentDish, e)}
                  className="btn-sheen px-5 py-2.5 rounded-xl bg-gradient-to-r from-moltenGold via-champagne to-emberOrange text-obsidian text-xs font-mono font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(255,90,31,0.5)] transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Order</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
