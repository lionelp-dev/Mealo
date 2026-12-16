import {
  recipeDiscoveryDietOptions,
  recipeDiscoveryEffortOptions,
  recipeDiscoveryRestrictionOptions,
} from '../../../constants/recipe-discovery-options';
import type { RecipeDiscoveryForm } from '../../../hooks/use-recipe-discovery-criteria-form';
import { useRecipesContextValue } from '../../../inertia.adapter';
import { RemovableFilterBadge } from '@/app/components/ui/removable-filter-badge';
import { useStore } from '@tanstack/react-form';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryActiveCriteria({
  form,
}: {
  form: RecipeDiscoveryForm;
}) {
  const { t } = useTranslation();
  const { mealTimes } = useRecipesContextValue();
  const selectedMeals = useStore(form.store, (state) => state.values.mealTimes);
  const effort = useStore(form.store, (state) => state.values.effort);
  const diet = useStore(form.store, (state) => state.values.diet);
  const restrictions = useStore(
    form.store,
    (state) => state.values.restrictions,
  );
  const effortOption = recipeDiscoveryEffortOptions.find(
    (option) => option.value === effort,
  );
  const dietOption = recipeDiscoveryDietOptions.find(
    (option) => option.value === diet,
  );

  const hasSelection =
    selectedMeals.length > 0 ||
    effort !== null ||
    diet !== null ||
    restrictions.length > 0;

  if (!hasSelection) return null;

  function clearPreferences() {
    form.setFieldValue('mealTimes', []);
    form.setFieldValue('effort', null);
    form.setFieldValue('diet', null);
    form.setFieldValue('restrictions', []);
  }

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      {mealTimes
        .filter(({ slug }) => selectedMeals.includes(slug))
        .map(({ slug, name }) => (
          <RemovableFilterBadge
            key={slug}
            label={name}
            onRemove={() =>
              form.setFieldValue('mealTimes', (values) =>
                values.filter((value) => value !== slug),
              )
            }
          />
        ))}
      {effortOption && (
        <RemovableFilterBadge
          label={t(effortOption.translationKey)}
          onRemove={() => form.setFieldValue('effort', null)}
        />
      )}
      {dietOption && (
        <RemovableFilterBadge
          label={t(dietOption.translationKey)}
          onRemove={() => form.setFieldValue('diet', null)}
        />
      )}
      {recipeDiscoveryRestrictionOptions
        .filter(({ value }) => restrictions.includes(value))
        .map(({ value, translationKey }) => (
          <RemovableFilterBadge
            key={value}
            label={t(translationKey)}
            onRemove={() =>
              form.setFieldValue('restrictions', (values) =>
                values.filter((item) => item !== value),
              )
            }
          />
        ))}
      <button
        type="button"
        onClick={clearPreferences}
        className="btn ml-auto h-fit shrink-0 p-0 text-secondary btn-link"
      >
        {t('recipes.discovery.criteria.clearAll')}
      </button>
    </div>
  );
}
