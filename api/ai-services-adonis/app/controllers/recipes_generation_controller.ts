import { recipeGenerationRequestSchema } from '../data/requests/recipe/recipe_generation.request.schema.ts'
import { RecipeGenerationBase } from '../use_cases/recipe_generation_base_use_case.ts'
import env from '#start/env'
import { inject } from '@adonisjs/core'
import type { HttpContext } from '@adonisjs/core/http'
import z from 'zod'

@inject()
export default class RecipesGenerationController {
  constructor(private readonly recipeGeneration: RecipeGenerationBase) {}

  async generate({ request, response }: HttpContext) {
    const parsed = recipeGenerationRequestSchema.safeParse(request.all())

    if (!parsed.success) {
      return response.status(422).send({ errors: z.flattenError(parsed.error).fieldErrors })
    }

    if (env.get('RECIPE_GENERATION_MODE') === 'generate' && parsed.data.userId === undefined) {
      return response
        .status(422)
        .send({ errors: { user_id: ['user_id est requis en mode generate.'] } })
    }

    return this.recipeGeneration.execute(parsed.data)
  }
}
