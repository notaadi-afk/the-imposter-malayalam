import type { Category, GameMode, WordEntry } from "../state/types";

// Eagerly import every category JSON file. Adding a new category later is
// just "drop a new JSON file in ./categories" — no code changes needed here.
const rawModules = import.meta.glob("./categories/*.json", { eager: true });

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidWordEntry(value: unknown): value is WordEntry {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  if (!isNonEmptyString(v.id)) return false;
  if (!isNonEmptyString(v.main)) return false;
  // related/farRelated are optional, but if present must be real strings —
  // never undefined/null/blank sneaking through as a "valid" variant.
  if (v.related !== undefined && !isNonEmptyString(v.related)) return false;
  if (v.farRelated !== undefined && !isNonEmptyString(v.farRelated)) return false;
  return true;
}

function loadCategory(raw: unknown, sourcePath: string): Category | null {
  if (typeof raw !== "object" || raw === null) {
    console.warn(`[content] Skipped ${sourcePath}: not a valid JSON object.`);
    return null;
  }
  const v = raw as Record<string, unknown>;

  if (typeof v.id !== "string" || v.id.trim().length === 0) {
    console.warn(`[content] Skipped ${sourcePath}: missing "id".`);
    return null;
  }
  if (typeof v.name !== "string" || v.name.trim().length === 0) {
    console.warn(`[content] Skipped ${sourcePath}: missing "name".`);
    return null;
  }
  if (!Array.isArray(v.words)) {
    console.warn(`[content] Skipped ${sourcePath}: "words" is not an array.`);
    return null;
  }

  const words: WordEntry[] = [];
  for (const entry of v.words) {
    if (isValidWordEntry(entry)) {
      words.push(entry);
    } else {
      console.warn(
        `[content] Dropped an invalid word entry in ${sourcePath}:`,
        entry
      );
    }
  }

  if (words.length === 0) {
    console.warn(`[content] Skipped ${sourcePath}: no valid words.`);
    return null;
  }

  return { id: v.id, name: v.name, words };
}

function loadAllCategories(): Category[] {
  const categories: Category[] = [];
  for (const [path, mod] of Object.entries(rawModules)) {
    const raw = (mod as { default: unknown }).default;
    const category = loadCategory(raw, path);
    if (category) categories.push(category);
  }
  // Stable, predictable ordering for the category picker.
  categories.sort((a, b) => a.name.localeCompare(b.name));
  return categories;
}

export const CATEGORIES: Category[] = loadAllCategories();

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

// An entry is only usable in a mode if it actually contains that mode's
// required variant. Never invented, never assumed — Classic needs nothing
// extra, Related needs `related`, Far Related needs `farRelated`.
export function isEntryCompatibleWithMode(
  entry: WordEntry,
  mode: GameMode
): boolean {
  if (mode === "classic") return true;
  if (mode === "related") return !!entry.related;
  return !!entry.farRelated;
}

// How many entries across the given categories are actually usable for a
// mode — lets the UI honestly disable a mode/category combo instead of
// letting the player start a round that has nothing valid to draw from.
export function countCompatibleEntries(
  categoryIds: string[],
  mode: GameMode
): number {
  let count = 0;
  for (const id of categoryIds) {
    const category = getCategoryById(id);
    if (!category) continue;
    for (const word of category.words) {
      if (isEntryCompatibleWithMode(word, mode)) count += 1;
    }
  }
  return count;
}
