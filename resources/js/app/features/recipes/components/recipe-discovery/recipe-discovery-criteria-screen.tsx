import type { RecipeDiscoveryCriteriaProps } from '../../types/recipe-discovery-presentation';
import { RecipeDiscoveryCriteriaForm } from './criteria/recipe-discovery-criteria-form';
import { RecipeDiscoveryLoadingState } from './recipe-discovery-loading-state';
import { RecipeDiscoverySection } from './recipe-discovery-section';
import { Typography } from '@/app/components/Typography';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryCriteriaScreen({
  form,
  isLoading,
}: RecipeDiscoveryCriteriaProps) {
  return (
    <RecipeDiscoverySection>
      {isLoading ? (
        <RecipeDiscoveryLoadingState />
      ) : (
        <div className="flex max-w-200 flex-col gap-5 rounded-2xl bg-base-100 p-3 pb-5 sm:gap-6 sm:px-8 sm:py-6 sm:pb-8">
          <CriteriaHeader />
          <RecipeDiscoveryCriteriaForm form={form} />
        </div>
      )}
    </RecipeDiscoverySection>
  );
}

function CriteriaHeader() {
  const { t } = useTranslation();
  return (
    <header className="flex flex-col gap-1 pt-3 text-center sm:pt-5 lg:pt-0">
      <Typography as="h1" variant="body-2xl" tone="secondary">
        {t('recipes.discovery.criteria.title')}
      </Typography>
      <Typography as="p" variant="body" tone="secondary">
        {t('recipes.discovery.criteria.description')}
      </Typography>
    </header>
  );
}
