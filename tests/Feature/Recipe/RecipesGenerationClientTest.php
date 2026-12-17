<?php

namespace Tests\Feature\Recipe;

use App\Actions\Recipes\RecipesGenerationAction;
use App\Data\Requests\Recipe\RecipesGenerationRequestData;
use App\Models\MealTime;
use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;

describe('RecipesGenerationClient', function () {
    test('forwards selected meal times to the generation API', function () {
        /** @var \Tests\TestCase $this */
        $mealTime = MealTime::query()->where('slug', 'breakfast')->firstOrFail();

        config()->set('services.ai.url', 'https://ai.test');
        config()->set('services.ai.token', 'test-token');
        Http::fake([
            'https://ai.test/recipes/generate' => Http::response([
                'recipes' => [],
                'failedRecipeCount' => 0,
            ]),
        ]);
        app(RecipesGenerationAction::class)->execute(
            RecipesGenerationRequestData::validateAndCreate([
                'prompt' => 'Quelque chose de léger',
                'meal_times' => [$mealTime->slug],
            ]),
            $this->user->id,
        );

        Http::assertSent(function (Request $request) use ($mealTime): bool {
            return $request->url() === 'https://ai.test/recipes/generate'
                && $request['user_id'] === $this->user->id
                && $request['prompt'] === 'Quelque chose de léger'
                && $request['selected_meal_times'] === [$mealTime->slug];
        });
    });
});
