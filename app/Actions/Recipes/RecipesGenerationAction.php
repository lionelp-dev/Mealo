<?php

namespace App\Actions\Recipes;

use App\Clients\Ai\RecipesGenerationClient;
use App\Data\Requests\Recipe\RecipeAIGeneratedStoreRequestData;
use App\Data\Requests\Recipe\RecipesGenerationRequestData;
use Illuminate\Support\Arr;
use UnexpectedValueException;

/** @phpstan-import-type RecipesGenerated from RecipesGenerationJobState */
final readonly class RecipesGenerationAction
{
    public function __construct(private RecipesGenerationClient $recipesGenerationClient) {}

    /**
     * @return RecipesGenerated
     */
    public function execute(RecipesGenerationRequestData $recipesGenerationRequestData, int $userId): array
    {
        /** @var array<string, mixed> $payload */
        $payload = $recipesGenerationRequestData->toArray();
        $response = $this->recipesGenerationClient->generate([...$payload, 'user_id' => $userId]);
        $recipesGenerated = Arr::array($response, 'recipes');

        if (! array_is_list($recipesGenerated)) {
            throw new UnexpectedValueException('Expected a list of recipes.');
        }

        foreach ($recipesGenerated as $recipe) {
            if (! is_array($recipe)) {
                throw new UnexpectedValueException('Expected a recipe object.');
            }

            RecipeAIGeneratedStoreRequestData::validate($recipe);
        }

        /** @var list<array<string, mixed>> $recipesGenerated */
        return ['recipes' => $recipesGenerated];
    }
}
