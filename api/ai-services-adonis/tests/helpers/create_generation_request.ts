import type { ApiClient } from '@japa/api-client'

export const TEST_AI_SERVICE_TOKEN = 'test-service-token'

export function createGenerationRequest(client: ApiClient, userId: number) {
  return client
    .post('/recipes/generate')
    .header('Authorization', `Bearer ${TEST_AI_SERVICE_TOKEN}`)
    .json({ user_id: userId, prompt: 'Une recette de pâtes' })
}
