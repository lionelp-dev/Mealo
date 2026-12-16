import { RecipeDetailsPanel } from '../components/recipe-details-panel';
import { RecipeDiscoveryPanel } from '../components/recipe-discovery/recipe-discovery-panel';
import { RecipeDiscoveryPausedBanner } from '../components/recipe-discovery/recipe-discovery-paused-banner';
import { RecipesBookPanel } from '../components/recipes-book-panel';
import { RecipesIndexHeader } from '../components/recipes-index-header';
import { useRecipeDiscoverySession } from '../hooks/use-recipe-discovery-session';
import { useRecipesFiltersRequest } from '../hooks/use-recipes-filters-request';
import { useResetRecipesMultiSelectOnNavigation } from '../hooks/use-reset-recipes-multi-select-on-navigation';
import { useStarterRecipesPolling } from '../hooks/use-starter-recipes-polling';
import { useRecipesContextValue } from '../inertia.adapter';
import { useRecipesMultiSelectStore } from '../stores/use-recipes-multi-select-store';
import { PageContainer } from '@/app/components/page-container';
import AppLayout from '@/app/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export function IndexRecipesView() {
  const { t } = useTranslation();
  const {
    recipes,
    recipeItems,
    selectedRecipe,
    mealTimes,
    tags,
    url,
    isGeneratingStarterRecipes,
  } = useRecipesContextValue();
  const recipeDiscoverySession = useRecipeDiscoverySession(
    recipeItems,
    selectedRecipe,
  );
  useStarterRecipesPolling(isGeneratingStarterRecipes);
  useRecipesFiltersRequest();
  useResetRecipesMultiSelectOnNavigation(url);

  if (!recipes) return null;

  const toggleDiscovery = () => {
    if (recipeDiscoverySession.isSessionOpen) {
      recipeDiscoverySession.quitSession();
      return;
    }

    useRecipesMultiSelectStore.getState().resetStore();
    recipeDiscoverySession.startSession();
  };

  return (
    <AppLayout
      headerRightContent={
        <RecipesIndexHeader
          isSessionOpen={recipeDiscoverySession.isSessionOpen}
          toggleDiscovery={toggleDiscovery}
        />
      }
    >
      <Head title={t('recipes.pageTitle', 'My recipes')} />
      <PageContainer
        size="full"
        className="py-0"
        contentClassName="flex min-h-0 w-full flex-1 flex-col px-0!"
      >
        {recipeDiscoverySession.canResume && (
          <RecipeDiscoveryPausedBanner
            onResume={recipeDiscoverySession.resumeSession}
          />
        )}
        <div className="relative grid min-h-0 flex-1 overflow-hidden lg:grid-cols-[1fr_2.5fr]">
          <RecipesBookPanel
            recipes={recipeItems}
            tags={tags}
            mealTimes={mealTimes}
            selectedRecipeId={recipeDiscoverySession.selectedRecipe?.id ?? null}
            recentlyAddedRecipeId={recipeDiscoverySession.recentlyAddedRecipeId}
            isDiscovering={recipeDiscoverySession.isDiscovering}
            isGeneratingStarterRecipes={isGeneratingStarterRecipes}
            onSelectRecipe={recipeDiscoverySession.selectRecipe}
          />
          {recipeDiscoverySession.isSessionOpen && (
            <RecipeDiscoveryPanel
              visible={recipeDiscoverySession.isDiscovering}
              onRecipeSaved={recipeDiscoverySession.markRecipeSaved}
              onDirtyChange={recipeDiscoverySession.setHasUnsavedChanges}
            />
          )}
          {!recipeDiscoverySession.isDiscovering && (
            <RecipeDetailsPanel
              recipe={recipeDiscoverySession.selectedRecipe}
              onCloseRecipe={recipeDiscoverySession.closeRecipe}
            />
          )}
        </div>
      </PageContainer>
    </AppLayout>
  );
}
