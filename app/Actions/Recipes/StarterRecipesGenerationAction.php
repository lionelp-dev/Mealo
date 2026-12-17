<?php

namespace App\Actions\Recipes;

use App\Clients\Ai\StarterRecipesClient;
use App\Data\Requests\Recipe\RecipeAIGeneratedStoreRequestData;
use App\Data\Requests\Recipe\StarterRecipesRequestData;
use Illuminate\Support\Arr;
use UnexpectedValueException;

class StarterRecipesGenerationAction
{
    public function __construct(private readonly StarterRecipesClient $client) {}

    /**
     * @return list<RecipeAIGeneratedStoreRequestData>
     */
    public function execute(StarterRecipesRequestData $starterRecipesRequestData, bool $generateImages = false): array
    {
        $response = $this->client->generate($starterRecipesRequestData->aiPayload($generateImages));

        $starterRecipesGenerated = [];

        foreach (Arr::array($response, 'recipes') as $recipe) {
            if (! is_array($recipe)) {
                throw new UnexpectedValueException('Expected a recipe object.');
            }

            $starterRecipesGenerated[] = RecipeAIGeneratedStoreRequestData::validateAndCreate($recipe);
        }

        return $starterRecipesGenerated;
    }
}
