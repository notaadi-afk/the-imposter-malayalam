import { motion } from "framer-motion";
import type { AchievementId, Player } from "../state/types";
import Scoreboard from "./Scoreboard";

type FinalScoreProps = {
  players: Player[];
  scores: Record<string, number>;
  achievementsEarned: Record<string, AchievementId[]>;
  onStartNewGame: () => void;
};

export default function FinalScore({
  players,
  scores,
  achievementsEarned,
  onStartNewGame,
}: FinalScoreProps) {
  const ranked = [...players].sort(
    (a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0)
  );
  const winner = ranked[0];
  const winnerScore = winner ? scores[winner.id] ?? 0 : 0;

  return (
    <div className="flex h-full flex-col items-center justify-center overflow-y-auto px-8 py-8 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="text-6xl"
      >
        🏁
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-2 font-display text-4xl font-extrabold text-ink"
      >
        Game Over
      </motion.h2>

      {winner && winnerScore > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-2 font-display text-lg font-bold text-goldDeep"
        >
          🏆 {winner.name} takes it, {winnerScore}-{ranked[1] ? scores[ranked[1].id] ?? 0 : 0}
        </motion.p>
      )}

      <div className="mt-6 w-full max-w-xs">
        <Scoreboard
          players={players}
          scores={scores}
          achievementsEarned={achievementsEarned}
        />
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onStartNewGame}
        className="mt-8 w-full max-w-xs rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold"
      >
        Start New Game
      </motion.button>
    </div>
  );
}
