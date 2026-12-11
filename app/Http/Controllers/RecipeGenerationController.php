<?php

namespace App\Http\Controllers;

use App\Actions\Recipes\RecipeAIGenerationAction;
use App\Actions\Recipes\RecipeDiscoveryJobState;
use App\Actions\Recipes\RecipeImageAIGenerationAction;
use App\Actions\Recipes\RecipeStoreAction;
use App\Data\Requests\Recipe\RecipeAIGeneratedStoreRequestData;
use App\Data\Requests\Recipe\RecipeAIGenerationRequestData;
use App\Data\Requests\Recipe\RecipeDiscoveryRequestData;
use App\Data\Requests\Recipe\RecipeImageAIGenerationRequestData;
use App\Http\Controllers\Concerns\HasAuthenticatedUser;
use App\Jobs\RecipeDiscoveryJob;
use App\Messages\Recipe\RecipeGenerationFailedMessage;
use App\Messages\Recipe\RecipeImageGeneratedMessage;
use App\Messages\Recipe\RecipeImageGenerationFailedMessage;
use App\Messages\Recipe\RecipePrefilledMessage;
use App\Models\Recipe;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class RecipeGenerationController extends Controller
{
    use HasAuthenticatedUser;

    public function generateRecipePreview(
        RecipeAIGenerationRequestData $recipeAIGenerationRequestData,
        RecipeAIGenerationAction $recipeAIGenerationAction,
    ): Response|RedirectResponse {
        try {
            Gate::authorize('create', Recipe::class);

            $recipes = $recipeAIGenerationAction->execute(
                $this->makeRecipeAIGenerationRequest($recipeAIGenerationRequestData, null, 1),
                false,
            );

            $recipe = $recipes[0] ?? throw new \Exception('No recipe generated from AI response.');

            session()->flash('success', RecipePrefilledMessage::message());

            return Inertia::render('recipe/create', [
                'generated_recipe' => $recipe,
            ]);
        } catch (\Exception) {
            return back()->with('error', RecipeGenerationFailedMessage::message());
        }
    }

    public function generateRecipes(
        RecipeDiscoveryRequestData $recipeDiscoveryRequestData,
        RecipeDiscoveryJobState $recipeDiscoveryJobState,
    ): Response|RedirectResponse {
        try {
            Gate::authorize('create', Recipe::class);

            $user = $this->authenticatedUser();
            $discoveryId = $recipeDiscoveryJobState->queue($user->id);

            RecipeDiscoveryJob::dispatch(
                $discoveryId,
                $user->id,
                $recipeDiscoveryRequestData,
            )->onQueue(RecipeDiscoveryJob::QUEUE);

            return Inertia::render('recipe/index', [
                'discovery_job' => [
                    'id' => $discoveryId,
                    'status' => 'queued',
                ],
            ]);
        } catch (\Exception $exception) {
            return back()->with('error', RecipeGenerationFailedMessage::message());
        }
    }

    public function getGenerationStatus(
        string $generationId,
        RecipeDiscoveryJobState $recipeDiscoveryJobState,
    ): JsonResponse {
        Gate::authorize('create', Recipe::class);

        $state = $recipeDiscoveryJobState->forUser($generationId, $this->authenticatedUser()->id);

        abort_unless($state !== null, 404);

        return response()->json($state);
    }

    public function saveGeneratedRecipe(
        RecipeAIGeneratedStoreRequestData $recipeAIGeneratedStoreRequestData,
        RecipeStoreAction $recipeStoreAction,
    ): Response|RedirectResponse {
        try {
            Gate::authorize('create', Recipe::class);

            $recipe = $recipeStoreAction->execute(
                $this->authenticatedUser(),
                $recipeAIGeneratedStoreRequestData,
            );

            return to_route('recipes.index', ['recipe' => $recipe->id], 303);
        } catch (\Exception $exception) {
            return back()->with('error', RecipeGenerationFailedMessage::message());
        }
    }

    private function makeRecipeAIGenerationRequest(
        RecipeAIGenerationRequestData $requestData,
        ?string $mealTimeSlug,
        int $count,
    ): RecipeAIGenerationRequestData {
        return RecipeAIGenerationRequestData::validateAndCreate([
            'prompt' => $requestData->prompt,
            'message' => $requestData->message,
            'context' => [
                'meal_time' => $mealTimeSlug,
                'count' => $count,
            ],
            'image_generation' => $requestData->image_generation,
        ]);
    }

    public function generateRecipeImage(
        RecipeImageAIGenerationRequestData $recipeImageAIGenerationRequestData,
        RecipeImageAIGenerationAction $recipeImageAIGenerationAction,
        Request $request,
    ): Response|RedirectResponse {
        try {
            Gate::authorize('create', Recipe::class);

            $prompt = $recipeImageAIGenerationRequestData->name.'with'.json_encode($recipeImageAIGenerationRequestData->ingredients);
            $base64Image = $recipeImageAIGenerationAction->execute($prompt);

            session()->flash('success', RecipeImageGeneratedMessage::message());

            $component = in_array($request->header('X-Inertia-Partial-Component'), ['recipe/create', 'recipe/edit'], true)
                ? $request->header('X-Inertia-Partial-Component')
                : 'recipe/create';

            return Inertia::render($component, [
                'generated_image_data_url' => $base64Image,
            ]);
        } catch (\Exception) {
            return back()->with('error', RecipeImageGenerationFailedMessage::message());
        }
    }
}
