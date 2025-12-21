<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\InstanceController;

Route::get('/', function () {
    if (Auth::check()) {
        return redirect()->route('dashboard');
    }
    return redirect()->route('login');
})->name('home');

Route::get('terms-of-service', function () {
    return Inertia::render('terms-of-service');
})->name('terms.show');

Route::get('privacy-policy', function () {
    return Inertia::render('privacy-policy');
})->name('policy.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard', [
            'balance' => (float) Auth::user()->balance,
            'instances' => Auth::user()->instances()->latest()->get(),
            'adminWhatsapp' => config('services.admin.whatsapp'),
        ]);
    })->name('dashboard');

    Route::post('instances', [InstanceController::class, 'store'])->name('instances.store');
    Route::post('instances/{instance}/stop', [InstanceController::class, 'stop'])->name('instances.stop');
    Route::post('instances/{instance}/start', [InstanceController::class, 'start'])->name('instances.start');
    Route::post('instances/{instance}/restart', [InstanceController::class, 'restart'])->name('instances.restart');
    Route::get('instances/{instance}/stats', [InstanceController::class, 'stats'])->name('instances.stats');
    Route::delete('instances/{instance}', [InstanceController::class, 'destroy'])->name('instances.destroy');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('users', [UserController::class, 'index'])->name('users.index');
    Route::post('users', [UserController::class, 'store'])->name('users.store');
    Route::patch('users/{user}', [UserController::class, 'update'])->name('users.update');
    Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
    Route::patch('users/{user}/balance', [UserController::class, 'updateBalance'])->name('users.update-balance');
    Route::post('users/{user}/add-balance', [UserController::class, 'addBalance'])->name('users.add-balance');
});

require __DIR__.'/settings.php';
