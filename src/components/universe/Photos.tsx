import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/content/photos";

type FrameProps = {
  photo: Photo;
  onOpen: (photo: Photo) => void;
  variant?: "polaroid" | "vintage" | "plain";
  /** Shape of the picture window, e.g. "4 / 5". Keepsakes use their own shape. */
  aspect?: string;
  className?: string;
  rotate?: number;
  priority?: boolean;
};

/** A tappable photograph in one of three frames. Tapping opens the lightbox. */
export function PhotoFrame({ photo, onOpen, variant = "polaroid", aspect = "4 / 5", className = "", rotate = 0, priority = false }: FrameProps) {
  const contain = photo.fit === "contain";
  const image = (
    <div className="relative w-full overflow-hidden bg-midnight" style={{ aspectRatio: contain ? String(photo.ratio) : aspect }}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full ${contain ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.04]`}
        style={{ objectPosition: photo.position }}
      />
    </div>
  );

  const frame =
    variant === "polaroid" ? (
      <span className="block rounded-[3px] bg-paper p-2.5 pb-3 shadow-[var(--shadow-soft)]">
        {image}
        <span className="mt-2.5 block px-1 text-center font-script text-[1.35rem] leading-tight text-ink">{photo.caption}</span>
      </span>
    ) : variant === "vintage" ? (
      <span className="block rounded-xl border border-gold/40 bg-violet/60 p-1.5 shadow-[var(--shadow-soft)]">
        <span className="relative block overflow-hidden rounded-lg">
          {image}
          <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-midnight via-midnight/70 to-transparent px-3 pb-3 pt-10 text-left font-display text-base italic leading-snug text-ivory">
            {photo.caption}
          </span>
        </span>
      </span>
    ) : (
      <span className="block">
        <span className="block overflow-hidden rounded-2xl border border-gold/25 shadow-[var(--shadow-soft)]">{image}</span>
        <span className="mt-2 block text-center font-display text-base italic text-muted-foreground">{photo.caption}</span>
      </span>
    );

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Open photo: ${photo.caption}`}
      className={`group block w-full text-left ${className}`}
      style={{ rotate }}
      whileHover={{ rotate: 0, y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 240, damping: 22 }}
    >
      {frame}
    </motion.button>
  );
}

/** Lightbox state for a list of photos: `open(photo)` plus the element to render. */
export function useLightbox(list: Photo[]) {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback(
    (photo: Photo) => {
      const i = list.findIndex((p) => p.id === photo.id);
      setIndex(i >= 0 ? i : 0);
    },
    [list],
  );
  const element = <Lightbox photos={list} index={index} onIndex={setIndex} />;
  return { open, element };
}

function Lightbox({ photos, index, onIndex }: { photos: Photo[]; index: number | null; onIndex: (i: number | null) => void }) {
  const count = photos.length;
  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, onIndex, step]);

  const photo = index === null ? undefined : photos[index];

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-midnight/92 px-3 py-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onIndex(null)}
        >
          <button
            type="button"
            autoFocus
            aria-label="Close photo"
            onClick={() => onIndex(null)}
            className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-violet/70 text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
          <AnimatePresence mode="wait">
            <motion.figure
              key={photo.id}
              className="m-0 flex max-h-full w-full max-w-xl flex-col items-center"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1);
                else if (info.offset.x > 70) step(-1);
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                className="max-h-[70svh] w-auto max-w-full rounded-lg border border-gold/30 object-contain shadow-[var(--shadow-soft)]"
              />
              <figcaption className="mt-4 px-4 text-center font-display text-xl italic text-ivory">{photo.caption}</figcaption>
              <p className="mt-1 text-xs tracking-[0.2em] text-muted-foreground">
                {index + 1} / {count}
              </p>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-4 flex items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-violet/70 text-ivory"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-violet/70 text-ivory"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
