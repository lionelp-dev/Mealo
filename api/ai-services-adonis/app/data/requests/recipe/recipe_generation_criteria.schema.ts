import z from 'zod'

const diets = ['vegetarian', 'vegan'] as const
const restrictions = ['gluten_free', 'dairy_free'] as const

export function normalizeLegacyDiet(input: unknown) {
  if (!input || typeof input !== 'object' || !('diet' in input)) return input
  switch (input.diet) {
    case 'Végétarien':
      return { ...input, diet: 'vegetarian' }
    case 'Végan':
      return { ...input, diet: 'vegan' }
    case 'Sans gluten':
    case 'Sans produits laitiers':
      if ('restrictions' in input) return input
      return {
        ...input,
        diet: null,
        restrictions: [input.diet === 'Sans gluten' ? 'gluten_free' : 'dairy_free'],
      }
    default:
      return input
  }
}

const nullableText = z
  .string()
  .trim()
  .nullish()
  .transform((value) => value || null)

export const recipeGenerationCriteriaSchema = z.object({
  prompt: nullableText,
  diet: z.enum(diets).nullable().default(null),
  restrictions: z
    .array(z.enum(restrictions))
    .max(restrictions.length)
    .refine((values) => new Set(values).size === values.length, 'Restrictions en double')
    .default([]),
  styles: z
    .array(z.string().trim().min(1))
    .max(6)
    .default([])
    .transform((values) => [...new Set(values)]),
  effort: nullableText,
})

export type RecipeGenerationCriteria = z.output<typeof recipeGenerationCriteriaSchema>
