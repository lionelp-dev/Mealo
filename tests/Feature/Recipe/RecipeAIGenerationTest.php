<?php

namespace Tests\Feature\Recipe;

use App\Actions\Recipes\RecipeAIGenerationAction;
use App\Data\Requests\Recipe\RecipeAIGeneratedStoreRequestData;
use App\Messages\Recipe\RecipePrefilledMessage;
use App\Models\IngredientCategory;
use App\Models\MealTime;
use Illuminate\Support\Facades\Queue;
use Inertia\Testing\AssertableInertia as Assert;

describe('RecipeAIGenerationTest', function () {
    beforeEach(fn () => Queue::fake());

    test('generates a recipe preview without queueing or generating an image', function () {
        /** @var \Tests\TestCase $this */
        $mealTime = MealTime::query()->orderBy('id')->firstOrFail();
        $category = IngredientCategory::query()->orderBy('id')->firstOrFail();
        $generatedRecipe = RecipeAIGeneratedStoreRequestData::validateAndCreate([
            'name' => 'Poulet citron romarin',
            'description' => 'Un plat familial au four.',
            'serving_size' => 4,
            'preparation_time' => 15,
            'cooking_time' => 45,
            'meal_times' => [
                ['id' => $mealTime->id, 'slug' => $mealTime->slug],
            ],
            'ingredients' => [
                [
                    'name' => 'Poulet',
                    'quantity' => 1,
                    'unit' => 'piece',
                    'category_id' => $category->id,
                ],
            ],
            'steps' => [
                ['order' => 1, 'description' => 'Cuire au four.'],
            ],
            'tags' => [
                ['name' => 'four'],
            ],
            'image' => null,
            'image_data_url' => 'data:image/png;base64,ignored',
        ]);

        $this->mock(RecipeAIGenerationAction::class)
            ->shouldReceive('execute')
            ->once()
            ->withArgs(fn ($requestData, bool $generateImages): bool => $generateImages === false
                && $requestData->prompt === 'Poulet citron romarin pour quatre personnes'
                && $requestData->context['count'] === 1
                && $requestData->context['meal_time'] === null
            )
            ->andReturn([$generatedRecipe]);

        $this->actingAs($this->user)
            ->post(route('recipes.generate-preview'), [
                'prompt' => 'Poulet citron romarin pour quatre personnes',
                'context' => [
                    'meal_time' => null,
                    'meal_times' => [],
                    'count' => 1,
                ],
                'image_generation' => false,
            ])
            ->assertInertia(fn (Assert $page) => $page
                ->component('recipe/create')
                ->where('generated_recipe.name', 'Poulet citron romarin')
                ->where('generated_recipe.image_data_url', 'data:image/png;base64,ignored')
                ->where('flash.success', RecipePrefilledMessage::message())
            );

        Queue::assertNothingPushed();
    });

    test('removed generation endpoint is unavailable', function () {
        $this->actingAs($this->user)->post('/recipes/ai-generation')->assertStatus(405);
    });
    test('generation endpoints require authentication', function () {
        $this->post(route('recipes.generate-preview'))->assertRedirect(route('login'));
        $this->post(route('recipes.generate'))->assertRedirect(route('login'));
        $this->get(route('recipes.generation.status', '00000000-0000-4000-8000-000000000000'))->assertRedirect(route('login'));
        $this->post(route('recipes.generated.store'))->assertRedirect(route('login'));
        $this->post(route('recipes.generate-image'))->assertRedirect(route('login'));
    });
});
