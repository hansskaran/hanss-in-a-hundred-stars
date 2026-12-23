import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { journey, type JourneyPath } from "@/content/site";

export const rise = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
};

/** Shared frame for the inner pages: chapter mark, title, intro, content, and the way onward. */
export function PageShell({ path, intro, children }: { path: JourneyPath; intro?: string; children: ReactNode }) {
  const index = journey.findIndex((p) => p.path === path);
  const page = journey[index] ?? journey[0];
  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-10">
      <motion.header
        className="pb-8 pt-6 text-center"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25 }}
      >
        <p className="text-[11px] uppercase tracking-[0.32em] text-gold">Page {page.number}</p>
        <h1 className="mx-auto mt-3 max-w-[18ch] font-serif text-[2rem] leading-[1.12] text-ivory sm:text-5xl">{page.title}</h1>
        <div className="hairline mx-auto mt-5 w-32" />
        {intro && <p className="mx-auto mt-5 max-w-md font-display text-lg italic leading-relaxed text-muted-foreground">{intro}</p>}
      </motion.header>
      {children}
      <ContinueLink path={path} />
    </div>
  );
}

/** The way onward to the next page of the journey. */
export function ContinueLink({ path }: { path: JourneyPath }) {
  const next = journey[journey.findIndex((p) => p.path === path) + 1];
  if (!next) return null;
  return (
    <motion.div className="mt-16 px-5 text-center" {...rise}>
      <Link
        to={next.path}
        className="group inline-flex max-w-full items-center gap-3 rounded-full border border-gold/40 bg-violet/50 py-3 pl-6 pr-4 text-sm text-ivory transition-colors hover:bg-accent"
      >
        <span className="min-w-0 truncate">
          <span className="text-muted-foreground">Continue to </span>
          <span className="font-display text-base italic text-gold">{next.title}</span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" />
      </Link>
    </motion.div>
  );
}
