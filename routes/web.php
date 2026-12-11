<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('landing/index');
})->name('home');

require __DIR__.'/demo.php';

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return to_route('meal-planning.index');
    })->name('dashboard');
});

require __DIR__.'/recipes.php';
require __DIR__.'/meal-planning.php';
require __DIR__.'/shopping-lists.php';
require __DIR__.'/workspaces.php';
require __DIR__.'/workspace-invitations.php';
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
require __DIR__.'/admin.php';
