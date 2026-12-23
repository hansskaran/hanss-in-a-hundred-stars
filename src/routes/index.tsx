import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FloatingPetals, Moon } from "@/components/universe/Atmosphere";
import { useMusic } from "@/components/universe/Music";
import { opening } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("For Hanss — A Universe Made Just for You", "A little midnight universe, opening for Hanshika's 19th birthday."),
  component: Index,
});

const line = (delay: number) => ({
  initial: { opacity: 0, y: 14, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1.4, delay, ease: "easeOut" as const },
});

function Index() {
  const navigate = useNavigate();
  const music = useMusic();
  const [leaving, setLeaving] = useState(false);

  const open = () => {
    if (leaving) return;
    music.play();
    setLeaving(true);
    window.setTimeout(() => void navigate({ to: "/birthday" }), 1100);
  };

  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-12rem)] w-full max-w-2xl flex-col items-center justify-center px-6 text-center">
      <FloatingPetals count={10} />
      <Moon className="right-[8%] top-0 h-20 w-20 sm:h-28 sm:w-28" />

      <motion.p className="max-w-xs font-display text-2xl italic leading-snug text-lavender sm:max-w-md sm:text-3xl" {...line(0.4)}>
        {opening.first}
      </motion.p>
      <motion.p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ivory sm:max-w-md sm:text-3xl" {...line(2)}>
        {opening.second}
      </motion.p>

      <motion.h1
        className="text-gilded mt-10 font-serif text-[clamp(3rem,17vw,4.2rem)] leading-none tracking-[0.12em] sm:text-8xl"
        initial={{ opacity: 0, scale: 0.9, letterSpacing: "0.5em" }}
        animate={{ opacity: 1, scale: 1, letterSpacing: "0.12em" }}
        transition={{ duration: 2, delay: 3.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {opening.name}
      </motion.h1>
      <motion.div className="hairline mt-6 w-40" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 4.2 }} />
      <motion.p className="mt-4 text-xs uppercase tracking-[0.42em] text-gold" {...line(4.4)}>
        {opening.date}
      </motion.p>

      <motion.button
        type="button"
        onClick={open}
        className="mt-12 rounded-full border border-gold/60 bg-linear-to-r from-gold/90 via-ivory to-blush px-7 py-4 text-sm font-semibold tracking-wide text-midnight shadow-[var(--shadow-glow)]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 5 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        {opening.button}
      </motion.button>
      <motion.p className="mt-4 text-[11px] text-muted-foreground" {...line(5.6)}>
        A soft melody begins when you open it.
      </motion.p>

      {leaving && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-1/2 top-1/2 z-[45] h-24 w-24 rounded-full"
          style={{ background: "radial-gradient(circle, var(--ivory), var(--gold) 35%, var(--midnight) 72%)", x: "-50%", y: "-50%" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 34, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.6, 0, 0.3, 1] }}
        />
      )}
    </section>
  );
}
