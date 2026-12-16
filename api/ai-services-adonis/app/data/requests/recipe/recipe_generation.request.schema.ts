import { MEAL_TIME } from '../../../constants.ts'
import { recipeGenerationCriteriaSchema } from './recipe_generation_criteria.schema.ts'
import z from 'zod'

export const recipeGenerationRequestSchema = recipeGenerationCriteriaSchema
  .extend({
    user_id: z.number().int().positive().optional(),
    selected_meal_times: z
      .array(z.enum(MEAL_TIME))
      .max(4)
      .default([])
      .transform((values) => [...new Set(values)]),
  })
  .refine(
    ({ prompt, styles, diet, effort }) => {
      // Preserve the original combined limit independently of the model's instructions.
      const preferences = [...styles, diet, effort].filter(Boolean)
      const text = [prompt, preferences.length && `Préférences : ${preferences.join(', ')}.`]
        .filter(Boolean)
        .join('\n\n')
      return !text || (text.length >= 3 && text.length <= 5000)
    },
    {
      path: ['prompt'],
      message: 'La demande doit contenir entre 3 et 5 000 caractères, préférences comprises.',
    }
  )
  .transform(({ user_id, selected_meal_times, ...criteria }) => ({
    ...criteria,
    userId: user_id,
    selectedMealTimes: selected_meal_times,
  }))

export type RecipeGenerationRequest = z.output<typeof recipeGenerationRequestSchema>
