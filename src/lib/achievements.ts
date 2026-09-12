import type {
  AchievementId,
  Player,
  PlayerStats,
  UnlockedAchievement,
} from "../state/types";

// Special key for session-wide achievements not tied to one player.
export const GLOBAL_KEY = "__global__";

export const ACHIEVEMENT_INFO: Record<
  AchievementId,
  { emoji: string; title: string; description: string }
> = {
  detective: {
    emoji: "🕵️",
    title: "DETECTIVE UNLOCKED",
    description: "Correctly spotted the imposter 3 times",
  },
  susSurvivor: {
    emoji: "😈",
    title: "SUS SURVIVOR",
    description: "Survived as imposter, uncaught, 2 times",
  },
  partyStarter: {
    emoji: "🎉",
    title: "PARTY STARTED",
    description: "The session made it to round 5",
  },
};

function getStats(
  stats: Record<string, PlayerStats>,
  playerId: string
): PlayerStats {
  return stats[playerId] ?? { correctVotes: 0, timesSurvivedAsImposter: 0 };
}

export type RoundOutcomeInput = {
  players: Player[];
  votes: Record<string, string>;
  imposterId: string;
  imposterCaught: boolean;
  roundNumber: number;
  scores: Record<string, number>;
  playerStats: Record<string, PlayerStats>;
  achievementsEarned: Record<string, AchievementId[]>;
};

export type RoundOutcomeResult = {
  scores: Record<string, number>;
  playerStats: Record<string, PlayerStats>;
  achievementsEarned: Record<string, AchievementId[]>;
  newAchievements: UnlockedAchievement[];
};

/**
 * Pure function: given the outcome of a completed round, returns updated
 * scores/stats/achievements plus the list of achievements newly unlocked
 * this round only (for the one-time toast on Results).
 *
 * Scoring rule: if the group catches the imposter, every non-imposter
 * player gets +1. If the imposter escapes, the imposter gets +1. Simple,
 * balanced, no streaks or multipliers.
 */
export function applyRoundOutcome(
  input: RoundOutcomeInput
): RoundOutcomeResult {
  const scores = { ...input.scores };
  const playerStats: Record<string, PlayerStats> = { ...input.playerStats };
  const achievementsEarned: Record<string, AchievementId[]> = {
    ...input.achievementsEarned,
  };
  const newAchievements: UnlockedAchievement[] = [];

  // --- Points ---
  for (const player of input.players) {
    const isImposter = player.id === input.imposterId;
    const scoredThisRound =
      (input.imposterCaught && !isImposter) ||
      (!input.imposterCaught && isImposter);
    if (scoredThisRound) {
      scores[player.id] = (scores[player.id] ?? 0) + 1;
    }
  }

  // --- Raw stat counters ---
  for (const player of input.players) {
    const current = getStats(playerStats, player.id);
    const votedCorrectly = input.votes[player.id] === input.imposterId;
    const survivedAsImposter =
      !input.imposterCaught && player.id === input.imposterId;

    playerStats[player.id] = {
      correctVotes: current.correctVotes + (votedCorrectly ? 1 : 0),
      timesSurvivedAsImposter:
        current.timesSurvivedAsImposter + (survivedAsImposter ? 1 : 0),
    };
  }

  // --- Individual achievements ---
  for (const player of input.players) {
    const stats = playerStats[player.id];
    let earned = achievementsEarned[player.id] ?? [];

    if (stats.correctVotes >= 3 && !earned.includes("detective")) {
      earned = [...earned, "detective"];
      achievementsEarned[player.id] = earned;
      newAchievements.push({ playerId: player.id, achievementId: "detective" });
    }

    if (
      stats.timesSurvivedAsImposter >= 2 &&
      !earned.includes("susSurvivor")
    ) {
      earned = [...earned, "susSurvivor"];
      achievementsEarned[player.id] = earned;
      newAchievements.push({ playerId: player.id, achievementId: "susSurvivor" });
    }
  }

  // --- Session-wide achievement ---
  const globalEarned = achievementsEarned[GLOBAL_KEY] ?? [];
  if (input.roundNumber >= 5 && !globalEarned.includes("partyStarter")) {
    achievementsEarned[GLOBAL_KEY] = [...globalEarned, "partyStarter"];
    newAchievements.push({ playerId: null, achievementId: "partyStarter" });
  }

  return { scores, playerStats, achievementsEarned, newAchievements };
}
