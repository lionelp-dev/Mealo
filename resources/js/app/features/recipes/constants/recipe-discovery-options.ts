import {
  Pizza,
  Soup,
  Leaf,
  Flame,
  Salad,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

type RecipeDiscoveryOption = {
  value: string;
  translationKey: `recipes.discovery.${string}`;
};

export const recipeDiscoveryDietOptions = [
  { value: 'vegetarian', translationKey: 'recipes.discovery.diets.vegetarian' },
  { value: 'vegan', translationKey: 'recipes.discovery.diets.vegan' },
] as const satisfies readonly RecipeDiscoveryOption[];

export const recipeDiscoveryRestrictionOptions = [
  {
    value: 'gluten_free',
    translationKey: 'recipes.discovery.diets.glutenFree',
  },
  {
    value: 'dairy_free',
    translationKey: 'recipes.discovery.diets.dairyFree',
  },
] as const satisfies readonly RecipeDiscoveryOption[];

export const recipeDiscoveryEffortOptions = [
  {
    value: 'Rapide et simple',
    translationKey: 'recipes.discovery.efforts.quick',
  },
  {
    value: 'Sans cuisson',
    translationKey: 'recipes.discovery.efforts.noCooking',
  },
  { value: 'À mijoter', translationKey: 'recipes.discovery.efforts.simmer' },
] as const satisfies readonly RecipeDiscoveryOption[];

export const recipeDiscoveryInspirationOptions = [
  {
    value: 'Gourmand',
    translationKey: 'recipes.discovery.styles.gourmet',
    icon: Pizza,
    className: 'bg-[#fbf1e5] text-[#b65b16]',
  },
  {
    value: 'Réconfortant',
    translationKey: 'recipes.discovery.styles.comfort',
    icon: Soup,
    className: 'bg-[#f7ebe6] text-[#a65243]',
  },
  {
    value: 'Frais et léger',
    translationKey: 'recipes.discovery.styles.fresh',
    icon: Leaf,
    className: 'bg-[#e9f4ee] text-[#287848]',
  },
  {
    value: 'Épicé',
    translationKey: 'recipes.discovery.styles.spicy',
    icon: Flame,
    className: 'bg-[#fae8df] text-[#c94d32]',
  },
  {
    value: 'Équilibré',
    translationKey: 'recipes.discovery.styles.balanced',
    icon: Salad,
    className: 'bg-[#f1f5e4] text-[#5b7d20]',
  },
  {
    value: 'Original',
    translationKey: 'recipes.discovery.styles.original',
    icon: Sparkles,
    className: 'bg-[#f0eafa] text-[#7746b6]',
  },
] as const satisfies readonly (RecipeDiscoveryOption & {
  icon: LucideIcon;
  className: string;
})[];
