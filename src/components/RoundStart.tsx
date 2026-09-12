import { useMemo } from "react";
import { motion } from "framer-motion";
import type { GameMode } from "../state/types";
import { randomRoundStartLine } from "../content/microcopy";
import { MODE_LABELS } from "../content/modeMeta";

type RoundStartProps = {
  roundNumber: number;
  categoryNames: string[];
  mode: GameMode;
  firstPlayerName: string;
  onBegin: () => void;
};

export default function RoundStart({
  roundNumber,
  categoryNames,
  mode,
  firstPlayerName,
  onBegin,
}: RoundStartProps) {
  const flavorLine = useMemo(() => randomRoundStartLine(), []);

  const categoryLabel =
    categoryNames.length === 1
      ? categoryNames[0]
      : `${categoryNames.length} categories mixed`;

  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-sm font-bold tracking-[0.2em] text-coralDeep"
      >
        ROUND {String(roundNumber).padStart(2, "0")}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-2 max-w-xs font-display text-3xl font-extrabold leading-tight text-ink"
      >
        {flavorLine}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="mt-4 flex items-center gap-2"
      >
        <span className="rounded-full bg-ink px-4 py-1.5 font-body text-xs font-semibold text-gold">
          {categoryLabel}
        </span>
        <span className="rounded-full border border-ink/15 px-3 py-1.5 font-body text-xs font-semibold text-ink/70">
          {MODE_LABELS[mode]}
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-5 max-w-xs font-body text-base leading-relaxed text-muted"
      >
        Pass the phone 👀 Everyone gets one private look at their word — no
        peeking at anyone else's turn, and no telling.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mt-6 rounded-2xl border border-ink/10 bg-paper px-5 py-3 shadow-soft"
      >
        <div className="font-body text-xs text-muted">Pass the phone to</div>
        <div className="font-display text-xl font-bold text-ink">
          {firstPlayerName}
        </div>
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onBegin}
        className="mt-10 w-full max-w-xs rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold"
      >
        Begin
      </motion.button>
    </div>
  );
}
