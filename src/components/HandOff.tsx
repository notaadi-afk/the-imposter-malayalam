import { motion } from "framer-motion";

type HandOffProps = {
  playerName: string;
  purpose: "reveal" | "vote";
  onConfirm: () => void;
};

export default function HandOff({ playerName, purpose, onConfirm }: HandOffProps) {
  const subtitle =
    purpose === "reveal"
      ? "You're about to see your secret word."
      : "You're about to vote in private.";
  const icon = purpose === "reveal" ? "🤫" : "🗳️";

  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">
      <motion.div
        key={playerName + purpose}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-xs rounded-card bg-ink px-8 py-10 shadow-soft"
      >
        <div className="text-4xl">{icon}</div>
        <div className="mt-3 font-body text-sm font-medium text-cream/60">
          Pass the phone to
        </div>
        <h2 className="font-display text-4xl font-extrabold leading-tight text-cream">
          {playerName}
        </h2>
        <p className="mt-4 font-body text-sm text-cream/70">{subtitle}</p>
      </motion.div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onConfirm}
        className="mt-8 w-full max-w-xs rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold"
      >
        I'm {playerName}, continue
      </motion.button>
    </div>
  );
}
