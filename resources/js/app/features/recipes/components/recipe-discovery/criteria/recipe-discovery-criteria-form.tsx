import type { RecipeDiscoveryForm } from '../../../hooks/use-recipe-discovery-criteria-form';
import { hasRecipeDiscoveryCriteria } from '../../../utils/recipe-discovery-criteria';
import { RecipeDiscoveryInspirationField } from './recipe-discovery-inspiration-field';
import { RecipeDiscoveryPreferencesFields } from './recipe-discovery-preferences-fields';
import { RecipeDiscoveryPromptField } from './recipe-discovery-prompt-field';
import { Typography } from '@/app/components/Typography';
import { WandSparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryCriteriaForm({
  form,
}: {
  form: RecipeDiscoveryForm;
}) {
  const { t } = useTranslation();

  return (
    <form.AppForm>
      <form
        className="flex flex-col gap-8"
        onSubmit={(event) => {
          event.preventDefault();
          void form.handleSubmit();
        }}
      >
        <form.AppField name="prompt">
          {() => <RecipeDiscoveryPromptField />}
        </form.AppField>
        <form.AppField name="styles">
          {() => <RecipeDiscoveryInspirationField />}
        </form.AppField>
        <RecipeDiscoveryPreferencesFields form={form} />
        <div className="flex flex-col items-center gap-5">
          <Typography
            as="p"
            variant="body-sm"
            tone="muted"
            className="text-center"
          >
            {t('recipes.discovery.criteria.hint')}
          </Typography>
          <form.Subscribe
            selector={(state) => hasRecipeDiscoveryCriteria(state.values)}
          >
            {(hasCriteria) => (
              <RecipeDiscoverySubmitButton hasCriteria={hasCriteria} />
            )}
          </form.Subscribe>
        </div>
      </form>
    </form.AppForm>
  );
}

function RecipeDiscoverySubmitButton({
  hasCriteria,
}: {
  hasCriteria: boolean;
}) {
  const { t } = useTranslation();
  return (
    <button
      type="submit"
      className="btn flex w-full max-w-70 gap-2 rounded-xl btn-md btn-secondary"
    >
      <WandSparkles size={18} />
      {hasCriteria
        ? t('recipes.discovery.actions.generate')
        : t('recipes.discovery.actions.surprise')}
      <span aria-hidden="true">→</span>
    </button>
  );
}
