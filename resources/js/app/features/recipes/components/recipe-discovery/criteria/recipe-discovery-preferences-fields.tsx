import { recipeDiscoveryEffortOptions } from '../../../constants/recipe-discovery-options';
import type { RecipeDiscoveryForm } from '../../../hooks/use-recipe-discovery-criteria-form';
import { useRecipesContextValue } from '../../../inertia.adapter';
import { RecipeDiscoveryActiveCriteria } from './recipe-discovery-active-criteria';
import { RecipeDiscoveryFoodPreferencesField } from './recipe-discovery-food-preferences-field';
import { Typography } from '@/app/components/Typography';
import {
  MultiSelect,
  SelectionOption,
  SelectionPopover,
} from '@/app/components/ui/multi-select';
import { useFieldContext } from '@/app/hooks/form-context';
import { SlidersHorizontal, Soup, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryPreferencesFields({
  form,
}: {
  form: RecipeDiscoveryForm;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Typography
          as="p"
          variant="body-lg"
          weight="semibold"
          tone="secondary"
          className="flex items-center gap-2"
        >
          <SlidersHorizontal
            size={20}
            aria-hidden="true"
            className="shrink-0"
          />
          {t('recipes.discovery.criteria.refine')}
        </Typography>
        <form.Subscribe
          selector={({ values }) =>
            values.mealTimes.length +
            values.restrictions.length +
            (values.effort ? 1 : 0) +
            (values.diet ? 1 : 0)
          }
        >
          {(count) =>
            count > 0 && (
              <Typography
                as="span"
                variant="body-xs"
                tone="inherit"
                className="badge shrink-0 badge-soft badge-sm badge-secondary"
              >
                {t('recipes.discovery.criteria.selections', { count })}
              </Typography>
            )
          }
        </form.Subscribe>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <form.AppField name="mealTimes">
          {() => <MealTimeField />}
        </form.AppField>
        <form.AppField name="effort">{() => <EffortField />}</form.AppField>
        <RecipeDiscoveryFoodPreferencesField form={form} />
      </div>
      <RecipeDiscoveryActiveCriteria form={form} />
    </div>
  );
}

function MealTimeField() {
  const { t } = useTranslation();
  const { mealTimes } = useRecipesContextValue();
  const field = useFieldContext<string[]>();
  const options = mealTimes.map(({ slug, name }) => ({
    value: slug,
    label: name,
  }));

  return (
    <MultiSelect
      label={t('recipes.discovery.criteria.mealTime')}
      value={field.state.value}
      onValueChange={field.handleChange}
      options={options}
      icon={UtensilsCrossed}
    />
  );
}

function EffortField() {
  const { t } = useTranslation();
  const field = useFieldContext<string | null>();
  const [open, setOpen] = useState(false);

  function selectEffort(value: string | null) {
    field.handleChange(field.state.value === value ? null : value);
    setOpen(false);
  }

  return (
    <SelectionPopover
      icon={Soup}
      open={open}
      onOpenChange={setOpen}
      label={t('recipes.discovery.criteria.effort')}
    >
      <div className="divide-y divide-base-300/40">
        <SelectionOption
          label={t('recipes.discovery.criteria.noPreference')}
          checked={field.state.value === null}
          onChange={() => selectEffort(null)}
        />
        {recipeDiscoveryEffortOptions.map(({ value, translationKey }) => (
          <SelectionOption
            key={value}
            label={t(translationKey)}
            checked={field.state.value === value}
            onChange={() => selectEffort(value)}
          />
        ))}
      </div>
    </SelectionPopover>
  );
}
