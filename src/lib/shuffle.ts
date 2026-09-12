/**
 * Fisher-Yates shuffle. Returns a new array — never mutates the input.
 * Used exactly once per round (at round-build time) to generate the
 * reveal order and voting order, per the "randomize once, store it" rule.
 */
export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
