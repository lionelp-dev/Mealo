import { Typography } from '@/app/components/Typography';
import { WandSparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryModeHeader() {
  const { t } = useTranslation();
  return (
    <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <WandSparkles size={24} aria-hidden="true" className="text-secondary" />
      <Typography as="h1" variant="body-2xl" weight="medium" tone="secondary">
        {t('recipes.discovery.title')}
      </Typography>
      <Typography as="p" variant="body" tone="secondary" className="w-full">
        {t('recipes.discovery.description')}
      </Typography>
    </header>
  );
}
