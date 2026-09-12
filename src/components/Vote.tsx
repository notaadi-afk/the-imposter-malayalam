import { useState } from "react";
import { motion } from "framer-motion";
import type { Player } from "../state/types";

type VoteProps = {
  voter: Player;
  players: Player[];
  onCastVote: (suspectId: string) => void;
};

export default function Vote({ voter, players, onCastVote }: VoteProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const suspects = players.filter((p) => p.id !== voter.id);

  return (
    <div className="flex h-full flex-col px-6 py-8">
      <div className="text-center">
        <div className="font-body text-sm font-medium text-muted">Voting as</div>
        <h2 className="font-display text-3xl font-bold text-ink">{voter.name}</h2>
        <p className="mt-2 font-body text-sm text-muted">
          Who do you think is the imposter? 🔍
        </p>
      </div>

      <div className="mt-6 flex-1 space-y-2.5 overflow-y-auto">
        {suspects.map((suspect) => {
          const isSelected = suspect.id === selectedId;
          return (
            <motion.button
              key={suspect.id}
              onClick={() => setSelectedId(suspect.id)}
              whileTap={{ scale: 0.97 }}
              className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left font-body text-base font-semibold transition ${
                isSelected
                  ? "border-coral bg-coral/10 text-ink shadow-coral"
                  : "border-ink/10 bg-paper text-ink/80 shadow-soft"
              }`}
            >
              {suspect.name}
              {isSelected && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-coral text-xs font-bold text-cream"
                >
                  ✓
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => selectedId && onCastVote(selectedId)}
        disabled={!selectedId}
        className="mt-6 w-full rounded-card bg-gold px-8 py-4 font-display text-xl font-bold text-ink shadow-gold transition disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-muted disabled:shadow-none"
      >
        Confirm Vote
      </motion.button>
    </div>
  );
}
