import type { RecipeNameRequest } from '../../data/requests/recipe/recipe_name_generation.request.schema.ts'
import { recipeCriteriaPrompt, RECIPE_CRITERIA_RULES } from './recipe_criteria.prompt.ts'

export const RECIPE_NAMES_SYSTEM_PROMPT = `Tu es un chef cuisinier. Propose exactement un nom de recette réaliste en français par demande, dans le même ordre.
${RECIPE_CRITERIA_RULES}
Chaque plat doit convenir au moment de repas indiqué pour sa demande.
Varie les plats, les ingrédients principaux, les cuisines et les méthodes de préparation.
Les noms doivent être distincts entre eux et des noms exclus. Évite les variantes presque identiques d’un même plat.`

export function recipeNamesPrompt(requests: RecipeNameRequest[], excludedNames: string[]) {
  const [first] = requests
  if (!first) throw new Error('Aucune demande de nom de recette.')
  // The factory varies only the meal time within a batch.
  const meals = requests.map(
    ({ requiredMealTimeSlug }, index) => `${index + 1}. ${requiredMealTimeSlug}`
  )
  return [
    `Critères communs :\n${recipeCriteriaPrompt(first)}`,
    `Moments de repas obligatoires (${requests.length} recettes) :\n${meals.join('\n')}`,
    `Noms exclus : ${JSON.stringify(excludedNames)}`,
  ].join('\n\n')
}
