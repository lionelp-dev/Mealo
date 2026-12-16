import {
  recipeDiscoveryDietOptions,
  recipeDiscoveryRestrictionOptions,
} from '../../../constants/recipe-discovery-options';
import type { RecipeDiscoveryForm } from '../../../hooks/use-recipe-discovery-criteria-form';
import {
  CheckboxOptions,
  SelectionPopover,
  SelectionOption,
} from '@/app/components/ui/multi-select';
import { Leaf } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryFoodPreferencesField({
  form,
}: {
  form: RecipeDiscoveryForm;
}) {
  const { t } = useTranslation();
  const dietLabel = t('recipes.discovery.criteria.dietGroup');
  const restrictions = recipeDiscoveryRestrictionOptions.map(
    ({ value, translationKey }) => ({ value, label: t(translationKey) }),
  );
  return (
    <SelectionPopover icon={Leaf} label={t('recipes.discovery.criteria.diet')}>
      <fieldset>
        <legend className="px-2 font-semibold">{dietLabel}</legend>
        <form.AppField name="diet">
          {(field) => (
            <div className="divide-y divide-base-300/40">
              <SelectionOption
                label={t('recipes.discovery.criteria.noPreference')}
                checked={field.state.value === null}
                onChange={() => field.handleChange(null)}
              />
              {recipeDiscoveryDietOptions.map(({ value, translationKey }) => (
                <SelectionOption
                  key={value}
                  label={t(translationKey)}
                  checked={field.state.value === value}
                  onChange={() =>
                    field.handleChange(
                      field.state.value === value ? null : value,
                    )
                  }
                />
              ))}
            </div>
          )}
        </form.AppField>
      </fieldset>
      <hr className="my-2 border-base-300" />
      <fieldset>
        <legend className="px-2 font-semibold">
          {t('recipes.discovery.criteria.restrictions')}
        </legend>
        <form.AppField name="restrictions">
          {(field) => (
            <CheckboxOptions
              options={restrictions}
              value={field.state.value}
              onValueChange={field.handleChange}
            />
          )}
        </form.AppField>
      </fieldset>
    </SelectionPopover>
  );
}
