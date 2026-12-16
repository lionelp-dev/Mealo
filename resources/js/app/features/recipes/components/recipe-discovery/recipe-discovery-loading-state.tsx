import { Typography } from '@/app/components/Typography';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryLoadingState() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-0 max-w-200 flex-1 rounded-2xl bg-base-100 p-6 pb-8">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
        <img
          src="/discovery-illustration.svg"
          alt=""
          aria-hidden="true"
          className="mb-2 h-35 w-55"
        />
        <Typography as="p" variant="body-xl" weight="semibold" tone="secondary">
          {t('recipes.discovery.loading.title')}
        </Typography>
        <Typography as="p" variant="body" tone="secondary">
          {t('recipes.discovery.loading.description')}
        </Typography>
        <div
          className="mt-3 h-1 w-56 overflow-hidden rounded-full bg-secondary/15"
          role="progressbar"
          aria-label={t('recipes.discovery.loading.label')}
          aria-valuetext={t('recipes.discovery.loading.progress')}
        >
          <span className="block h-full w-1/3 animate-[discovery-progress_1.8s_ease-in-out_infinite] rounded-full bg-secondary/60 motion-reduce:translate-x-full motion-reduce:animate-none" />
        </div>
        <Typography
          as="p"
          variant="body-sm"
          tone="secondary"
          className="mt-1 max-w-50"
        >
          {t('recipes.discovery.loading.progress')}
        </Typography>
      </div>
    </div>
  );
}
