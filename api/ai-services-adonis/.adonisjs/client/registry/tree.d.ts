/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  recipes: {
    generate: typeof routes['recipes.generate']
  }
}
