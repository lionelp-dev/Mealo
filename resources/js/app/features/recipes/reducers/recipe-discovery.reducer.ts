import type {
  DiscoveredRecipe,
  RecipeDiscoveryBatch,
  RecipeDiscoveryFailure,
  RecipeDiscoveryState,
  RecipeDiscoveryCriteria,
} from '../types/recipe-discovery';

const PREFETCH_AFTER_RECIPES = 3;

type SaveAction =
  | { type: 'SAVE_STARTED' | 'SAVE_SUCCEEDED' }
  | { type: 'SAVE_FAILED'; error: RecipeDiscoveryFailure };

export type RecipeDiscoveryAction =
  | SaveAction
  | { type: 'GENERATE'; criteria: RecipeDiscoveryCriteria }
  | { type: 'RECIPES_RECEIVED'; recipes: readonly DiscoveredRecipe[] }
  | { type: 'LOAD_FAILED'; error: RecipeDiscoveryFailure }
  | { type: 'SKIP_RECIPE' | 'REFINE_CRITERIA' };

function createBatch(
  recipes: readonly DiscoveredRecipe[],
): RecipeDiscoveryBatch {
  return { recipes, nextBatch: [], consumed: 0 };
}

export const initialRecipeDiscoveryState: RecipeDiscoveryState = {
  criteria: null,
  batch: createBatch([]),
  generation: { status: 'idle' },
  save: { status: 'idle' },
  isRefining: false,
};

export function recipeDiscoveryReducer(
  state: RecipeDiscoveryState,
  action: RecipeDiscoveryAction,
): RecipeDiscoveryState {
  const loading = state.generation.status === 'loading';
  const saving = state.save.status === 'saving';
  switch (action.type) {
    case 'GENERATE':
      if (loading || saving) return state;
      return {
        ...initialRecipeDiscoveryState,
        criteria: action.criteria,
        generation: { status: 'loading' },
      };
    case 'RECIPES_RECEIVED':
      if (!loading) return state;
      return {
        ...state,
        generation: { status: 'idle' },
        batch: state.batch.recipes.length
          ? { ...state.batch, nextBatch: action.recipes }
          : createBatch(action.recipes),
      };
    case 'LOAD_FAILED':
      return loading
        ? { ...state, generation: { status: 'failed', error: action.error } }
        : state;
    case 'SKIP_RECIPE':
      return saving ? state : advanceRecipe(state);
    case 'SAVE_STARTED':
    case 'SAVE_SUCCEEDED':
    case 'SAVE_FAILED':
      return reduceSaveAction(state, action);
    case 'REFINE_CRITERIA':
      if (saving || state.isRefining) return state;
      return { ...state, isRefining: true, save: { status: 'idle' } };
  }
}

function reduceSaveAction(
  state: RecipeDiscoveryState,
  action: SaveAction,
): RecipeDiscoveryState {
  const saving = state.save.status === 'saving';
  switch (action.type) {
    case 'SAVE_STARTED': {
      const recipe = state.batch.recipes[0];
      if (!recipe || saving || state.isRefining) return state;
      return { ...state, save: { status: 'saving', recipe } };
    }
    case 'SAVE_SUCCEEDED':
      if (state.save.status !== 'saving') return state;
      return state.batch.recipes[0] === state.save.recipe
        ? advanceRecipe(state)
        : { ...state, save: { status: 'idle' } };
    case 'SAVE_FAILED':
      return saving
        ? { ...state, save: { status: 'failed', error: action.error } }
        : state;
  }
}

function advanceRecipe(state: RecipeDiscoveryState): RecipeDiscoveryState {
  const { recipes, nextBatch, consumed } = state.batch;
  if (!recipes.length) return state;
  const remaining = recipes.slice(1);
  const count = consumed + 1;
  const advanced: RecipeDiscoveryState = {
    ...state,
    save: { status: 'idle' },
    batch: { recipes: remaining, nextBatch, consumed: count },
  };
  if (!remaining.length && nextBatch.length)
    return { ...advanced, batch: createBatch(nextBatch) };
  if (
    count === PREFETCH_AFTER_RECIPES ||
    (!remaining.length && count < PREFETCH_AFTER_RECIPES)
  )
    return { ...advanced, generation: { status: 'loading' } };
  return advanced;
}
