<?php

use App\Http\Controllers\DemoController;
use Illuminate\Support\Facades\Route;

Route::get('/demo/{token}', [DemoController::class, 'enter'])
    ->middleware('throttle:5,1')
    ->name('demo.enter');

Route::get('/demo/session/{demoToken}', [DemoController::class, 'reconnect'])
    ->middleware('throttle:10,1')
    ->name('demo.reconnect');
