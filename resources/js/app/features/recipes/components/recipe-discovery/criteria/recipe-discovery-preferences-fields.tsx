import {
  recipeDiscoveryDietOptions,
  recipeDiscoveryEffortOptions,
} from '../../../constants/recipe-discovery-options';
import type { RecipeDiscoveryForm } from '../../../hooks/use-recipe-discovery-criteria-form';
import { useRecipesContextValue } from '../../../inertia.adapter';
import { Typography } from '@/app/components/Typography';
import { useFieldContext } from '@/app/hooks/form-context';
import {
  ChevronDown,
  Leaf,
  Soup,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryPreferencesFields({
  form,
}: {
  form: RecipeDiscoveryForm;
}) {
  const { t } = useTranslation();
  const preferences = [
    {
      name: 'effort',
      icon: Soup,
      options: recipeDiscoveryEffortOptions,
      label: t('recipes.discovery.criteria.effort'),
    },
    {
      name: 'diet',
      icon: Leaf,
      options: recipeDiscoveryDietOptions,
      label: t('recipes.discovery.criteria.diet'),
    },
  ] as const;
  return (
    <div className="flex flex-col gap-4">
      <Typography as="p" variant="body-lg" weight="semibold" tone="secondary">
        {t('recipes.discovery.criteria.refine')}
      </Typography>
      <div className="grid gap-2 sm:grid-cols-3">
        <form.AppField name="mealTimes">
          {() => <MealTimeField />}
        </form.AppField>
        {preferences.map(({ name, icon, options, label }) => (
          <form.AppField key={name} name={name}>
            {() => (
              <PreferenceField label={label} icon={icon} options={options} />
            )}
          </form.AppField>
        ))}
      </div>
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
    <RecipeDiscoverySelect
      ariaLabel={t('recipes.discovery.criteria.mealTime')}
      placeholder={t('recipes.discovery.criteria.allMeals')}
      value={field.state.value[0] ?? ''}
      onChange={(value) => field.handleChange(value ? [value] : [])}
      options={options}
      icon={UtensilsCrossed}
    />
  );
}

type PreferenceProps = {
  label: string;
  icon: LucideIcon;
  options:
    | typeof recipeDiscoveryEffortOptions
    | typeof recipeDiscoveryDietOptions;
};

function PreferenceField({ label, icon, options }: PreferenceProps) {
  const { t } = useTranslation();
  const field = useFieldContext<string | null>();
  const translatedOptions = options.map(({ value, translationKey }) => ({
    value,
    label: t(translationKey),
  }));

  return (
    <RecipeDiscoverySelect
      ariaLabel={label}
      icon={icon}
      value={field.state.value ?? ''}
      onChange={(value) => field.handleChange(value || null)}
      options={translatedOptions}
    />
  );
}

function RecipeDiscoverySelect({
  ariaLabel,
  value,
  onChange,
  placeholder = ariaLabel,
  options,
  icon: Icon,
}: {
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  options: readonly { value: string; label: string }[];
  icon: LucideIcon;
}) {
  return (
    <label className="relative flex h-11 items-center rounded-lg border border-base-300 bg-base-100 px-3 text-secondary">
      <Icon size={16} className="shrink-0" />
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-full min-w-0 flex-1 appearance-none bg-transparent px-2 text-sm outline-none"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown size={15} className="pointer-events-none shrink-0" />
    </label>
  );
}
