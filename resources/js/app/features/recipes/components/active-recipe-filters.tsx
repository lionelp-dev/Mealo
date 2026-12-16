import { RemovableFilterBadge } from '@/app/components/ui/removable-filter-badge';
import { useRecipesFiltersStore } from '@/app/stores/recipes-filters-store';
import { capitalize } from '@/app/utils';
import { useTranslation } from 'react-i18next';

export function ActiveRecipeFilters() {
  const { t } = useTranslation();
  const activeFilters = useRecipesFiltersStore((state) => state.activeFilters);
  const clearAllFilters = useRecipesFiltersStore(
    (state) => state.clearAllFilters,
  );
  const removeFilter = useRecipesFiltersStore((state) => state.removeFilter);

  if (activeFilters.length === 0) return null;

  return (
    <div className="col-span-2 flex min-w-0 items-center justify-between gap-3">
      <div className="flex max-h-[4.5rem] min-w-0 flex-wrap content-start items-center gap-2 overflow-hidden">
        {activeFilters.map((filter) => (
          <RemovableFilterBadge
            key={`${filter.type}-${filter.value}`}
            onRemove={() => removeFilter(filter)}
            label={[
              filter.type === 'preparation_time' &&
                t('mealPlanning.dialog.filters.prep', 'Prep: '),
              filter.type === 'cooking_time' &&
                t('mealPlanning.dialog.filters.cook', 'Cook: '),
              capitalize(
                filter.type === 'meal_time'
                  ? t(
                      `mealPlanning.dialog.filters.${filter.label}`,
                      filter.label,
                    )
                  : filter.label,
              ),
            ]
              .filter(Boolean)
              .join(' ')}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={clearAllFilters}
        className="btn h-fit shrink-0 p-0 text-secondary btn-link"
      >
        {t('recipes.index.clearFilters', 'Clear filters')}
      </button>
    </div>
  );
}
