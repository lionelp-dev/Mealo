<?php

namespace App\Actions\Recipes;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

/**
 * @phpstan-type RecipesGenerated array{recipes: list<array<string, mixed>>}
 * @phpstan-type RecipesGenerationState array{status: 'queued'|'processing'|'completed'|'failed', pool?: RecipesGenerated, error?: string}
 */
final class RecipesGenerationJobState
{
    private const EXPIRES_AFTER_MINUTES = 30;

    /**
     * @return RecipesGenerationState|null
     */
    public function forUser(string $recipesGenerationId, int $userId): ?array
    {
        $recipesGenerationState = Cache::get($this->cacheKey($recipesGenerationId));

        if (! is_array($recipesGenerationState) || ($recipesGenerationState['user_id'] ?? null) !== $userId) {
            return null;
        }

        unset($recipesGenerationState['user_id']);

        /** @var RecipesGenerationState $recipesGenerationState */
        return $recipesGenerationState;
    }

    public function queue(int $userId): string
    {
        $recipesGenerationId = (string) Str::uuid();

        $this->put($recipesGenerationId, $userId, [
            'status' => 'queued',
        ]);

        return $recipesGenerationId;
    }

    public function markProcessing(string $recipesGenerationId, int $userId): void
    {
        $this->put($recipesGenerationId, $userId, [
            'status' => 'processing',
        ]);
    }

    /**
     * @param  RecipesGenerated  $recipesGenerated
     */
    public function complete(string $recipesGenerationId, int $userId, array $recipesGenerated): void
    {
        $this->put($recipesGenerationId, $userId, [
            'status' => 'completed',
            'pool' => $recipesGenerated,
        ]);
    }

    public function fail(string $recipesGenerationId, int $userId): void
    {
        $this->put($recipesGenerationId, $userId, [
            'status' => 'failed',
            'error' => 'La génération des recettes a échoué. Réessayez dans quelques instants.',
        ]);
    }

    /**
     * @param  RecipesGenerationState  $recipesGenerationState
     */
    private function put(string $recipesGenerationId, int $userId, array $recipesGenerationState): void
    {
        Cache::put(
            $this->cacheKey($recipesGenerationId),
            ['user_id' => $userId, ...$recipesGenerationState],
            now()->addMinutes(self::EXPIRES_AFTER_MINUTES),
        );
    }

    private function cacheKey(string $recipesGenerationId): string
    {
        return "recipes-generation:{$recipesGenerationId}";
    }
}
