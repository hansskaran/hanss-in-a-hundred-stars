import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { PageShell, rise } from "@/components/universe/PageShell";
import { dates } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/dates")({
  head: () => pageHead("Two Dates to Remember — For Hanss", "24 December and 25 January: two squares on the calendar that look a little different."),
  component: DatesPage,
});

const tones = {
  gold: { top: "bg-gold text-midnight", num: "text-gilded", ring: "border-gold/50", glow: "bg-gold/25" },
  blush: { top: "bg-blush text-midnight", num: "text-blush", ring: "border-blush/50", glow: "bg-blush/25" },
};

function DatesPage() {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <PageShell path="/dates" intro={dates.intro}>
      <div className="grid gap-6 sm:grid-cols-2">
        {dates.cards.map((card, i) => {
          const tone = tones[card.tone];
          const isOpen = open.includes(card.day);
          return (
            <motion.div key={card.day} {...rise} transition={{ ...rise.transition, delay: i * 0.2 }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => (o.includes(card.day) ? o.filter((d) => d !== card.day) : [...o, card.day]))}
                className={`glass relative block w-full overflow-hidden rounded-3xl text-center ${tone.ring}`}
              >
                <span aria-hidden="true" className={`absolute left-1/2 top-24 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl ${tone.glow}`} />
                <span className={`relative block py-3 text-xs font-semibold uppercase tracking-[0.4em] ${tone.top}`}>{card.month}</span>
                <span aria-hidden="true" className="absolute inset-x-0 top-9 flex justify-around px-12">
                  <span className="h-5 w-2 rounded-full bg-ivory/80" />
                  <span className="h-5 w-2 rounded-full bg-ivory/80" />
                </span>
                <motion.span
                  className={`relative block pt-8 font-serif text-[7.5rem] leading-none ${tone.num}`}
                  animate={isOpen ? { scale: [1, 1.08, 1] } : {}}
                  transition={{ duration: 0.8 }}
                >
                  {card.day}
                </motion.span>
                <span className="relative mt-2 block font-display text-lg italic text-muted-foreground">{card.weekday}</span>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.span
                      key="text"
                      className="relative block overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="hairline mx-auto mt-5 block w-24" />
                      <span className="block px-6 pb-7 pt-5 font-display text-[1.4rem] leading-snug text-ivory">{card.text}</span>
                    </motion.span>
                  ) : (
                    <motion.span key="hint" className="relative block pb-6 pt-5 text-[10px] uppercase tracking-[0.3em] text-gold" exit={{ opacity: 0 }}>
                      Tap to open
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* A quiet calendar strip joining the two dates */}
      <motion.div className="mt-12 flex items-center justify-center gap-3 font-serif text-ivory" {...rise} aria-hidden="true">
        <span className="rounded-xl border border-gold/50 px-3 py-2 text-sm">24 Dec</span>
        <span className="flex gap-1.5">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="h-1 w-1 rounded-full bg-gold" style={{ animation: `twinkle 2.4s ease-in-out ${i * 0.25}s infinite` }} />
          ))}
        </span>
        <span className="rounded-xl border border-blush/50 px-3 py-2 text-sm">25 Jan</span>
      </motion.div>
    </PageShell>
  );
}
