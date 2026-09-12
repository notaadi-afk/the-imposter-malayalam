import { motion } from "framer-motion";

type DiscussionProps = {
  categoryNames: string[];
  onStartVoting: () => void;
};

export default function Discussion({ categoryNames, onStartVoting }: DiscussionProps) {
  const categoryLabel =
    categoryNames.length === 1
      ? categoryNames[0]
      : `${categoryNames.length} categories`;

  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">
      <div className="mb-2 rounded-full bg-ink px-4 py-1.5 font-body text-xs font-semibold text-gold">
        {categoryLabel}
      </div>
      <h2 className="font-display text-4xl font-bold text-ink">Discuss 🗣️</h2>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 max-w-xs space-y-3 font-body text-base leading-relaxed text-muted"
      >
        <p>Everyone's seen their word. Take turns giving one clue about it.</p>
        <p>
          Don't say the word itself — and remember, one imposter here has no
          idea what it is.
        </p>
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onStartVoting}
        className="mt-12 w-full max-w-xs rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold"
      >
        Start Voting
      </motion.button>
    </div>
  );
}
