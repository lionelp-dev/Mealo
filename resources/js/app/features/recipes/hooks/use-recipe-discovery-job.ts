import type { RecipeDiscoveryAction } from '../reducers/recipe-discovery.reducer';
import { runRecipeDiscoveryJob } from '../services/recipe-discovery-job';
import type { RecipeDiscoveryCriteria } from '../types/recipe-discovery';
import { useEffect, type Dispatch } from 'react';

export function useRecipeDiscoveryJob(
  criteria: RecipeDiscoveryCriteria | null,
  dispatch: Dispatch<RecipeDiscoveryAction>,
) {
  useEffect(() => {
    if (!criteria) return;
    const controller = new AbortController();
    async function run(input: RecipeDiscoveryCriteria) {
      const result = await runRecipeDiscoveryJob(input, controller.signal);
      if (controller.signal.aborted) return;
      dispatch(
        'error' in result
          ? { type: 'LOAD_FAILED', error: result.error }
          : { type: 'RECIPES_RECEIVED', recipes: result.recipes },
      );
    }
    void run(criteria);
    return () => controller.abort();
  }, [criteria, dispatch]);
}
