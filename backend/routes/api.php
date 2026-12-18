<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

// Everything the Next.js site shows, in one language: /api/site/az, /api/site/en, /api/site/ru
Route::get('/site/{locale}', [SiteController::class, 'show'])->name('api.site');

// Contact form
Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:5,1')->name('api.contact');
