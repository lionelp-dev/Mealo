<?php

use App\Http\Controllers\PlannedMealController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('meal-planning', PlannedMealController::class)
        ->parameters(['meal-planning' => 'planned_meal'])
        ->except(['destroy']);
    Route::delete('meal-planning', [PlannedMealController::class, 'destroy'])->name('meal-planning.destroy');
    Route::post('meal-planning/generate', [PlannedMealController::class, 'generatePlan'])->name('meal-planning.generate');
});
