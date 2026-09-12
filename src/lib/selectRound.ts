import type { Category, GameMode, Player, WordEntry } from "../state/types";
import { isEntryCompatibleWithMode } from "../content/loader";

export type SelectedRound = {
  wordId: string;
  normalWord: string;
  imposterWord: string;
  wordCategoryId: string;
  imposterId: string;
};

type PoolEntry = { categoryId: string; word: WordEntry };

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function wordForMode(entry: WordEntry, mode: GameMode): string {
  if (mode === "classic") return "IMPOSTER";
  if (mode === "related") return entry.related ?? "IMPOSTER";
  return entry.farRelated ?? "IMPOSTER";
}

/**
 * Picks a word for this round from the combined pool of the given
 * categories — filtered to only entries actually compatible with the
 * selected mode — and a random imposter.
 *
 * Word selection avoids repeating a word already used this session in its
 * own category. If every compatible word in every selected category has
 * already been used, the combined pool resets and becomes available again.
 *
 * Throws if no category has any entry compatible with the mode — callers
 * (the reducer/UI) are expected to check this ahead of time via
 * countCompatibleEntries() and prevent starting a round in that state.
 */
export function selectRound(
  categories: Category[],
  players: Player[],
  usedWordsByCategory: Record<string, string[]>,
  mode: GameMode
): SelectedRound {
  let pool: PoolEntry[] = [];
  for (const category of categories) {
    const used = usedWordsByCategory[category.id] ?? [];
    const compatible = category.words.filter((w) =>
      isEntryCompatibleWithMode(w, mode)
    );
    const available = compatible.filter((w) => !used.includes(w.id));
    for (const word of available) {
      pool.push({ categoryId: category.id, word });
    }
    // Track compatible-but-exhausted separately so the fallback below only
    // resets from the compatible set, never pulls in incompatible entries.
    if (available.length === 0 && compatible.length > 0) {
      for (const word of compatible) {
        pool.push({ categoryId: category.id, word });
      }
    }
  }

  if (pool.length === 0) {
    throw new Error(
      `No entries compatible with mode "${mode}" in the selected categories.`
    );
  }

  const chosen = randomItem(pool);
  const imposter = randomItem(players);

  return {
    wordId: chosen.word.id,
    normalWord: chosen.word.main,
    imposterWord: wordForMode(chosen.word, mode),
    wordCategoryId: chosen.categoryId,
    imposterId: imposter.id,
  };
}
