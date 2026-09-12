export type CategoryMeta = {
  emoji: string;
  subtitle: string;
};

// Purely cosmetic — none of this touches the actual category names or
// word lists, which stay exactly as supplied.
export const CATEGORY_META: Record<string, CategoryMeta> = {
  "food-drink": { emoji: "🍛", subtitle: "Biriyani & beyond" },
  "places-hangouts": { emoji: "📍", subtitle: "Where people gather" },
  "occupations": { emoji: "💼", subtitle: "Who does what" },
  "household-items": { emoji: "🏠", subtitle: "Around the house" },
  "animals": { emoji: "🐘", subtitle: "Creatures great & small" },
  "transportation": { emoji: "🚗", subtitle: "Getting from A to B" },
  "clothing-fashion": { emoji: "👗", subtitle: "What you're wearing" },
  "school-college-life": { emoji: "🎒", subtitle: "Campus chaos" },
  "everyday-nuisances": { emoji: "😩", subtitle: "Small daily annoyances" },
  "celebrations-events": { emoji: "🎉", subtitle: "Parties & occasions" },
  "tech-gadgets": { emoji: "📱", subtitle: "Screens & gadgets" },
  "weather-nature": { emoji: "🌦️", subtitle: "Sky & scenery" },
  "hobbies-activities": { emoji: "🎨", subtitle: "Things people do for fun" },
  "sports-games": { emoji: "⚽", subtitle: "Play to win" },
  "travel-vacation": { emoji: "✈️", subtitle: "Getting away" },
};

export function getCategoryMeta(categoryId: string): CategoryMeta {
  return CATEGORY_META[categoryId] ?? { emoji: "🎯", subtitle: "" };
}
