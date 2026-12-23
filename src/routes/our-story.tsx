import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PageShell, rise } from "@/components/universe/PageShell";
import { PhotoFrame, useLightbox } from "@/components/universe/Photos";
import { photos } from "@/content/photos";
import { story, type Chapter } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/our-story")({
  head: () => pageHead("Where Our Story Began — For Hanss", "From Class 4 to December 2026: a small timeline, in its own time."),
  component: OurStoryPage,
});

const tones: Record<Chapter["tone"], { dot: string; when: string; card: string }> = {
  gold: { dot: "bg-gold shadow-[var(--shadow-glow)]", when: "text-gold", card: "border-gold/35" },
  lavender: { dot: "bg-lavender", when: "text-lavender", card: "border-lavender/35" },
  blush: { dot: "bg-blush", when: "text-blush", card: "border-blush/40 bg-linear-to-br from-blush/10 to-gold/5" },
  quiet: { dot: "bg-muted-foreground/60", when: "text-muted-foreground", card: "border-ivory/10 bg-midnight/50" },
  ivory: { dot: "bg-ivory shadow-[var(--shadow-glow)]", when: "text-ivory", card: "border-ivory/40" },
};

const storyPhotos = [photos.class8Letter, photos.lockets, photos.nightSparkle];

function OurStoryPage() {
  const [open, setOpen] = useState<number[]>([0]);
  const lightbox = useLightbox(storyPhotos);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));

  return (
    <PageShell path="/our-story" intro={story.intro}>
      <ol className="relative ml-2 border-l border-gold/25 pl-6">
        {story.chapters.map((chapter, i) => {
          const tone = tones[chapter.tone];
          const isOpen = open.includes(i);
          const photo = chapter.photo ? photos[chapter.photo] : undefined;
          return (
            <motion.li key={chapter.title} className="relative pb-7 last:pb-0" {...rise}>
              <span aria-hidden="true" className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-midnight ${tone.dot}`} />
              <div className={`glass overflow-hidden rounded-3xl ${tone.card}`}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4 text-left"
                >
                  <span className="min-w-0">
                    <span className={`block text-[10px] uppercase tracking-[0.28em] ${tone.when}`}>
                      {chapter.number} · {chapter.when}
                    </span>
                    <span className="mt-1 block font-serif text-2xl leading-tight text-ivory">{chapter.title}</span>
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6">
                        <div className="hairline mb-4" />
                        {chapter.body.map((p) => (
                          <p key={p} className="mb-3 font-display text-[1.2rem] leading-relaxed text-ivory/90 last:mb-0">
                            {p}
                          </p>
                        ))}
                        {chapter.note && <p className="mt-4 text-sm italic text-muted-foreground">{chapter.note}</p>}
                        {photo && (
                          <div className="mx-auto mt-6 max-w-[15rem]">
                            <PhotoFrame photo={photo} onOpen={lightbox.open} rotate={i % 2 ? 2 : -2} />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          );
        })}
      </ol>
      <p className="mt-6 text-center text-xs text-muted-foreground">Tap a chapter to open it.</p>
      {lightbox.element}
    </PageShell>
  );
}
