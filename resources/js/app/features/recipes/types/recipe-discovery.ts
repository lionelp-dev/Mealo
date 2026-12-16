import type {
  discoveredRecipeSchema,
  recipeDiscoveryPoolSchema,
} from '../schemas/recipe-discovery.schema';
import type { z } from 'zod';

export type DiscoveredRecipe = z.infer<typeof discoveredRecipeSchema>;
export type RecipeDiscoveryPool = z.infer<typeof recipeDiscoveryPoolSchema>;

export type RecipeDiscoveryFailure =
  | { code: 'generation_failed' }
  | { code: 'generation_interrupted' }
  | { code: 'job_not_created' }
  | { code: 'polling_failed' }
  | { code: 'missing_pool' }
  | { code: 'empty_pool' }
  | { code: 'save_failed' }
  | { code: 'save_interrupted' }
  | { code: 'save_not_confirmed' }
  | { code: 'server_error'; message: string };

export type RecipeDiet = 'vegetarian' | 'vegan';
export type RecipeRestriction = 'gluten_free' | 'dairy_free';

export type RecipeDiscoveryCriteria = {
  prompt: string;
  diet: RecipeDiet | null;
  restrictions: RecipeRestriction[];
  styles: string[];
  effort: string | null;
  mealTimes: string[];
};

export type RecipeDiscoveryBatch = {
  readonly recipes: readonly DiscoveredRecipe[];
  readonly nextBatch: readonly DiscoveredRecipe[];
  readonly consumed: number;
};

type FailedOperation = { status: 'failed'; error: RecipeDiscoveryFailure };

type RecipeDiscoveryGenerationState =
  | { status: 'idle' }
  | { status: 'loading' }
  | FailedOperation;

type RecipeDiscoverySaveState =
  | { status: 'idle' }
  | { status: 'saving'; recipe: DiscoveredRecipe }
  | FailedOperation;

export type RecipeDiscoveryState = Readonly<{
  criteria: RecipeDiscoveryCriteria | null;
  batch: RecipeDiscoveryBatch;
  generation: RecipeDiscoveryGenerationState;
  save: RecipeDiscoverySaveState;
  isRefining: boolean;
}>;
