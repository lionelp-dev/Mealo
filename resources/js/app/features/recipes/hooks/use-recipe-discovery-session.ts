import {
  createRecipeDiscoverySessionState,
  recipeDiscoverySessionReducer,
} from '../reducers/recipe-discovery-session.reducer';
import { selectRecipeDiscoveryViewedRecipe } from '../utils/recipe-discovery-selectors';
import type { RecipeResource } from '@/app/data/resources/recipe/types';
import { useCallback, useEffect, useReducer } from 'react';
import { useTranslation } from 'react-i18next';

const RECENTLY_ADDED_DURATION_MS = 5000;

function isDesktopViewport() {
  return (
    typeof window === 'undefined' ||
    window.matchMedia?.('(min-width: 1024px)').matches !== false
  );
}

export function useRecipeDiscoverySession(
  recipes: RecipeResource[],
  initialRecipe?: RecipeResource | null,
) {
  const { t } = useTranslation();
  const [state, dispatch] = useReducer(
    recipeDiscoverySessionReducer,
    undefined,
    () =>
      createRecipeDiscoverySessionState(
        isDesktopViewport()
          ? (initialRecipe?.id ?? recipes[0]?.id ?? null)
          : null,
      ),
  );

  const isDiscovering = state.status === 'active';
  const selectedRecipe = selectRecipeDiscoveryViewedRecipe(state, recipes);
  useEffect(() => {
    if (!state.recentlyAddedRecipeId) return;

    const timeout = window.setTimeout(
      () => dispatch({ type: 'CLEAR_RECENTLY_ADDED_RECIPE' }),
      RECENTLY_ADDED_DURATION_MS,
    );

    return () => window.clearTimeout(timeout);
  }, [state.recentlyAddedRecipeId]);

  function quitSession() {
    if (
      state.hasUnsavedChanges &&
      !window.confirm(t('recipes.discovery.confirmation'))
    ) {
      return;
    }

    dispatch({
      type: 'QUIT',
      selectedRecipeId: isDesktopViewport()
        ? (state.previousRecipeId ?? recipes[0]?.id ?? null)
        : null,
    });
  }

  const setHasUnsavedChanges = useCallback((isDirty: boolean) => {
    dispatch({ type: 'DIRTY_CHANGED', isDirty });
  }, []);

  return {
    selectedRecipe,
    recentlyAddedRecipeId: state.recentlyAddedRecipeId,
    isDiscovering,
    isSessionOpen: state.status !== 'idle',
    canResume: state.status === 'paused',
    startSession: () => dispatch({ type: 'START' }),
    resumeSession: () => dispatch({ type: 'RESUME' }),
    quitSession,
    selectRecipe: (recipe: RecipeResource) =>
      dispatch({ type: 'SELECT_RECIPE', recipeId: recipe.id }),
    closeRecipe: () => dispatch({ type: 'CLOSE_RECIPE' }),
    markRecipeSaved: (recipeId: string) =>
      dispatch({ type: 'RECIPE_SAVED', recipeId }),
    setHasUnsavedChanges,
  };
}
