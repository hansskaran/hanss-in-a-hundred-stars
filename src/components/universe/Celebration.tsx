import { useEffect, useRef } from "react";

const COLORS = ["#D9B77E", "#F4C6D6", "#FFF6E9", "#C9B9E8"] as const;
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number; spin: number };

function useCanvas(setup: (ctx: CanvasRenderingContext2D, size: () => { w: number; h: number }) => () => void, deps: unknown[]) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const stop = setup(ctx, () => ({ w, h }));
    return () => {
      stop();
      window.removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Soft, occasional fireworks for the finale sky. */
export function Fireworks() {
  const ref = useCanvas((ctx, size) => {
    let sparks: Spark[] = [];
    let raf = 0;
    let last = performance.now();
    let next = 600;
    const burst = () => {
      const { w, h } = size();
      const x = w * (0.15 + Math.random() * 0.7);
      const y = h * (0.1 + Math.random() * 0.32);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)] ?? "#D9B77E";
      const n = 34 + Math.floor(Math.random() * 22);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const v = 40 + Math.random() * 70;
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 1.3 + Math.random() * 0.9, color, size: 1 + Math.random() * 1.2, spin: 0 });
      }
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      next -= dt * 1000;
      if (next <= 0) {
        burst();
        next = 1500 + Math.random() * 2200;
      }
      const { w, h } = size();
      ctx.clearRect(0, 0, w, h);
      sparks = sparks.filter((s) => s.life < s.max);
      for (const s of sparks) {
        s.life += dt;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 26 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = Math.max(0, 1 - s.life / s.max) * 0.85;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

/** A shower of confetti and golden sparks every time `fire` changes. */
export function ConfettiBurst({ fire }: { fire: number }) {
  const ref = useCanvas(
    (ctx, size) => {
      if (fire === 0) return () => {};
      const { w, h } = size();
      const sparks: Spark[] = Array.from({ length: 150 }, (_, i) => {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
        const v = 180 + Math.random() * 380;
        return {
          x: w / 2 + (Math.random() - 0.5) * 60,
          y: h * 0.42,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          life: 0,
          max: 2.6 + Math.random() * 1.6,
          color: COLORS[i % COLORS.length] ?? "#D9B77E",
          size: 3 + Math.random() * 4,
          spin: Math.random() * Math.PI,
        };
      });
      let raf = 0;
      let last = performance.now();
      const frame = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (const s of sparks) {
          if (s.life >= s.max) continue;
          alive = true;
          s.life += dt;
          s.vx *= 0.99;
          s.vy += 420 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.spin += dt * 6;
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - s.life / s.max);
          ctx.translate(s.x, s.y);
          ctx.rotate(s.spin);
          ctx.fillStyle = s.color;
          ctx.fillRect(-s.size / 2, -s.size / 4, s.size, s.size / 2);
          ctx.restore();
        }
        if (alive) raf = requestAnimationFrame(frame);
        else ctx.clearRect(0, 0, w, h);
      };
      raf = requestAnimationFrame(frame);
      return () => cancelAnimationFrame(raf);
    },
    [fire],
  );
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
