import {
  initialRecipeDiscoveryState,
  recipeDiscoveryReducer,
} from '../reducers/recipe-discovery.reducer';
import { saveDiscoveredRecipe } from '../repositories/recipe-discovery.api';
import type {
  RecipeDiscoveryCriteria,
  RecipeDiscoveryFailure,
} from '../types/recipe-discovery';
import { useRecipeDiscoveryJob } from './use-recipe-discovery-job';
import { useToast } from '@/app/components/ui/toast';
import { useEffect, useReducer, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useIsMounted } from 'usehooks-ts';

type UseRecipeDiscoveryOptions = {
  onRecipeSaved: (recipeId: string) => void;
};

export function useRecipeDiscovery({
  onRecipeSaved,
}: UseRecipeDiscoveryOptions) {
  const [state, dispatch] = useReducer(
    recipeDiscoveryReducer,
    initialRecipeDiscoveryState,
  );
  const isMounted = useIsMounted();
  const isSavingRef = useRef(false);
  const notifiedFailures = useRef(new WeakSet<RecipeDiscoveryFailure>());
  const showToast = useToast();
  const { t } = useTranslation();

  const currentRecipe = state.isRefining
    ? null
    : (state.batch.recipes[0] ?? null);
  const generationError =
    state.generation.status === 'failed' ? state.generation.error : null;
  const saveError = state.save.status === 'failed' ? state.save.error : null;
  const isLoading = state.generation.status === 'loading';
  const isSaving = state.save.status === 'saving';

  useRecipeDiscoveryJob(isLoading ? state.criteria : null, dispatch);

  useEffect(() => {
    for (const failure of [generationError, saveError]) {
      if (!failure || notifiedFailures.current.has(failure)) continue;

      notifiedFailures.current.add(failure);
      const message =
        failure.code === 'server_error'
          ? failure.message
          : t(`recipes.discovery.errors.${failure.code}`);
      showToast(message, 'error');
    }
  }, [generationError, saveError, showToast, t]);

  function generateRecipes(criteria: RecipeDiscoveryCriteria) {
    dispatch({ type: 'GENERATE', criteria });
  }

  async function saveRecipe() {
    if (!currentRecipe || !state.criteria || isSaving || isSavingRef.current)
      return;

    isSavingRef.current = true;
    dispatch({ type: 'SAVE_STARTED' });
    try {
      const response = await saveDiscoveredRecipe(currentRecipe);
      if (!isMounted()) return;

      if ('error' in response) {
        dispatch({ type: 'SAVE_FAILED', error: response.error });
        return;
      }

      dispatch({ type: 'SAVE_SUCCEEDED' });
      onRecipeSaved(response.id);
    } finally {
      isSavingRef.current = false;
    }
  }

  function refineCriteria() {
    dispatch({ type: 'REFINE_CRITERIA' });
  }

  function skipRecipe() {
    dispatch({ type: 'SKIP_RECIPE' });
  }

  return {
    recipe: currentRecipe,
    criteria: state.criteria,
    isLoading,
    isSaving,
    actions: { generateRecipes, saveRecipe, skipRecipe, refineCriteria },
  };
}
