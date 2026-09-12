import type { Player, AchievementId } from "../state/types";
import { ACHIEVEMENT_INFO } from "../lib/achievements";

type ScoreboardProps = {
  players: Player[];
  scores: Record<string, number>;
  achievementsEarned: Record<string, AchievementId[]>;
};

const MEDALS = ["🥇", "🥈", "🥉"];

export default function Scoreboard({ players, scores, achievementsEarned }: ScoreboardProps) {
  const ranked = [...players].sort(
    (a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0)
  );

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-center gap-1.5 font-display text-sm font-bold text-ink">
        🏆 SCOREBOARD
      </div>
      <div className="max-h-52 space-y-1.5 overflow-y-auto pr-0.5">
        {ranked.map((player, index) => {
          const badges = achievementsEarned[player.id] ?? [];
          const isLeader = index === 0 && (scores[player.id] ?? 0) > 0;
          return (
            <div
              key={player.id}
              className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 ${
                isLeader
                  ? "border-gold bg-gold/15 shadow-gold"
                  : "border-ink/10 bg-paper"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="w-5 shrink-0 text-center font-display text-sm">
                  {MEDALS[index] ?? index + 1}
                </span>
                <span className="truncate font-body text-sm font-semibold text-ink">
                  {player.name}
                </span>
                {badges.length > 0 && (
                  <span className="shrink-0 text-xs">
                    {badges.map((id) => ACHIEVEMENT_INFO[id].emoji).join(" ")}
                  </span>
                )}
              </div>
              <span className="shrink-0 font-display text-base font-extrabold text-goldDeep">
                {scores[player.id] ?? 0}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
