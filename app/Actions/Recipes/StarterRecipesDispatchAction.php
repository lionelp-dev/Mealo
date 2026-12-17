<?php

namespace App\Actions\Recipes;

use App\Data\Requests\Recipe\StarterRecipesRequestData;
use App\Jobs\StarterRecipesGenerationJob;
use App\Models\MealTime;
use App\Models\User;
use Illuminate\Support\Facades\Bus;

class StarterRecipesDispatchAction
{
    public const RECIPES_PER_MEAL_TIME = 10;

    public function execute(
        User $user,
        int $recipesPerMealTime = self::RECIPES_PER_MEAL_TIME,
        bool $imageGeneration = true,
    ): void {
        $mealTimes = MealTime::query()->orderBy('id')->get(['slug']);

        if ($mealTimes->isEmpty()) {
            return;
        }

        $jobs = $mealTimes->map(
            fn (MealTime $mealTime): StarterRecipesGenerationJob => new StarterRecipesGenerationJob(
                $user->id,
                StarterRecipesRequestData::validateAndCreate([
                    'message' => [
                        'role' => 'user',
                        'content' => StarterRecipesRequestData::DEFAULT_MESSAGE_CONTENT,
                    ],
                    'context' => [
                        'meal_time' => $mealTime->slug,
                        'count' => $recipesPerMealTime,
                    ],
                    'image_generation' => $imageGeneration,
                ]),
            )->onQueue(StarterRecipesGenerationJob::QUEUE),
        )->all();

        Bus::chain($jobs)
            ->onQueue(StarterRecipesGenerationJob::QUEUE)
            ->dispatch();
    }
}
