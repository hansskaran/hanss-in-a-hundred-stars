import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { PageShell } from "@/components/universe/PageShell";
import { letter } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/letter")({
  head: () => pageHead("A Letter for Hanss", "A birthday letter, sealed with warm wishes."),
  component: LetterPage,
});

function LetterPage() {
  const [stage, setStage] = useState<"sealed" | "opening" | "open">("sealed");
  const open = () => {
    if (stage !== "sealed") return;
    setStage("opening");
    window.setTimeout(() => setStage("open"), 1500);
  };

  return (
    <PageShell path="/letter">
      <AnimatePresence mode="wait">
        {stage !== "open" ? (
          <motion.div key="envelope" className="flex flex-col items-center py-6" exit={{ opacity: 0, y: 40, scale: 0.9 }} transition={{ duration: 0.6 }}>
            <button
              type="button"
              onClick={open}
              aria-label="Open the letter"
              className="relative block h-52 w-full max-w-[19rem]"
              style={{ perspective: "900px" }}
            >
              {/* back */}
              <span className="absolute inset-0 rounded-lg bg-linear-to-b from-lavender to-blush shadow-[var(--shadow-soft)]" />
              {/* the letter peeking out */}
              <motion.span
                className="paper absolute inset-x-4 bottom-3 top-4 rounded-sm px-4 pt-4 text-left"
                animate={stage === "opening" ? { y: -70 } : { y: 0 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="font-script text-2xl text-ink">{letter.greeting}</span>
              </motion.span>
              {/* front pocket */}
              <span className="absolute inset-0 drop-shadow-[0_-3px_6px_oklch(0.27_0.06_310/0.25)]">
                <span
                  className="absolute inset-0 rounded-lg bg-linear-to-t from-blush via-blush to-paper"
                  style={{ clipPath: "polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)" }}
                />
              </span>
              {/* flap */}
              <motion.span
                className="absolute inset-x-0 top-0 h-[56%] origin-top drop-shadow-[0_5px_7px_oklch(0.27_0.06_310/0.4)]"
                style={{ backfaceVisibility: "hidden" }}
                animate={stage === "opening" ? { rotateX: 178 } : { rotateX: 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
                <span className="absolute inset-0 rounded-t-lg bg-linear-to-b from-paper to-blush" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
              </motion.span>
              {/* wax seal */}
              <motion.span
                className="absolute left-1/2 top-[52%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ivory/40 bg-linear-to-br from-gold to-cocoa font-script text-3xl text-ivory shadow-[var(--shadow-glow)]"
                animate={stage === "opening" ? { scale: 0, opacity: 0 } : { scale: [1, 1.08, 1] }}
                transition={stage === "opening" ? { duration: 0.3 } : { duration: 2.4, repeat: Infinity }}
              >
                H
              </motion.span>
            </button>
            <p className="mt-8 font-display text-lg italic text-muted-foreground">{letter.sealHint}</p>
          </motion.div>
        ) : (
          <motion.article
            key="letter"
            className="paper relative mx-auto max-w-xl overflow-hidden rounded-md px-6 py-9 sm:px-10 sm:py-12"
            initial={{ opacity: 0, y: 60, scaleY: 0.6 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          >
            <span aria-hidden="true" className="absolute right-4 top-3 text-3xl text-blush">❀</span>
            <span aria-hidden="true" className="absolute right-11 top-7 text-lg text-gold">✿</span>
            <span aria-hidden="true" className="absolute bottom-4 left-4 text-2xl text-lavender">❁</span>
            <h2 className="font-script text-5xl font-normal text-ink">{letter.greeting}</h2>
            <div className="mt-5 space-y-4">
              {letter.paragraphs.map((p, i) => (
                <motion.p
                  key={p}
                  className="font-display text-[1.24rem] italic leading-[32px] text-ink"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.25, duration: 0.8 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>
            <div className="mt-9 flex items-end justify-between gap-4">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-gold to-cocoa font-script text-3xl text-ivory opacity-90"
              >
                H
              </span>
              <p className="text-right">
                <span className="block font-script text-4xl leading-tight text-ink">{letter.signOff}</span>
                <span className="mt-1 block font-display text-lg italic text-ink/70">— {letter.signature}</span>
              </p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
