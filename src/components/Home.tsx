import { useMemo } from "react";
import { motion } from "framer-motion";
import { randomHomeLine } from "../content/microcopy";
import ShareButton from "./ShareButton";

type HomeProps = {
  onStart: () => void;
};

export default function Home({ onStart }: HomeProps) {
  const tagline = useMemo(() => randomHomeLine(), []);

  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-8 text-center">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative mb-4 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-body text-xs font-semibold tracking-wide text-gold"
      >
        🎭 Pass-the-phone party game
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative font-display text-7xl font-extrabold leading-[0.9] text-ink"
      >
        Imposter
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="relative mt-3 font-body text-sm font-semibold italic text-coral"
      >
        {tagline}
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="relative mt-10 w-full max-w-xs rounded-card bg-gold px-8 py-6 font-display text-3xl font-extrabold text-ink shadow-gold"
      >
        Let's Play
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="relative mt-5 font-body text-xs text-muted"
      >
        3–10 players · one phone · zero downloads
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="relative mt-6"
      >
        <ShareButton />
      </motion.div>
    </div>
  );
}
