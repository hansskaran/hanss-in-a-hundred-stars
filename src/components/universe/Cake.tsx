/** A small tiered cake in the site's own colours. `lit` turns the candle flames on and off. */
export function Cake({ lit }: { lit: boolean }) {
  const candles = [70, 100, 130];
  return (
    <svg
      viewBox="0 0 200 190"
      role="img"
      aria-label={lit ? "Birthday cake with lit candles" : "Birthday cake, candles blown out"}
      className="mx-auto h-52 w-52 drop-shadow-[0_18px_30px_oklch(0.08_0.04_280/0.8)]"
      style={{ animation: "floaty 6s ease-in-out infinite" }}
    >
      <defs>
        <linearGradient id="tier" x1="0" x2="1">
          <stop offset="0" stopColor="var(--blush)" />
          <stop offset="1" stopColor="var(--lavender)" />
        </linearGradient>
        <linearGradient id="icing" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--ivory)" />
          <stop offset="1" stopColor="var(--paper)" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="var(--gold)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {lit && <circle cx="100" cy="42" r="62" fill="url(#glow)" />}
      {candles.map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y="52" width="6" height="30" rx="2" fill="var(--ivory)" />
          <rect x={x - 3} y="60" width="6" height="3" fill="var(--gold)" />
          <rect x={x - 3} y="70" width="6" height="3" fill="var(--gold)" />
          {lit ? (
            <path
              d={`M${x} 30 C ${x + 7} 40, ${x + 5} 50, ${x} 51 C ${x - 5} 50, ${x - 7} 40, ${x} 30 Z`}
              fill="var(--gold)"
              style={{ transformOrigin: `${x}px 51px`, animation: `flame ${0.9 + i * 0.2}s ease-in-out infinite` }}
            />
          ) : (
            <path d={`M${x} 50 q -4 -8 0 -14 q 4 -6 0 -12`} stroke="var(--lavender)" strokeOpacity="0.6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          )}
        </g>
      ))}
      <rect x="52" y="80" width="96" height="42" rx="8" fill="url(#tier)" />
      <path d="M52 92 q 8 12 16 0 t 16 0 t 16 0 t 16 0 t 16 0 t 16 0 V 84 q 0 -4 -4 -4 H 56 q -4 0 -4 4 Z" fill="url(#icing)" />
      <rect x="28" y="120" width="144" height="50" rx="10" fill="url(#tier)" />
      <path d="M28 134 q 9 13 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 V 126 q 0 -6 -6 -6 H 34 q -6 0 -6 6 Z" fill="url(#icing)" />
      <text x="100" y="160" textAnchor="middle" fontSize="20" fontFamily="var(--font-serif)" fill="var(--ink)">
        19
      </text>
      <rect x="16" y="168" width="168" height="8" rx="4" fill="var(--gold)" />
    </svg>
  );
}
