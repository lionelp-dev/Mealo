import { recipeDiscoveryInspirationOptions } from '../../../constants/recipe-discovery-options';
import { toggleRecipeDiscoveryInspiration } from '../../../utils/recipe-discovery-criteria';
import { Typography } from '@/app/components/Typography';
import { useFieldContext } from '@/app/hooks/form-context';
import { ChefHat, CircleCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryInspirationField() {
  const field = useFieldContext<string[]>();
  const { t } = useTranslation();
  const selected = field.state.value;

  function toggle(value: string) {
    field.handleChange(toggleRecipeDiscoveryInspiration(selected, value));
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Typography
          as="p"
          variant="body-lg"
          weight="semibold"
          tone="secondary"
          className="flex items-center gap-2"
        >
          <ChefHat size={20} aria-hidden="true" className="shrink-0" />
          {t('recipes.discovery.criteria.inspiration')}
        </Typography>
        <Typography
          as="span"
          variant="body-xs"
          tone="inherit"
          className="badge shrink-0 badge-soft badge-sm badge-secondary"
        >
          {t('recipes.discovery.criteria.selections', {
            count: selected.length,
          })}
        </Typography>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {recipeDiscoveryInspirationOptions.map(
          ({ value, translationKey, icon: Icon, className }) => {
            const isSelected = selected.includes(value);
            return (
              <button
                key={value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggle(value)}
                className={`relative flex min-h-20 flex-col items-center justify-center gap-1 rounded-xl border p-3 py-6 text-sm font-medium transition hover:brightness-95 ${className} ${isSelected ? 'border-current' : 'border-transparent'}`}
              >
                <Icon size={28} strokeWidth={2} />
                <span>{t(translationKey)}</span>
                {isSelected && (
                  <CircleCheck
                    size={13}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="absolute top-3 right-3"
                  />
                )}
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}
