import { Typography } from '@/app/components/Typography';
import recipesRoute from '@/routes/recipes';
import { router } from '@inertiajs/react';
import { ChefHatIcon, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipesIndexHeader({
  isSessionOpen,
  toggleDiscovery,
}: {
  isSessionOpen: boolean;
  toggleDiscovery: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-3 max-lg:gap-1.5">
      <button
        type="button"
        className="btn gap-2 btn-outline btn-secondary max-md:btn-sm"
        onClick={toggleDiscovery}
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        {isSessionOpen ? (
          t('recipes.discovery.actions.quitDiscovery')
        ) : (
          <>
            <Typography
              as="span"
              variant="body-sm"
              tone="inherit"
              className="lg:hidden"
            >
              {t('recipes.discovery.actions.discoverShort')}
            </Typography>
            <Typography
              as="span"
              variant="body-sm"
              tone="inherit"
              className="max-lg:hidden"
            >
              {t('recipes.discovery.actions.discover')}
            </Typography>
          </>
        )}
      </button>
      <button
        type="button"
        className="btn gap-2 btn-secondary max-md:btn-sm min-md:pl-5.5"
        onClick={() => router.get(recipesRoute.create.url())}
      >
        {t('recipes.index.createButton', 'Create recipe')}
        <ChefHatIcon className="h-4 w-auto max-md:hidden" aria-hidden="true" />
      </button>
    </div>
  );
}
