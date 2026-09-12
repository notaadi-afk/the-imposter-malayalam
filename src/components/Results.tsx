import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type {
  AchievementId,
  GameMode,
  Player,
  UnlockedAchievement,
} from "../state/types";
import { tallyVotes } from "../lib/tallyVotes";
import { randomResultsLine } from "../content/microcopy";
import { ACHIEVEMENT_INFO } from "../lib/achievements";
import Scoreboard from "./Scoreboard";

type ResultsProps = {
  players: Player[];
  votes: Record<string, string>;
  imposterId: string;
  normalWord: string;
  imposterWord: string;
  mode: GameMode;
  scores: Record<string, number>;
  achievementsEarned: Record<string, AchievementId[]>;
  newAchievements: UnlockedAchievement[];
  onPlayAgain: () => void;
  onNewRound: () => void;
  onEndGame: () => void;
};

export default function Results({
  players,
  votes,
  imposterId,
  normalWord,
  imposterWord,
  mode,
  scores,
  achievementsEarned,
  newAchievements,
  onPlayAgain,
  onNewRound,
  onEndGame,
}: ResultsProps) {
  const [stage, setStage] = useState<"tally" | "verdict">("tally");
  const { counts, imposterCaught } = tallyVotes(players, votes, imposterId);
  const imposter = players.find((p) => p.id === imposterId);
  const flavorLine = useMemo(
    () => randomResultsLine(imposterCaught),
    [imposterCaught]
  );

  useEffect(() => {
    const timer = setTimeout(() => setStage("verdict"), 1000);
    return () => clearTimeout(timer);
  }, []);

  const sortedByVotes = [...players].sort(
    (a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0)
  );

  function achievementCard(unlocked: UnlockedAchievement, i: number) {
    const info = ACHIEVEMENT_INFO[unlocked.achievementId];
    const player =
      unlocked.playerId !== null
        ? players.find((p) => p.id === unlocked.playerId)
        : null;
    return (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 8, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3 + i * 0.08 }}
        className="rounded-2xl border border-gold bg-gold/15 px-4 py-2.5 text-center"
      >
        <div className="font-display text-sm font-extrabold tracking-wide text-ink">
          {info.emoji} {info.title}
        </div>
        {player && (
          <div className="mt-0.5 font-body text-xs text-muted">{player.name}</div>
        )}
      </motion.div>
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center overflow-y-auto px-8 py-8 text-center">
      <div className="mb-2 font-body text-sm font-medium text-muted">Votes are in</div>

      <div className="w-full max-w-xs space-y-2">
        {sortedByVotes.map((player) => {
          const isImposter = stage === "verdict" && player.id === imposterId;
          return (
            <div
              key={player.id}
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition ${
                isImposter
                  ? "border-coral bg-coral/10"
                  : "border-ink/10 bg-paper shadow-soft"
              }`}
            >
              <span className="flex items-center gap-2 font-body text-sm font-medium text-ink">
                {player.name}
                {isImposter && <span className="text-xs">🎭</span>}
              </span>
              <span className="font-display text-sm font-bold text-goldDeep">
                {counts[player.id] ?? 0}
              </span>
            </div>
          );
        })}
      </div>

      {stage === "verdict" && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mt-8 w-full max-w-xs"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 15 }}
            className="relative text-6xl"
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${
                imposterCaught ? "bg-gold/40" : "bg-coral/30"
              }`}
            />
            <span className="relative">{imposterCaught ? "🎉" : "😈"}</span>
          </motion.div>

          <h2
            className={`mt-2 font-display text-5xl font-extrabold leading-none ${
              imposterCaught ? "text-goldDeep" : "text-coral"
            }`}
          >
            {imposterCaught ? "CAUGHT!" : "ESCAPED!"}
          </h2>

          <p
            className={`mt-3 font-display text-base font-bold ${
              imposterCaught ? "text-goldDeep" : "text-coralDeep"
            }`}
          >
            {flavorLine}
          </p>

          <p className="mx-auto mt-5 max-w-xs font-body text-base text-muted">
            <span className="font-semibold text-ink">{imposter?.name}</span>{" "}
            was the imposter. The word was{" "}
            <span className="font-semibold text-ink">{normalWord}</span>.
          </p>

          {mode !== "classic" && (
            <p className="mx-auto mt-1.5 max-w-xs font-body text-sm text-muted">
              The imposter secretly saw{" "}
              <span className="font-semibold text-coralDeep">{imposterWord}</span>.
            </p>
          )}

          {newAchievements.length > 0 && (
            <div className="mt-5 space-y-1.5">
              {newAchievements.map((unlocked, i) => achievementCard(unlocked, i))}
            </div>
          )}

          <div className="mt-6">
            <Scoreboard
              players={players}
              scores={scores}
              achievementsEarned={achievementsEarned}
            />
          </div>

          <div className="mx-auto mt-6 flex w-full max-w-xs flex-col gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onPlayAgain}
              className="w-full rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold"
            >
              Next Round
            </motion.button>
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onNewRound}
                className="flex-1 rounded-card border border-ink/15 px-4 py-3 font-body text-sm font-semibold text-ink/70"
              >
                Change Category
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onEndGame}
                className="flex-1 rounded-card border border-ink/15 px-4 py-3 font-body text-sm font-semibold text-ink/70"
              >
                End Game
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
