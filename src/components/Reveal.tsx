import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { randomRevealLine } from "../content/microcopy";

const HOLD_DURATION_MS = 1800;

type RevealProps = {
  playerName: string;
  word: string;
  isImposter: boolean;
  alreadyRevealed: boolean;
  onHide: () => void;
};

export default function Reveal({
  playerName,
  word,
  isImposter,
  alreadyRevealed,
  onHide,
}: RevealProps) {
  const [isHolding, setIsHolding] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flavorLine = useMemo(() => randomRevealLine(isImposter), [isImposter]);

  function clearHoldTimer() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function startHold() {
    if (isRevealed || alreadyRevealed) return;
    clearHoldTimer();
    setIsHolding(true);
    timerRef.current = setTimeout(() => {
      setIsRevealed(true);
      setIsHolding(false);
    }, HOLD_DURATION_MS);
  }

  function cancelHold() {
    // Releasing before the timer fires means no reveal — the visual
    // progress ring simply snaps back, nothing is unlocked.
    clearHoldTimer();
    setIsHolding(false);
  }

  // Guard: this phase should never be reachable for a player who has
  // already revealed, since the reducer never routes backward — but the
  // check stays here too, and no hold control is rendered if it's true.
  if (alreadyRevealed) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-8 text-center">
        <div className="text-4xl">🔒</div>
        <h2 className="mt-3 font-display text-2xl font-bold text-ink">
          Already viewed
        </h2>
        <p className="mt-3 font-body text-base text-muted">
          {playerName}, you've already seen this. Pass the phone along.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center px-8 text-center">
      <div className="mb-2 font-body text-sm font-medium text-muted">{playerName}'s word</div>

      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.button
            key="holder"
            exit={{ opacity: 0, scale: 0.9 }}
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            className={`relative flex h-56 w-56 select-none items-center justify-center rounded-full bg-ink ${
              !isHolding ? "pulse-ring" : ""
            }`}
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              <motion.circle
                cx="50"
                cy="50"
                r="46"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
                className="stroke-gold"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: isHolding ? 1 : 0 }}
                transition={{
                  duration: isHolding ? HOLD_DURATION_MS / 1000 : 0.25,
                  ease: "linear",
                }}
              />
            </svg>

            <div className="relative flex flex-col items-center px-6">
              <div className="text-3xl">{isHolding ? "🔓" : "🔒"}</div>
              <div className="mt-2 font-display text-base font-bold text-cream">
                {isHolding ? "Keep holding..." : "Hold to Reveal"}
              </div>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="revealed"
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex h-56 w-full max-w-xs flex-col items-center justify-center rounded-card bg-ink px-4 shadow-soft"
          >
            {isImposter && (
              <div className="mb-2 font-body text-xs font-bold uppercase tracking-widest text-coral">
                🎭 You are the imposter
              </div>
            )}
            <div
              className={`text-center font-display text-4xl font-extrabold leading-tight ${
                isImposter ? "text-coral" : "text-cream"
              }`}
            >
              {word}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isRevealed && (
        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 font-body text-sm italic text-coralDeep"
        >
          {flavorLine}
        </motion.p>
      )}

      <p className="mt-4 max-w-xs font-body text-xs text-muted">
        Don't say it out loud. You'll give a clue about it during discussion.
      </p>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onHide}
        disabled={!isRevealed}
        className="mt-8 w-full max-w-xs rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold transition disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted disabled:shadow-none"
      >
        I've Seen It
      </motion.button>
    </div>
  );
}
