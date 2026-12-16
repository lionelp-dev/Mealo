import type { RecipeDiscoveryCriteria } from '../types/recipe-discovery';
import { useAppForm } from '@/app/hooks/form-hook';
import { useStore } from '@tanstack/react-form';
import { useEffect } from 'react';

const defaultRecipeDiscoveryCriteria: RecipeDiscoveryCriteria = {
  prompt: '',
  diet: null,
  restrictions: [],
  styles: [],
  effort: null,
  mealTimes: [],
};

type Options = {
  onSubmit: (criteria: RecipeDiscoveryCriteria) => void;
  onDirtyChange: (dirty: boolean) => void;
};

export function useRecipeDiscoveryCriteriaForm({
  onSubmit,
  onDirtyChange,
}: Options) {
  const form = useAppForm({
    defaultValues: defaultRecipeDiscoveryCriteria,
    onSubmit: ({ value }) => onSubmit(value),
  });
  const isDirty = useStore(form.store, (state) => state.isDirty);

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  return form;
}

export type RecipeDiscoveryForm = ReturnType<
  typeof useRecipeDiscoveryCriteriaForm
>;
