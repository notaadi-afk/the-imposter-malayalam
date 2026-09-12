import type { Player } from "../state/types";

export type VoteTally = {
  counts: Record<string, number>; // playerId -> number of votes received
  topSuspectIds: string[]; // player(s) with the most votes (ties possible)
  imposterCaught: boolean;
};

/**
 * Tallies votes and determines whether the imposter was caught.
 * A tie for the most-voted player counts as "not caught" — ties go to
 * the imposter, per the agreed voting rule.
 */
export function tallyVotes(
  players: Player[],
  votes: Record<string, string>,
  imposterId: string
): VoteTally {
  const counts: Record<string, number> = {};
  for (const player of players) {
    counts[player.id] = 0;
  }
  for (const suspectId of Object.values(votes)) {
    counts[suspectId] = (counts[suspectId] ?? 0) + 1;
  }

  const maxVotes = Math.max(...Object.values(counts));
  const topSuspectIds = Object.entries(counts)
    .filter(([, count]) => count === maxVotes)
    .map(([playerId]) => playerId);

  const imposterCaught =
    topSuspectIds.length === 1 && topSuspectIds[0] === imposterId;

  return { counts, topSuspectIds, imposterCaught };
}
