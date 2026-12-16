import type { RecipeDiscoveryForm } from '../hooks/use-recipe-discovery-criteria-form';
import type {
  DiscoveredRecipe,
  RecipeDiscoveryCriteria,
} from './recipe-discovery';

export type RecipeDiscoveryCriteriaProps = {
  form: RecipeDiscoveryForm;
  isLoading: boolean;
};

export type RecipeDiscoveryActions = {
  saveRecipe: () => void;
  skipRecipe: () => void;
  refineCriteria: () => void;
};

export type RecipeDiscoveryResultProps = {
  recipe: DiscoveredRecipe;
  criteria: RecipeDiscoveryCriteria;
  isSaving: boolean;
  actions: RecipeDiscoveryActions;
};
