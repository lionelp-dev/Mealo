import {
  requestRecipeDiscoveryJob,
  fetchRecipeDiscoveryJobStatus,
} from '../repositories/recipe-discovery.api';
import type {
  RecipeDiscoveryFailure,
  RecipeDiscoveryPool,
  RecipeDiscoveryCriteria,
} from '../types/recipe-discovery';

const POLLING_INTERVAL_MS = 1500;

type RecipeDiscoveryJobResult =
  | Pick<RecipeDiscoveryPool, 'recipes'>
  | { error: RecipeDiscoveryFailure };

function waitForPoll(signal: AbortSignal) {
  return new Promise<void>((resolve) => {
    const timer = setTimeout(finish, POLLING_INTERVAL_MS);
    function finish() {
      clearTimeout(timer);
      signal.removeEventListener('abort', finish);
      resolve();
    }
    signal.addEventListener('abort', finish, { once: true });
  });
}

export async function runRecipeDiscoveryJob(
  criteria: RecipeDiscoveryCriteria,
  signal: AbortSignal,
): Promise<RecipeDiscoveryJobResult> {
  const interrupted = { error: { code: 'generation_interrupted' } } as const;
  if (signal.aborted) return interrupted;
  const job = await requestRecipeDiscoveryJob(criteria, signal);
  if ('error' in job) return job;
  while (!signal.aborted) {
    const result = await fetchRecipeDiscoveryJobStatus(job.id, signal);
    if (signal.aborted) return interrupted;
    if (!result) return { error: { code: 'polling_failed' } };
    switch (result.status) {
      case 'queued':
      case 'processing':
        await waitForPoll(signal);
        break;
      case 'failed':
        return {
          error: result.error
            ? { code: 'server_error', message: result.error }
            : { code: 'generation_failed' },
        };
      case 'completed':
        return resolveCompletedPool(result.pool);
    }
  }
  return interrupted;
}

function resolveCompletedPool(
  pool: RecipeDiscoveryPool | undefined,
): RecipeDiscoveryJobResult {
  if (!pool) return { error: { code: 'missing_pool' } };
  if (!pool.recipes.length) return { error: { code: 'empty_pool' } };
  return { recipes: pool.recipes };
}
