import { useEffect, useRef } from "react";

const PALETTE = ["#FFF6E9", "#D9B77E", "#F4C6D6", "#C9B9E8"] as const;

/** Twinkling stars and slow golden dust, drawn once behind every page. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type Star = { x: number; y: number; r: number; phase: number; speed: number; color: string; vy: number };
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(240, Math.round((w * h) / 4200));
      stars = Array.from({ length: count }, (_, i) => {
        const dust = i % 6 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: dust ? 0.8 + Math.random() * 1.4 : 0.3 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.4,
          color: dust ? "#D9B77E" : (PALETTE[i % PALETTE.length] ?? "#FFF6E9"),
          vy: dust ? 4 + Math.random() * 8 : 0,
        };
      });
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const y = s.vy ? (((s.y - t * s.vy) % h) + h) % h : s.y;
        const x = s.vy ? s.x + Math.sin(t * 0.3 + s.phase) * 12 : s.x;
        ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.speed * 0.6 + s.phase));
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    build();
    raf = requestAnimationFrame(draw);
    const onResize = () => {
      build();
      if (reduce) draw(0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

const PETALS = ["✿", "❀", "✾", "❁"] as const;

/** Slow falling flowers. Positions come from the index, so server and browser agree. */
export function FloatingPetals({ count = 12 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37 + 11) % 100;
        const duration = 16 + ((i * 7) % 14);
        const delay = -((i * 5.3) % duration);
        const size = 12 + ((i * 5) % 14);
        return (
          <span
            key={i}
            className={`petal absolute top-0 ${i % 3 === 0 ? "text-lavender" : i % 3 === 1 ? "text-blush" : "text-gold"}`}
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              animation: `petal-fall ${duration}s linear ${delay}s infinite`,
              ["--petal-drift" as string]: `${((i % 5) - 2) * 28}px`,
              ["--petal-opacity" as string]: `${0.35 + (i % 4) * 0.1}`,
            }}
          >
            {PETALS[i % PETALS.length]}
          </span>
        );
      })}
    </div>
  );
}

export function Moon({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        background:
          "radial-gradient(circle at 35% 35%, var(--ivory), oklch(0.9 0.035 85) 45%, oklch(0.78 0.05 300) 100%)",
        animation: "moon-glow 7s ease-in-out infinite",
      }}
    >
      <span className="absolute left-[58%] top-[22%] h-[14%] w-[14%] rounded-full bg-lavender/25" />
      <span className="absolute left-[30%] top-[55%] h-[20%] w-[20%] rounded-full bg-lavender/20" />
      <span className="absolute left-[62%] top-[62%] h-[9%] w-[9%] rounded-full bg-lavender/25" />
    </div>
  );
}
