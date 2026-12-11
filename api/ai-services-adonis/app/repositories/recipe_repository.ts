export abstract class RecipeRepository {
  validateUserId?(userId?: number): void

  static normalizeRecipeName(name: string): string {
    return name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr-FR')
  }

  async findExistingRecipeNames(names: string[], userId?: number): Promise<string[]> {
    if (names.length === 0) return []

    const requestedNames = new Set(names.map(RecipeRepository.normalizeRecipeName))
    const recipes = await this.fetchRecipeNameRows(userId)

    return recipes
      .map((recipe) => recipe.name)
      .filter((name) => requestedNames.has(RecipeRepository.normalizeRecipeName(name)))
  }

  protected abstract fetchRecipeNameRows(userId?: number): Promise<{ name: string }[]>
}
