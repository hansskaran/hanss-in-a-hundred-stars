import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Plays the original ASCII artworks without touching their characters.
 *
 * Two kinds of source, exactly as in the uploaded files:
 *  - `lines`  (ascii_1/2/3): one picture whose HANSHIKA letters flow and whose
 *    other marks softly flicker, redrawn every 110 ms.
 *  - `frames` (hanshika_animation): a frame sequence played at its own fps.
 *
 * The artwork is measured (longest line × rows, real glyph width of the
 * monospace font) and scaled to fit the space it is given, at any screen size.
 */
type AsciiData = { lines?: string[]; frames?: string[]; fps?: number };

const NAME = "HANSHIKA";
const LINE_HEIGHT = 1.03;
const DRAW_INTERVAL = 110;
/** Text is never rendered smaller than this; below it the block is scaled down instead. */
const MIN_FONT_PX = 8;
const FONT_STACK = 'Consolas, Menlo, "DejaVu Sans Mono", monospace';

const cache = new Map<string, Promise<AsciiData>>();
function load(src: string) {
  let pending = cache.get(src);
  if (!pending) {
    pending = fetch(src).then((r) => {
      if (!r.ok) throw new Error(`ASCII source failed: ${r.status}`);
      return r.json() as Promise<AsciiData>;
    });
    cache.set(src, pending);
    pending.catch(() => cache.delete(src));
  }
  return pending;
}

type Fit = { font: number; scale: number; width: number; height: number };

type Props = {
  src: string;
  label: string;
  /** Largest share of the screen height the artwork may take (0–1). */
  maxViewportHeight?: number;
  className?: string;
  onReady?: () => void;
};

export function AsciiArtFrame({ src, label, maxViewportHeight = 0.72, className = "", onReady }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const preRef = useRef<HTMLPreElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const tickRef = useRef(0);
  const elapsedRef = useRef(0);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  const [data, setData] = useState<AsciiData | null>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [fit, setFit] = useState<Fit | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    setFailed(false);
    load(src)
      .then((d) => {
        if (!alive) return;
        setData(d);
        readyRef.current?.();
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [src]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  // Longest line and row count, measured from the untouched data.
  const dims = useMemo(() => {
    if (!data) return null;
    const pictures = data.frames ? data.frames.map((f) => f.split("\n")) : [data.lines ?? []];
    let cols = 0;
    let rows = 0;
    for (const lines of pictures) {
      rows = Math.max(rows, lines.length);
      for (const line of lines) cols = Math.max(cols, line.length);
    }
    return cols && rows ? { cols, rows } : null;
  }, [data]);

  // Fit: font size from the container width and the allowed height.
  useEffect(() => {
    const box = boxRef.current;
    const probe = probeRef.current;
    if (!box || !probe || !dims) return;
    const measure = () => {
      // offsetWidth ignores any transform on a parent, so the glyph width is always the true one.
      const charRatio = probe.offsetWidth / 100 / 100;
      if (!charRatio || !box.clientWidth) return;
      const byWidth = box.clientWidth / (dims.cols * charRatio);
      const byHeight = (window.innerHeight * maxViewportHeight) / (dims.rows * LINE_HEIGHT);
      const target = Math.min(byWidth, byHeight);
      const font = Math.max(target, MIN_FONT_PX);
      const next: Fit = {
        font,
        scale: target / font,
        width: Math.floor(dims.cols * charRatio * target),
        height: Math.ceil(dims.rows * LINE_HEIGHT * target),
      };
      setFit((prev) =>
        prev && Math.abs(prev.font * prev.scale - target) < 0.01 && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, [dims, maxViewportHeight]);

  // Only animate while the artwork is on screen.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver((entries) => setVisible(entries.some((e) => e.isIntersecting)));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // The original animation logic.
  useEffect(() => {
    const pre = preRef.current;
    if (!pre || !data) return;
    const run = playing && visible;

    if (data.frames) {
      const frames = data.frames;
      const fps = data.fps ?? 30;
      const show = () => {
        pre.textContent = frames[Math.floor((elapsedRef.current / 1000) * fps) % frames.length] ?? "";
      };
      show();
      if (!run) return;
      let last = performance.now();
      let raf = requestAnimationFrame(function draw(now) {
        elapsedRef.current += now - last;
        last = now;
        show();
        raf = requestAnimationFrame(draw);
      });
      return () => cancelAnimationFrame(raf);
    }

    const lines = data.lines ?? [];
    const cols = lines[0]?.length ?? 0;
    const draw = (flicker: boolean) => {
      const t = tickRef.current;
      pre.textContent = lines
        .map((line, y) =>
          Array.from(line, (c, x) => {
            if (NAME.includes(c)) return NAME[(((y * cols + x - t) % 8) + 8) % 8]; // name flows
            if (flicker && c !== " " && Math.random() < 0.02) return c === "." ? ":" : "."; // soft flicker
            return c;
          }).join(""),
        )
        .join("\n");
      tickRef.current = t + 1;
    };
    if (!run) {
      if (!pre.textContent) draw(false);
      return;
    }
    draw(true);
    const timer = window.setInterval(() => draw(true), DRAW_INTERVAL);
    return () => window.clearInterval(timer);
  }, [data, playing, visible]);

  const isFilm = Boolean(data?.frames);

  return (
    <figure className={`m-0 w-full ${className}`}>
      <div ref={boxRef} role="img" aria-label={label} className="relative flex w-full justify-center">
        <span
          ref={probeRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute left-0 top-0 whitespace-pre font-bold"
          style={{ fontFamily: FONT_STACK, fontSize: "100px", lineHeight: 1 }}
        >
          {"M".repeat(100)}
        </span>
        <div
          className="relative overflow-hidden"
          style={fit ? { width: fit.width, height: fit.height } : { width: "100%", aspectRatio: "1 / 1" }}
        >
          <pre
            ref={preRef}
            aria-hidden="true"
            className={`m-0 select-none whitespace-pre font-bold ${isFilm ? "text-ascii" : "ascii-silver"}`}
            style={{
              fontFamily: FONT_STACK,
              fontSize: fit ? `${fit.font}px` : `${MIN_FONT_PX}px`,
              lineHeight: LINE_HEIGHT,
              width: "max-content",
              transform: fit ? `scale(${fit.scale})` : undefined,
              transformOrigin: "0 0",
              visibility: fit ? "visible" : "hidden",
              letterSpacing: 0,
            }}
          />
          {!data && !failed && (
            <span className="absolute inset-0 flex items-center justify-center font-display text-sm italic text-muted-foreground">
              Drawing…
            </span>
          )}
          {failed && (
            <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-muted-foreground">
              This artwork could not load. Please refresh the page.
            </span>
          )}
        </div>
      </div>
      {data && (
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause animation" : "Play animation"}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gold/25 px-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-gold"
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      )}
    </figure>
  );
}
