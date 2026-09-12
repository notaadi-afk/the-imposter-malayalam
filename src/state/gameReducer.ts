import type { GameState, Player, GameMode, RoundState } from "./types";
import { INITIAL_STATE } from "./types";
import { getCategoryById } from "../content/loader";
import { selectRound } from "../lib/selectRound";
import { tallyVotes } from "../lib/tallyVotes";
import { applyRoundOutcome } from "../lib/achievements";
import { shuffle } from "../lib/shuffle";

// Deliberately forward-moving only: there is no "GO_BACK" action anywhere
// in this file. Reveal and vote flow forward player-by-player and never
// jump backward — that's what makes the one-time reveal safe.
export type Action =
  | { type: "START_SETUP" }
  | { type: "CONFIRM_PLAYERS"; players: Player[] }
  | { type: "CONFIRM_MODE"; mode: GameMode }
  | { type: "BEGIN_ROUND"; categoryIds: string[] }
  | { type: "BEGIN_REVEAL_LOOP" }
  | { type: "CONFIRM_HANDOFF" }
  | { type: "HIDE_CARD" }
  | { type: "BEGIN_VOTING" }
  | { type: "CAST_VOTE"; voterId: string; suspectId: string }
  | { type: "PLAY_AGAIN" }
  | { type: "NEW_ROUND" }
  | { type: "END_GAME" }
  | { type: "RESTART" };

function getPlayerById(players: Player[], id: string): Player {
  const player = players.find((p) => p.id === id);
  if (!player) {
    // Should be unreachable — every id in revealOrder/voteOrder comes
    // directly from the current players array when the round was built.
    throw new Error(`Unknown player id: ${id}`);
  }
  return player;
}

/**
 * Builds a fresh round: picks a word/imposter compatible with the mode,
 * and generates the randomized reveal order and voting order exactly
 * once. Returns null (rather than throwing) if the mode/category
 * combination has no compatible content — callers must check for this
 * and avoid starting a round in that state.
 */
function buildRound(
  categoryIds: string[],
  mode: GameMode,
  players: Player[],
  usedWordsByCategory: Record<string, string[]>
): RoundState | null {
  const categories = categoryIds
    .map((id) => getCategoryById(id))
    .filter((c): c is NonNullable<typeof c> => !!c);

  if (categories.length === 0) return null;

  let selected;
  try {
    selected = selectRound(categories, players, usedWordsByCategory, mode);
  } catch {
    // No compatible entries for this mode in these categories.
    return null;
  }

  return {
    categoryIds,
    wordCategoryId: selected.wordCategoryId,
    mode,
    normalWord: selected.normalWord,
    imposterWord: selected.imposterWord,
    wordId: selected.wordId,
    imposterId: selected.imposterId,
    revealOrder: shuffle(players).map((p) => p.id),
    voteOrder: shuffle(players).map((p) => p.id),
    activePlayerIndex: 0,
    revealed: {},
    votes: {},
  };
}

function markWordUsed(
  usedWordsByCategory: Record<string, string[]>,
  wordCategoryId: string,
  wordId: string
): Record<string, string[]> {
  const previouslyUsed = usedWordsByCategory[wordCategoryId] ?? [];
  return {
    ...usedWordsByCategory,
    [wordCategoryId]: [...previouslyUsed, wordId],
  };
}

