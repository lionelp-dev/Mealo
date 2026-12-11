import z from 'zod';

export const RECIPE_GENERATION_COUNT_OPTIONS = [1, 3, 5, 10] as const;

export const recipeAIGenerateRequestSchema = z.object({
  prompt: z
    .string()
    .max(5000)
    .refine((value) => value === '' || value.length >= 5, {
      message: 'recipes.prefill.validation.tooShort',
    }),
  context: z.object({
    meal_time: z.string().max(50).nullable(),
    meal_times: z.array(z.string().max(50)).max(10),
    count: z
      .number()
      .refine(
        (value) =>
          RECIPE_GENERATION_COUNT_OPTIONS.includes(value as 1 | 3 | 5 | 10),
        { message: 'Invalid recipe count' },
      ),
  }),
  image_generation: z.boolean(),
});

export type RecipeAIGenerateRequest = z.infer<
  typeof recipeAIGenerateRequestSchema
>;
