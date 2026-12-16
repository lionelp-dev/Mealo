import type { RecipeGenerationRequest } from '../data/requests/recipe/recipe_generation.request.schema.ts'
import type { RecipeNameRequest } from '../data/requests/recipe/recipe_name_generation.request.schema.ts'
import { RECIPE_GENERATION_BATCH_SIZE, RECIPE_METADATA } from '../constants.ts'
import type { MealTime } from '../constants.ts'

export class RecipeNameRequestFactory {
  create({
    prompt,
    diet,
    restrictions,
    styles,
    effort,
    selectedMealTimes,
  }: RecipeGenerationRequest): RecipeNameRequest[] {
    return Array.from({ length: RECIPE_GENERATION_BATCH_SIZE }, (_, index) => ({
      prompt,
      diet,
      restrictions,
      styles,
      effort,
      requiredMealTimeSlug: this.getMealTimeSlug(index, selectedMealTimes),
    }))
  }

  private getMealTimeSlug(index: number, selectedMealTimes: MealTime[]): MealTime {
    if (selectedMealTimes.length > 0) {
      return selectedMealTimes[index % selectedMealTimes.length]
    }

    const randomMealTime = this.getRandomMealTime()

    if (!randomMealTime) {
      throw new Error('Le catalogue des moments de repas est vide.')
    }

    return randomMealTime
  }

  private getRandomMealTime(): MealTime | undefined {
    const { mealTimes } = RECIPE_METADATA
    const randomIndex = Math.floor(Math.random() * mealTimes.length)

    return mealTimes[randomIndex]?.slug
  }
}