export function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "START_SETUP":
      return { ...state, phase: "setup" };

    case "CONFIRM_PLAYERS": {
      // Fresh player set — seed scores/stats/achievements at zero for
      // everyone. This only happens once per session (players are set once
      // here and don't change afterward in this flow).
      const scores: Record<string, number> = {};
      const playerStats: GameState["playerStats"] = {};
      for (const player of action.players) {
        scores[player.id] = 0;
        playerStats[player.id] = { correctVotes: 0, timesSurvivedAsImposter: 0 };
      }
      return {
        ...state,
        players: action.players,
        scores,
        playerStats,
        achievementsEarned: {},
        newAchievements: [],
        phase: "selectMode",
      };
    }

    case "CONFIRM_MODE":
      return { ...state, pendingMode: action.mode, phase: "selectCategoryMode" };

    case "BEGIN_ROUND": {
      if (action.categoryIds.length === 0) return state;
      const round = buildRound(
        action.categoryIds,
        state.pendingMode,
        state.players,
        state.usedWordsByCategory
      );
      // No compatible content for this mode/category combo — stay put
      // rather than crash or silently invent content. The UI is expected
      // to have already disabled Start Round in this case; this is a
      // last-resort safety net.
      if (!round) return state;

      const usedWordsByCategory = markWordUsed(
        state.usedWordsByCategory,
        round.wordCategoryId,
        round.wordId
      );
      return {
        ...state,
        round,
        usedWordsByCategory,
        phase: "roundStart",
        roundNumber: state.roundNumber + 1,
        newAchievements: [],
      };
    }

    case "BEGIN_REVEAL_LOOP": {
      if (!state.round) return state;
      return { ...state, phase: "revealHandoff" };
    }

    case "CONFIRM_HANDOFF": {
      if (!state.round) return state;
      // Which handoff we're in determines which screen comes next.
      if (state.phase === "revealHandoff") {
        return { ...state, phase: "reveal" };
      }
      if (state.phase === "voteHandoff") {
        return { ...state, phase: "vote" };
      }
      return state;
    }

    case "HIDE_CARD": {
      if (!state.round) return state;
      const { round, players } = state;
      const currentPlayer = getPlayerById(players, round.revealOrder[round.activePlayerIndex]);
      const revealed = { ...round.revealed, [currentPlayer.id]: true };

      const isLastPlayer = round.activePlayerIndex >= round.revealOrder.length - 1;

      if (isLastPlayer) {
        return {
          ...state,
          round: { ...round, revealed },
          phase: "discussion",
        };
      }

      return {
        ...state,
        round: {
          ...round,
          revealed,
          activePlayerIndex: round.activePlayerIndex + 1,
        },
        phase: "revealHandoff",
      };
    }

    case "BEGIN_VOTING": {
      if (!state.round) return state;
      return {
        ...state,
        round: { ...state.round, activePlayerIndex: 0, votes: {} },
        phase: "voteHandoff",
      };
    }

    case "CAST_VOTE": {
      if (!state.round) return state;
      const { round, players } = state;
      // Once a vote is recorded for a voter it is never overwritten by a
      // later action — there is no "change vote" action in this file.
      const votes = { ...round.votes, [action.voterId]: action.suspectId };

      const isLastPlayer = round.activePlayerIndex >= round.voteOrder.length - 1;

      if (isLastPlayer) {
        // Final vote just came in — resolve scoring and achievements once,
        // here, so Results only ever displays an outcome that was already
        // computed rather than recomputing it from scratch on every render.
        const { imposterCaught } = tallyVotes(players, votes, round.imposterId);
        const outcome = applyRoundOutcome({
          players,
          votes,
          imposterId: round.imposterId,
          imposterCaught,
          roundNumber: state.roundNumber,
          scores: state.scores,
          playerStats: state.playerStats,
          achievementsEarned: state.achievementsEarned,
        });

        return {
          ...state,
          round: { ...round, votes },
          phase: "results",
          scores: outcome.scores,
          playerStats: outcome.playerStats,
          achievementsEarned: outcome.achievementsEarned,
          newAchievements: outcome.newAchievements,
        };
      }

      return {
        ...state,
        round: {
          ...round,
          votes,
          activePlayerIndex: round.activePlayerIndex + 1,
        },
        phase: "voteHandoff",
      };
    }

    case "PLAY_AGAIN": {
      if (!state.round) return state;
      const round = buildRound(
        state.round.categoryIds,
        state.round.mode,
        state.players,
        state.usedWordsByCategory
      );
      if (!round) return state;

      const usedWordsByCategory = markWordUsed(
        state.usedWordsByCategory,
        round.wordCategoryId,
        round.wordId
      );
      return {
        ...state,
        round,
        usedWordsByCategory,
        phase: "roundStart",
        roundNumber: state.roundNumber + 1,
        newAchievements: [],
      };
    }

    case "NEW_ROUND":
      return { ...state, round: null, phase: "selectCategoryMode", newAchievements: [] };

    case "END_GAME":
      return { ...state, phase: "finalScore" };

    case "RESTART":
      return INITIAL_STATE;

    default:
      return state;
  }
}

export { getPlayerById };
