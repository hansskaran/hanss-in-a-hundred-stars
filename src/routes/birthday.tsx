import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AsciiArtFrame } from "@/components/universe/AsciiArtFrame";
import { Cake } from "@/components/universe/Cake";
import { ConfettiBurst } from "@/components/universe/Celebration";
import { ContinueLink, rise } from "@/components/universe/PageShell";
import { asciiArt } from "@/content/media";
import { birthday } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/birthday")({
  head: () => pageHead("Happy 19th Birthday, Hanshika", "Today, the universe celebrates you. Make a wish."),
  component: BirthdayPage,
});

function BirthdayPage() {
  const [wishes, setWishes] = useState(0);
  const wished = wishes > 0;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <ConfettiBurst fire={wishes} />
      <section className="px-5 text-center">
        <motion.p className="text-[11px] uppercase tracking-[0.36em] text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
          {birthday.kicker}
        </motion.p>
        <motion.h1
          className="text-gilded mx-auto mt-4 max-w-[11ch] font-serif text-[2.6rem] leading-[1.05] tracking-wide sm:text-6xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
        >
          {birthday.heading}
        </motion.h1>
        <motion.p
          className="mt-2 font-script text-7xl leading-tight text-blush sm:text-8xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 1.2 }}
        >
          {birthday.name}
        </motion.p>
        <motion.p className="mt-3 font-display text-xl italic text-lavender" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 1 }}>
          {birthday.line}
        </motion.p>

        <motion.div className="mt-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 1.1 }}>
          <Cake lit={!wished} />
          <button
            type="button"
            onClick={() => setWishes((n) => n + 1)}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-linear-to-r from-gold/90 via-ivory to-blush px-7 py-3.5 text-sm font-semibold tracking-wide text-midnight shadow-[var(--shadow-glow)] transition-transform active:scale-95"
          >
            <Sparkles className="h-4 w-4" />
            {wished ? "Wish again" : birthday.wishButton}
          </button>
          <p className="mt-3 text-xs text-muted-foreground">{wished ? "The candles are out — your wish is on its way." : "Close your eyes, think of one thing, then tap."}</p>
        </motion.div>

        <AnimatePresence>
          {wished && (
            <motion.div
              key={wishes}
              className="glass mx-auto mt-8 max-w-md rounded-3xl px-6 py-7"
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-script text-4xl text-gold">{birthday.wishTitle}</p>
              <p className="mt-3 font-display text-xl leading-relaxed text-ivory">{birthday.wish}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <motion.section className="mt-16 px-3" {...rise}>
        <div className="glass rounded-3xl p-3 sm:p-5">
          <AsciiArtFrame src={asciiArt.first.src} label={asciiArt.first.label} />
        </div>
        <p className="mt-4 px-4 text-center font-display text-lg italic text-muted-foreground">{birthday.asciiCaption}</p>
      </motion.section>

      <ContinueLink path="/birthday" />
    </div>
  );
}
