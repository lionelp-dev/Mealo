<?php

use App\Http\Controllers\RecipeController;
use App\Http\Controllers\RecipeGenerationController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('recipes', RecipeController::class)->except(['destroy', 'show']);
    Route::delete('recipes', [RecipeController::class, 'destroy'])->name('recipes.destroy');
    Route::get('recipes/{recipe}/image', [RecipeController::class, 'image'])->name('recipes.image');

    Route::post('recipes/generate', [RecipeGenerationController::class, 'generateRecipes'])->name('recipes.generate');
    Route::post('recipes/generate-image', [RecipeGenerationController::class, 'generateRecipeImage'])->name('recipes.generate-image');
    Route::post('recipes/generate-preview', [RecipeGenerationController::class, 'generateRecipePreview'])->name('recipes.generate-preview');
    Route::post('recipes/generated', [RecipeGenerationController::class, 'saveGeneratedRecipe'])->name('recipes.generated.store');
    Route::get('recipes/generations/{generationId}/status', [RecipeGenerationController::class, 'getGenerationStatus'])
        ->whereUuid('generationId')
        ->name('recipes.generation.status');
});
