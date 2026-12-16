import z from 'zod'
import { MEAL_TIME } from '../../../constants.ts'
import { recipeGenerationCriteriaSchema } from './recipe_generation_criteria.schema.ts'

export const recipeNameRequestSchema = recipeGenerationCriteriaSchema.extend({
  requiredMealTimeSlug: z.enum(MEAL_TIME),
})

export type RecipeNameRequest = z.output<typeof recipeNameRequestSchema>
