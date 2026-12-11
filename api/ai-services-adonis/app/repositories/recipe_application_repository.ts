import db from '@adonisjs/lucid/services/db'
import { RecipeRepository } from './recipe_repository.ts'

export class RecipeApplicationRepository extends RecipeRepository {
  validateUserId(userId?: number): asserts userId is number {
    if (userId === undefined) throw new Error('user_id est requis en mode generate.')
  }

  protected async fetchRecipeNameRows(userId?: number): Promise<{ name: string }[]> {
    this.validateUserId(userId)
    return db.connection('application').from('recipes').where('user_id', userId).select('name')
  }
}
