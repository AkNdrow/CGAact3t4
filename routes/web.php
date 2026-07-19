<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\CivilizationController;

Route::get('/', function () {
    return redirect()->route('civilizations.index');
})->name('home');

Route::resource('civilizations', CivilizationController::class);

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
