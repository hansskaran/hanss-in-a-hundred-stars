import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { PageShell } from "@/components/universe/PageShell";
import { wishes } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/wishes")({
  head: () => pageHead("Things I Wish for You — For Hanss", "A small constellation of wishes for happiness, dreams, NEET, peaceful days and new beginnings."),
  component: WishesPage,
});

const total = wishes.reduce((n, g) => n + g.items.length, 0);

function WishesPage() {
  const [active, setActive] = useState<string | null>(null);
  const groups = active ? wishes.filter((g) => g.category === active) : wishes;
  const chip = (on: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-xs tracking-wide transition-colors ${on ? "border-gold bg-gold text-midnight" : "border-gold/30 bg-violet/50 text-ivory hover:bg-accent"}`;

  return (
    <PageShell path="/wishes" intro={`${total} little wishes, each one its own star.`}>
      <div role="group" aria-label="Wish categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none]">
        <button type="button" aria-pressed={active === null} onClick={() => setActive(null)} className={chip(active === null)}>
          All wishes
        </button>
        {wishes.map((g) => (
          <button key={g.category} type="button" aria-pressed={active === g.category} onClick={() => setActive(g.category)} className={chip(active === g.category)}>
            {g.symbol} {g.category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={active ?? "all"} className="mt-6 space-y-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          {groups.map((group) => (
            <section key={group.category}>
              <h2 className="flex items-center gap-3 font-serif text-xl text-gold">
                <span aria-hidden="true" style={{ animation: "twinkle 3s ease-in-out infinite" }}>{group.symbol}</span>
                {group.category}
                <span className="hairline flex-1" />
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.items.map((wish, i) => (
                  <motion.li
                    key={wish}
                    className="glass relative overflow-hidden rounded-2xl p-5"
                    initial={{ opacity: 0, y: 22, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.7, delay: i * 0.12 }}
                  >
                    <span aria-hidden="true" className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gold/15 blur-2xl" />
                    <span aria-hidden="true" className="absolute right-4 top-3 text-xs text-gold" style={{ animation: `twinkle ${2.4 + i * 0.6}s ease-in-out infinite` }}>
                      ✦
                    </span>
                    <p className="pr-5 font-display text-[1.25rem] leading-snug text-ivory">{wish}</p>
                  </motion.li>
                ))}
              </ul>
            </section>
          ))}
        </motion.div>
      </AnimatePresence>
    </PageShell>
  );
}
