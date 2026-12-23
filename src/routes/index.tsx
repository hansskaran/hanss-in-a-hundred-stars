import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FloatingPetals, Moon } from "@/components/universe/Atmosphere";
import { useMusic } from "@/components/universe/Music";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Happy Birthday, Hanss — Your Surprise Awaits", "A warm birthday wish and a little surprise made just for you."),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const music = useMusic();
  const [leaving, setLeaving] = useState(false);

  const open = () => {
    if (leaving) return;
    // This click is the user's explicit permission for mobile browsers to play audio.
    music.play();
    setLeaving(true);
    window.setTimeout(() => void navigate({ to: "/birthday" }), 1100);
  };

  return (
    <section className="relative mx-auto flex min-h-[calc(100svh-8rem)] w-full max-w-2xl flex-col items-center justify-center px-6 py-10 text-center">
      <FloatingPetals count={14} />
      <Moon className="bottom-[8%] left-[5%] h-16 w-16 opacity-80 sm:bottom-[10%] sm:left-[9%] sm:h-24 sm:w-24" />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          ["8%", "14%", "0s"], ["18%", "72%", "1.1s"], ["31%", "9%", "2.2s"],
          ["76%", "17%", "0.7s"], ["89%", "38%", "1.8s"], ["82%", "78%", "2.7s"],
          ["12%", "48%", "1.5s"], ["67%", "88%", "0.4s"], ["94%", "11%", "2.4s"],
          ["43%", "82%", "1.3s"], ["57%", "12%", "0.9s"], ["5%", "88%", "2s"],
        ].map(([left, top, delay], index) => (
          <motion.span
            key={index}
            className="absolute block rounded-full bg-ivory shadow-[0_0_10px_2px_rgba(238,224,255,0.55)]"
            style={{ left, top, width: index % 3 === 0 ? 3 : 2, height: index % 3 === 0 ? 3 : 2 }}
            animate={{ opacity: [0.2, 1, 0.35, 0.9, 0.2], scale: [0.7, 1.5, 0.8, 1.25, 0.7] }}
            transition={{ duration: 3.2 + (index % 4) * 0.55, delay: Number.parseFloat(delay), repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.p
        className="font-display text-xl italic tracking-wide text-lavender sm:text-2xl"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.2 }}
      >
        A little moment, made with love and warm wishes…
      </motion.p>

      <motion.h1
        className="text-gilded mt-8 font-serif text-[clamp(3.1rem,16vw,5.2rem)] leading-[1.05]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        Happy Birthday!
      </motion.h1>

      <motion.p
        className="mt-5 max-w-md font-display text-2xl leading-snug text-ivory sm:text-3xl"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.5 }}
      >
        Here is your surprise, Hanss.
      </motion.p>

      <motion.div
        className="hairline mt-8 w-40"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 2 }}
      />

      <motion.p
        className="mt-7 max-w-sm text-sm leading-relaxed text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        Would you like a soft melody to play while your surprise unfolds?
      </motion.p>

      <motion.button
        type="button"
        onClick={open}
        className="mt-8 rounded-full border border-gold/60 bg-linear-to-r from-gold/90 via-ivory to-blush px-8 py-4 text-sm font-semibold tracking-wide text-midnight shadow-[var(--shadow-glow)]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
      >
        <span aria-hidden="true">♪ </span>Play music &amp; open your surprise
      </motion.button>

      <motion.p
        className="mt-4 text-[11px] text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.9 }}
      >
        Tap once to begin the music and step inside.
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
