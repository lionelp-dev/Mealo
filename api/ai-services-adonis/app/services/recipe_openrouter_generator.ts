import type { RecipeNameResult } from '../data/resources/recipe/recipe_name_result.resource.schema.ts'
import { recipePrompt, recipeSystemPrompt } from '../prompts/recipe/recipe.prompt.ts'
import { TraceExternalCall } from './trace_external_call.ts'
import { createRecipeStoreRequestSchema } from '../data/requests/recipe/recipe_store.request.schema.ts'
import { createOpenRouterTextResponseSchema } from './openrouter_text_response_schema.ts'
import type { RecipeMetadata } from '../contracts/recipe_metadata.ts'
import { RecipeOpenRouterChatModelFactory } from './recipe_openrouter_chat_model_factory.ts'
import { inject } from '@adonisjs/core'

export type RecipeGenerationInput = {
  request: RecipeNameResult
  recipeMetadata: RecipeMetadata
}

@inject()
export class RecipeOpenRouterGenerator {
  constructor(
    private readonly modelFactory: RecipeOpenRouterChatModelFactory,
    private readonly traceExternalCall: TraceExternalCall
  ) {}

  async generate({ request, recipeMetadata }: RecipeGenerationInput) {
    const schema = createRecipeStoreRequestSchema({
      ingredient_categories: recipeMetadata.ingredientCategories,
      meal_times: recipeMetadata.mealTimes,
      expected_name: request.name,
    })
    const response = await this.traceExternalCall.trace({
      service: 'OpenRouter',
      operation: 'recipe',
      execute: () =>
        this.modelFactory
          .create()
          .withStructuredOutput(schema, { method: 'jsonSchema', strict: true, includeRaw: true })
          .invoke([
            { role: 'system', content: recipeSystemPrompt(recipeMetadata) },
            { role: 'user', content: recipePrompt(request) },
          ]),
    })

    return createOpenRouterTextResponseSchema(schema).parse(response)
  }
}
