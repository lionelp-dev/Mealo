<?php

namespace Tests\Feature\Recipe;

use App\Actions\Recipes\RecipesGenerationJobState;
use App\Jobs\RecipesGenerationJob;
use App\Models\User;
use Illuminate\Support\Facades\Queue;
use Inertia\Testing\AssertableInertia as Assert;

describe('RecipesGenerationJob', function () {
    beforeEach(fn () => Queue::fake());

    test('queues recipe generation and immediately returns a job identifier', function () {
        /** @var \Tests\TestCase $this */
        $this->actingAs($this->user)
            ->post(route('recipes.generate'), [
                'prompt' => 'Un dîner végétarien rapide',
                'meal_times' => ['diner', 'snack'],
            ])
            ->assertInertia(fn (Assert $page) => $page
                ->component('recipe/index')
                ->where('discovery_job.status', 'queued')
                ->where('discovery_job.id', fn ($id): bool => is_string($id) && $id !== '')
            );

        Queue::assertPushed(
            RecipesGenerationJob::class,
            fn (RecipesGenerationJob $job): bool => $job->userId === $this->user->id
                && $job->recipesGenerationRequestData->prompt === 'Un dîner végétarien rapide'
                && $job->recipesGenerationRequestData->meal_times === ['diner', 'snack']
                && $job->queue === RecipesGenerationJob::QUEUE
        );
    });

    test('returns a queued generation status only to its owner', function () {
        /** @var \Tests\TestCase $this */
        $recipesGenerationJobState = app(RecipesGenerationJobState::class);
        $recipesGenerationId = $recipesGenerationJobState->queue($this->user->id);
        $otherUser = User::factory()->create();

        $this->actingAs($this->user)
            ->getJson(route('recipes.generation.status', $recipesGenerationId))
            ->assertOk()
            ->assertExactJson(['status' => 'queued']);

        $this->actingAs($otherUser)
            ->getJson(route('recipes.generation.status', $recipesGenerationId))
            ->assertNotFound();
    });

    test('stores the generated recipes for polling', function () {
        /** @var \Tests\TestCase $this */
        $recipesGenerationJobState = app(RecipesGenerationJobState::class);
        $recipesGenerationId = $recipesGenerationJobState->queue($this->user->id);
        $recipesGenerated = [
            'recipes' => [],
            'failedRecipeCount' => 10,
        ];

        $recipesGenerationJobState->complete($recipesGenerationId, $this->user->id, $recipesGenerated);

        expect($recipesGenerationJobState->forUser($recipesGenerationId, $this->user->id))->toBe([
            'status' => 'completed',
            'pool' => $recipesGenerated,
        ]);
    });
});
