export type Player = {
  id: string;
  name: string;
};

// "related" and "farRelated" modes are now fully playable, but only when
// the selected content actually contains compatible entries — never
// invented at runtime. See lib/selectRound.ts.
export type GameMode = "classic" | "related" | "farRelated";

// Recommended structure per the approved content spec: main word required,
// related/farRelated optional per entry. Not every entry needs variants —
// entries missing a variant simply aren't eligible for that mode.
export type WordEntry = {
  id: string;
  main: string;
  related?: string;
  farRelated?: string;
};

export type Category = {
  id: string;
  name: string;
  words: WordEntry[];
};

export type GamePhase =
  | "home"
  | "setup"
  | "selectMode"
  | "selectCategoryMode"
  | "roundStart"
  | "revealHandoff"
  | "reveal"
  | "discussion"
  | "voteHandoff"
  | "vote"
  | "results"
  | "finalScore";

export type RoundState = {
  // The full set of categories the player pool was drawn from this round.
  categoryIds: string[];
  // Which specific category the chosen entry actually belongs to.
  wordCategoryId: string;
  mode: GameMode;
  normalWord: string;
  // What the imposter sees: literal "IMPOSTER" in Classic, or the entry's
  // related/farRelated word in those modes. Never inferred from string
  // comparison — always computed once at round-build time.
  imposterWord: string;
  wordId: string;
  imposterId: string;
  // Randomized once when the round is built — never re-shuffled mid-round.
  revealOrder: string[];
  voteOrder: string[];
  activePlayerIndex: number;
  revealed: Record<string, boolean>;
  votes: Record<string, string>;
};

export type PlayerStats = {
  correctVotes: number;
  timesSurvivedAsImposter: number;
};

export type AchievementId = "detective" | "susSurvivor" | "partyStarter";

// playerId is null for session-wide achievements (e.g. reaching a round
// milestone) rather than an individual player's achievement.
export type UnlockedAchievement = {
  playerId: string | null;
  achievementId: AchievementId;
};

export type GameState = {
  phase: GamePhase;
  players: Player[];
  round: RoundState | null;
  // Chosen on the Mode screen, before categories are picked. Not part of
  // RoundState because it needs to exist before a round is built.
  pendingMode: GameMode;
  // Tracks which word ids have already been used per category during this
  // session (in-memory only) so the same word doesn't repeat until the
  // category's words are exhausted, per the agreed content rule.
  usedWordsByCategory: Record<string, string[]>;
  // Purely cosmetic — used for the "ROUND 01" style anticipation moment.
  // Not scoring, not persisted, resets on refresh like everything else.
  roundNumber: number;
  // Session-only scoring — in memory, resets on refresh. No accounts,
  // no backend, no persistence across sessions.
  scores: Record<string, number>;
  // Raw counters used to evaluate achievement thresholds.
  playerStats: Record<string, PlayerStats>;
  // All achievements earned so far this session, per player id (plus a
  // special "__global__" key for session-wide achievements).
  achievementsEarned: Record<string, AchievementId[]>;
  // Achievements unlocked on the most recently completed round only —
  // transient, shown once on the Results screen, cleared when a new
  // round begins.
  newAchievements: UnlockedAchievement[];
};

export const INITIAL_STATE: GameState = {
  phase: "home",
  players: [],
  round: null,
  pendingMode: "classic",
  usedWordsByCategory: {},
  roundNumber: 0,
  scores: {},
  playerStats: {},
  achievementsEarned: {},
  newAchievements: [],
};
