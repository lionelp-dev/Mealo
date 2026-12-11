import { MEAL_TIME, type MealTime } from '../constants.ts'
import { RecipeGenerationBase } from '../use_cases/recipe_generation_base_use_case.ts'
import env from '#start/env'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
import z from 'zod'

const mealTimeSchema = z.enum(MEAL_TIME) satisfies z.ZodType<MealTime>

const recipesGenerationRequestSchema = z.object({
  user_id: z.number().int().positive().optional(),
  prompt: z.string().trim().min(3).max(5000),
  selected_meal_times: z.array(mealTimeSchema).max(4).default([]),
})

@inject()
export default class RecipesGenerationController {
  constructor(private readonly recipeGeneration: RecipeGenerationBase) {}

  async generate({ request, response }: HttpContext) {
    const parsed = recipesGenerationRequestSchema.safeParse(request.all())

    if (!parsed.success) {
      return response.status(422).send({ errors: z.flattenError(parsed.error).fieldErrors })
    }

    if (env.get('RECIPE_GENERATION_MODE') === 'generate' && parsed.data.user_id === undefined) {
      return response
        .status(422)
        .send({ errors: { user_id: ['user_id est requis en mode generate.'] } })
    }

    return this.recipeGeneration.execute({
      userId: parsed.data.user_id,
      prompt: parsed.data.prompt,
    })
  }
}
