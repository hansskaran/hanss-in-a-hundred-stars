import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { AsciiArtFrame } from "@/components/universe/AsciiArtFrame";
import { FloatingPetals, Moon } from "@/components/universe/Atmosphere";
import { Fireworks } from "@/components/universe/Celebration";
import { asciiArt } from "@/content/media";
import { finale } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/finale")({
  head: () => pageHead("The Final Little Surprise — For Hanss", "Here's to 19, Hanss. Happy birthday."),
  component: FinalePage,
});

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 1.4, delay, ease: "easeOut" as const },
});

function FinalePage() {
  const [ready, setReady] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-3xl px-4 text-center">
      <Fireworks />
      <FloatingPetals count={14} />
      <Moon className="left-1/2 top-0 -ml-8 h-16 w-16" />

      <motion.p className="pt-24 text-[11px] uppercase tracking-[0.36em] text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.2 }}>
        Page 10 · The final little surprise
      </motion.p>
      <motion.p className="mt-3 font-script text-5xl text-blush" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1.4 }}>
        one last thing…
      </motion.p>

      <motion.div
        className="relative mt-8 rounded-3xl border border-gold/30 bg-midnight/70 p-2 shadow-[var(--shadow-glow)] sm:p-4"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.96 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <AsciiArtFrame src={asciiArt.finale.src} label={asciiArt.finale.label} maxViewportHeight={0.6} onReady={() => setReady(true)} />
      </motion.div>

      <motion.h1 className="text-gilded mt-14 font-serif text-[2.6rem] leading-tight sm:text-6xl" {...reveal(0.2)}>
        {finale.toast}
      </motion.h1>
      <motion.p className="mx-auto mt-6 max-w-md font-display text-2xl italic leading-relaxed text-ivory" {...reveal(0.9)}>
        {finale.wish}
      </motion.p>
      <motion.div className="hairline mx-auto mt-10 w-40" {...reveal(1.5)} />
      <motion.p className="mt-10 font-serif text-[1.65rem] leading-snug tracking-[0.08em] text-blush sm:text-4xl" {...reveal(1.9)}>
        {finale.shout}
      </motion.p>
      <motion.p className="mt-10 font-script text-3xl leading-snug text-gold" {...reveal(2.6)}>
        {finale.credit}
      </motion.p>
      <motion.div className="mt-10" {...reveal(3)}>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-violet/60 px-6 py-3 text-sm text-ivory transition-colors hover:bg-accent"
        >
          <RotateCcw className="h-4 w-4 text-gold" />
          {finale.again}
        </Link>
      </motion.div>
    </div>
  );
}
