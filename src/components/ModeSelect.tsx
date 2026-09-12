import { motion } from "framer-motion";
import type { GameMode } from "../state/types";

type ModeSelectProps = {
  onConfirm: (mode: GameMode) => void;
};

const MODES: {
  id: GameMode;
  emoji: string;
  label: string;
  description: string;
}[] = [
  {
    id: "classic",
    emoji: "🃏",
    label: "Classic",
    description: "One person gets nothing.",
  },
  {
    id: "related",
    emoji: "🔗",
    label: "Related",
    description: "Someone gets a suspiciously close word.",
  },
  {
    id: "farRelated",
    emoji: "🌀",
    label: "Far Related",
    description: "Someone gets a word that makes you go... huh?",
  },
];

export default function ModeSelect({ onConfirm }: ModeSelectProps) {
  return (
    <div className="flex h-full flex-col px-6 py-8">
      <h2 className="font-display text-3xl font-bold text-ink">Pick a mode</h2>
      <p className="mt-1 font-body text-sm text-muted">
        Same game, different amount of chaos for the imposter.
      </p>

      <div className="mt-6 flex-1 space-y-3">
        {MODES.map((mode, i) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onConfirm(mode.id)}
            className="flex w-full items-center gap-4 rounded-2xl border border-ink/10 bg-paper px-5 py-4 text-left shadow-soft transition active:scale-[0.98]"
          >
            <div className="text-3xl">{mode.emoji}</div>
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-ink">
                {mode.label}
              </div>
              <div className="mt-0.5 font-body text-sm text-muted">
                {mode.description}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <p className="mt-4 text-center font-body text-xs text-muted">
        Related and Far Related only use words with a compatible variant —
        you'll be told if a category doesn't have enough yet.
      </p>
    </div>
  );
}
