import type { RecipeDiscoveryCriteria } from '../types/recipe-discovery';

export function toggleRecipeDiscoveryInspiration(
  selected: readonly string[],
  style: string,
) {
  return selected.includes(style)
    ? selected.filter((value) => value !== style)
    : [...selected, style];
}

export function hasRecipeDiscoveryCriteria({
  prompt,
  diet,
  restrictions,
  styles,
  effort,
  mealTimes,
}: RecipeDiscoveryCriteria) {
  return Boolean(
    prompt.trim() ||
      diet ||
      restrictions.length ||
      styles.length ||
      effort ||
      mealTimes.length,
  );
}
