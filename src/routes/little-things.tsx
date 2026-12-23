import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { AsciiArtFrame } from "@/components/universe/AsciiArtFrame";
import { PageShell, rise } from "@/components/universe/PageShell";
import { PhotoFrame, useLightbox } from "@/components/universe/Photos";
import { asciiArt } from "@/content/media";
import { photos } from "@/content/photos";
import { littleThings } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/little-things")({
  head: () => pageHead("The Little Things I Still Remember — For Hanss", "A Class 8 birthday letter, some chocolates, and two lockets kept with care."),
  component: LittleThingsPage,
});

const keepsakes = [photos.class8Letter, photos.lockets];

function LittleThingsPage() {
  const [eaten, setEaten] = useState(false);
  const lightbox = useLightbox(keepsakes);
  const memory = littleThings.letterMemory;

  return (
    <PageShell path="/little-things" intro={littleThings.intro}>
      {/* The letter and the chocolates */}
      <motion.section className="glass rounded-3xl p-5 sm:p-8" {...rise}>
        <p className="text-[10px] uppercase tracking-[0.28em] text-gold">{memory.when}</p>
        <h2 className="mt-1 font-serif text-3xl leading-tight text-ivory">{memory.title}</h2>
        <p className="mt-4 font-display text-[1.2rem] leading-relaxed text-ivory/90">{memory.lines[0]}</p>

        <div className="mt-7 grid grid-cols-2 items-end gap-4">
          {/* Chocolates */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => setEaten(true)}
              disabled={eaten}
              aria-label={eaten ? "The chocolates are gone" : "Tap the chocolates"}
              className="relative mx-auto block h-32 w-full max-w-[9.5rem]"
            >
              <AnimatePresence>
                {!eaten && (
                  <motion.span
                    className="absolute inset-0 grid grid-cols-3 gap-1 rounded-xl bg-cocoa p-2 shadow-[var(--shadow-soft)]"
                    exit={{ scale: 0.2, rotate: 25, opacity: 0, y: -30 }}
                    transition={{ duration: 0.7 }}
                    animate={{ rotate: [-3, 3, -3] }}
                  >
                    {Array.from({ length: 9 }, (_, i) => (
                      <span key={i} className="rounded-[5px] border border-ivory/10 bg-linear-to-br from-gold/25 to-midnight/40" />
                    ))}
                  </motion.span>
                )}
              </AnimatePresence>
              {eaten && (
                <motion.span
                  className="absolute inset-0 flex items-center justify-center rounded-xl border border-dashed border-gold/30 px-2 font-display text-base italic leading-snug text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {memory.chocolateGone}
                </motion.span>
              )}
            </button>
            <p className="mt-3 text-xs text-muted-foreground">{eaten ? "Chocolates: 0" : memory.chocolateHint}</p>
          </div>
          {/* The letter that arrived */}
          <div className="text-center">
            <motion.div animate={eaten ? { y: [0, -8, 0], scale: [1, 1.05, 1] } : {}} transition={{ duration: 1.2, delay: 0.6 }}>
              <PhotoFrame photo={photos.class8Letter} onOpen={lightbox.open} variant="plain" rotate={3} />
            </motion.div>
          </div>
        </div>

        <p className="mt-6 font-display text-[1.2rem] leading-relaxed text-ivory/90">{memory.lines[1]}</p>
        <p className="mt-3 font-display text-[1.2rem] leading-relaxed text-ivory/90">{memory.lines[2]}</p>
      </motion.section>

      {/* The lockets */}
      <motion.section className="mt-10" {...rise}>
        <h2 className="text-center font-script text-5xl font-normal text-gold">{littleThings.lockets.title}</h2>
        <div className="mx-auto mt-6 max-w-xs">
          <PhotoFrame photo={photos.lockets} onOpen={lightbox.open} rotate={-2} aspect="4 / 5" />
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {littleThings.lockets.items.map((item) => (
            <div key={item.name} className="glass rounded-2xl p-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-blush">{item.when}</p>
              <h3 className="mt-1 font-serif text-xl text-ivory">{item.name}</h3>
              <p className="mt-2 font-display text-lg leading-relaxed text-ivory/85">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-md border-l-2 border-gold/50 pl-4 font-display text-xl italic leading-relaxed text-ivory">
          {littleThings.lockets.kept}
        </p>
      </motion.section>

      <motion.section className="mt-14" {...rise}>
        <div className="glass rounded-3xl p-3 sm:p-5">
          <AsciiArtFrame src={asciiArt.second.src} label={asciiArt.second.label} />
        </div>
        <p className="mt-4 text-center font-display text-lg italic text-muted-foreground">{littleThings.asciiCaption}</p>
      </motion.section>

      <motion.p className="mx-auto mt-12 max-w-md text-center font-display text-xl leading-relaxed text-lavender" {...rise}>
        {littleThings.closing}
      </motion.p>
      {lightbox.element}
    </PageShell>
  );
}
