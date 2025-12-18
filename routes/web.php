<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\Admin\UserController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $instances = [
            [
                'id' => 1,
                'name' => 'Production Workflow',
                'status' => 'running',
                'url' => 'https://n8n.example.com/1',
                'created_at' => now()->subDays(5)->toDateTimeString(),
            ],
            [
                'id' => 2,
                'name' => 'Marketing Automation',
                'status' => 'stopped',
                'url' => 'https://n8n.example.com/2',
                'created_at' => now()->subDays(2)->toDateTimeString(),
            ],
            [
                'id' => 3,
                'name' => 'Data Sync',
                'status' => 'running',
                'url' => 'https://n8n.example.com/3',
                'created_at' => now()->subDay()->toDateTimeString(),
            ],
        ];

        return Inertia::render('dashboard', [
            'balance' => (float) Auth::user()->balance,
            'instances' => $instances,
            'adminWhatsapp' => config('services.admin.whatsapp'),
        ]);
    })->name('dashboard');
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
