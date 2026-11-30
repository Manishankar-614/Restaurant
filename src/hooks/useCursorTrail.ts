import { useEffect, useRef, useState } from 'react';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

export function useCursorTrail() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const mouseRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const sparksRef = useRef<Spark[]>([]);
  const lastSpawnRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    const resize = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnSparks = (x: number, y: number, count = 2, burst = false) => {
      const colors = ['#FF5A1F', '#E5A93C', '#FCD34D', '#FFF4CC'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? Math.random() * 5 + 2 : Math.random() * 1.5 + 0.4;
        const life = burst ? 40 + Math.random() * 25 : 22 + Math.random() * 18;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed + (burst ? 0 : (Math.random() - 0.5) * 0.4),
          vy: Math.sin(angle) * speed - (burst ? Math.random() * 2 : Math.random() * 0.8),
          size: burst ? Math.random() * 3 + 1.2 : Math.random() * 2 + 0.8,
          life,
          maxLife: life,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      if (sparksRef.current.length > 200) {
        sparksRef.current.splice(0, sparksRef.current.length - 200);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseRef.current = { x, y };

      if (!document.body.classList.contains('custom-cursor-active')) {
        document.body.classList.add('custom-cursor-active');
        setIsVisible(true);
      }

      // Spawn trail sparks if moved significantly
      const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);
      if (dist > 10) {
        spawnSparks(x, y, 1, false);
        lastSpawnRef.current = { x, y };
      }

      // Check for hover label
      const target = e.target as HTMLElement | null;
      if (target) {
        const labeled = target.closest('[data-cursor]') as HTMLElement | null;
        if (labeled) {
          const label = labeled.getAttribute('data-cursor');
          setCursorText(label);
          setIsHovered(true);
        } else {
          const interactive = target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer');
          if (interactive) {
            setCursorText(null);
            setIsHovered(true);
          } else {
            setCursorText(null);
            setIsHovered(false);
          }
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnSparks(e.clientX, e.clientY, 16, true);
    };

    const handlePointerLeave = () => {
      document.body.classList.remove('custom-cursor-active');
      setIsVisible(false);
    };

    const handlePointerEnter = () => {
      document.body.classList.add('custom-cursor-active');
      setIsVisible(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    document.addEventListener('mouseenter', handlePointerEnter);

    // Animation loop: direct DOM transform update for 60fps/120fps buttery smoothness
    let animId: number;

    const loop = () => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update inner dot immediately
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }

      // Lerp outer ring for smooth trailing spring physics
      ringPosRef.current.x += (mx - ringPosRef.current.x) * 0.22;
      ringPosRef.current.y += (my - ringPosRef.current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      // Animate Canvas Sparks
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const sparks = sparksRef.current;

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.04; // gravity
          s.vx *= 0.98; // air drag
          s.life--;

          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          const alpha = Math.max(0, s.life / s.maxLife);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.color;
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * alpha, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      document.removeEventListener('mouseenter', handlePointerEnter);
      document.body.classList.remove('custom-cursor-active');
      cancelAnimationFrame(animId);
    };
  }, []);

  return {
    cursorText,
    isHovered,
    isVisible,
    canvasRef,
    dotRef,
    ringRef
  };
}
