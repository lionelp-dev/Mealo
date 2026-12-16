import { usePoll } from '@inertiajs/react';
import { useEffect } from 'react';

export function useStarterRecipesPolling(isGeneratingStarterRecipes: boolean) {
  const { start, stop } = usePoll(
    3000,
    {
      only: ['recipes', 'starterRecipes'],
      reset: ['recipes'],
    },
    { autoStart: false },
  );

  useEffect(() => {
    if (isGeneratingStarterRecipes) start();
    else stop();
  }, [isGeneratingStarterRecipes, start, stop]);
}
