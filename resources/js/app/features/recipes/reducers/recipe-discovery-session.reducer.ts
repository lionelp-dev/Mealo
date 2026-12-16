export type RecipeDiscoverySessionState = Readonly<{
  status: 'idle' | 'active' | 'paused';
  selectedRecipeId: string | null;
  previousRecipeId: string | null;
  recentlyAddedRecipeId: string | null;
  hasUnsavedChanges: boolean;
}>;

type RecipeDiscoverySessionAction =
  | { type: 'START' }
  | { type: 'RESUME' }
  | { type: 'QUIT'; selectedRecipeId: string | null }
  | { type: 'SELECT_RECIPE'; recipeId: string }
  | { type: 'CLOSE_RECIPE' }
  | { type: 'DIRTY_CHANGED'; isDirty: boolean }
  | { type: 'RECIPE_SAVED'; recipeId: string }
  | { type: 'CLEAR_RECENTLY_ADDED_RECIPE' };

export function createRecipeDiscoverySessionState(
  selectedRecipeId: string | null,
): RecipeDiscoverySessionState {
  return {
    status: 'idle',
    selectedRecipeId,
    previousRecipeId: null,
    recentlyAddedRecipeId: null,
    hasUnsavedChanges: false,
  };
}

export function recipeDiscoverySessionReducer(
  state: RecipeDiscoverySessionState,
  action: RecipeDiscoverySessionAction,
): RecipeDiscoverySessionState {
  switch (action.type) {
    case 'START':
      if (state.status !== 'idle') return state;
      return {
        ...state,
        status: 'active',
        previousRecipeId: state.selectedRecipeId,
      };
    case 'RESUME':
      if (state.status !== 'paused') return state;
      return { ...state, status: 'active' };
    case 'SELECT_RECIPE':
      return selectRecipeAndPause(state, action.recipeId);
    case 'CLOSE_RECIPE':
      if (state.selectedRecipeId === null) return state;
      return { ...state, selectedRecipeId: null };
    case 'DIRTY_CHANGED':
      if (state.status === 'idle' || state.hasUnsavedChanges === action.isDirty)
        return state;
      return { ...state, hasUnsavedChanges: action.isDirty };
    case 'RECIPE_SAVED':
      if (
        state.status === 'idle' ||
        state.recentlyAddedRecipeId === action.recipeId
      )
        return state;
      return { ...state, recentlyAddedRecipeId: action.recipeId };
    case 'QUIT':
      if (state.status === 'idle') return state;
      return {
        ...createRecipeDiscoverySessionState(action.selectedRecipeId),
        recentlyAddedRecipeId: state.recentlyAddedRecipeId,
      };
    case 'CLEAR_RECENTLY_ADDED_RECIPE':
      if (state.recentlyAddedRecipeId === null) return state;
      return { ...state, recentlyAddedRecipeId: null };
  }
}

function selectRecipeAndPause(
  state: RecipeDiscoverySessionState,
  recipeId: string,
): RecipeDiscoverySessionState {
  if (state.status !== 'active' && state.selectedRecipeId === recipeId)
    return state;
  return {
    ...state,
    selectedRecipeId: recipeId,
    status: state.status === 'active' ? 'paused' : state.status,
  };
}
