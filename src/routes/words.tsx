import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { AsciiArtFrame } from "@/components/universe/AsciiArtFrame";
import { PageShell, rise } from "@/components/universe/PageShell";
import { asciiArt } from "@/content/media";
import { words } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/words")({
  head: () => pageHead("Words That Remind Me of You — For Hanss", "Collected lines, each one kept for a reason."),
  component: WordsPage,
});

function WordsPage() {
  const [destiny, hug, unlove, curse, ocean] = words.quotes;
  return (
    <PageShell path="/words" intro={words.intro}>
      <div className="space-y-16">
        {/* I — a pull quote with an oversized mark */}
        <motion.blockquote className="relative m-0 pl-2 pt-10" {...rise}>
          <span aria-hidden="true" className="absolute -left-1 -top-6 font-serif text-[8rem] leading-none text-gold/30">“</span>
          <p className="relative font-serif text-[1.75rem] italic leading-[1.25] text-ivory sm:text-4xl">{destiny}</p>
          <footer className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold">i · destiny</footer>
        </motion.blockquote>

        {/* II — a soft glass card, right-aligned */}
        <motion.blockquote className="glass m-0 ml-auto max-w-[22rem] rounded-[2rem] rounded-tr-md p-7 text-right" {...rise}>
          <p className="font-display text-2xl leading-snug text-blush">{hug}</p>
          <footer className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">ii · when we meet again</footer>
        </motion.blockquote>

        {/* III — centred, monumental */}
        <motion.blockquote className="m-0 text-center" {...rise}>
          <div className="hairline mx-auto w-24" />
          <p className="text-gilded mx-auto my-7 max-w-[14ch] font-serif text-[2.3rem] leading-[1.1] sm:text-6xl">{unlove}</p>
          <div className="hairline mx-auto w-24" />
          <footer className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold">iii</footer>
        </motion.blockquote>

        <motion.section {...rise}>
          <div className="glass rounded-3xl p-3 sm:p-5">
            <AsciiArtFrame src={asciiArt.third.src} label={asciiArt.third.label} />
          </div>
          <p className="mt-4 text-center font-display text-lg italic text-muted-foreground">{words.asciiCaption}</p>
        </motion.section>

        {/* IV — the two years as numerals */}
        <motion.blockquote className="relative m-0 overflow-hidden rounded-3xl border border-lavender/25 bg-midnight/60 p-7" {...rise}>
          <span aria-hidden="true" className="absolute -right-3 -top-5 font-serif text-[6.5rem] leading-none text-lavender/15">2027</span>
          <span aria-hidden="true" className="absolute -bottom-7 -left-2 font-serif text-[6.5rem] leading-none text-ivory/5">2024</span>
          <p className="relative py-8 font-display text-[1.7rem] leading-snug text-lavender">{curse}</p>
          <footer className="relative text-[10px] uppercase tracking-[0.3em] text-muted-foreground">iv · a hope for the new year</footer>
        </motion.blockquote>

        {/* V — handwriting over water */}
        <motion.blockquote className="relative m-0 overflow-hidden rounded-3xl border border-gold/25 px-6 pb-16 pt-9 text-center" {...rise}>
          <p className="relative font-script text-[2.3rem] leading-[1.25] text-ivory sm:text-5xl">{ocean}</p>
          <footer className="relative mt-5 text-[10px] uppercase tracking-[0.3em] text-gold">v · the ocean</footer>
          <svg aria-hidden="true" viewBox="0 0 400 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-14 w-full text-lavender/30">
            <path d="M0 30 Q 50 5 100 30 T 200 30 T 300 30 T 400 30 V 60 H 0 Z" fill="currentColor" />
            <path d="M0 42 Q 50 22 100 42 T 200 42 T 300 42 T 400 42 V 60 H 0 Z" fill="currentColor" />
          </svg>
        </motion.blockquote>
      </div>
    </PageShell>
  );
}
