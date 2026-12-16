import type { RecipeDiscoverySessionState } from '../reducers/recipe-discovery-session.reducer';
import type { RecipeResource } from '@/app/data/resources/recipe/types';

export function selectRecipeDiscoveryViewedRecipe(
  session: RecipeDiscoverySessionState,
  recipes: readonly RecipeResource[],
) {
  return session.status === 'active'
    ? null
    : (recipes.find((recipe) => recipe.id === session.selectedRecipeId) ??
        null);
}
