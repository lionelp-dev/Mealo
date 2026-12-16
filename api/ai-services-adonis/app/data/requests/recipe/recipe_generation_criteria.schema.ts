import z from 'zod'

const nullableText = z
  .string()
  .trim()
  .nullish()
  .transform((value) => value || null)

export const recipeGenerationCriteriaSchema = z.object({
  prompt: nullableText,
  diet: nullableText,
  styles: z
    .array(z.string().trim().min(1))
    .max(6)
    .default([])
    .transform((values) => [...new Set(values)]),
  effort: nullableText,
})

export type RecipeGenerationCriteria = z.output<typeof recipeGenerationCriteriaSchema>
