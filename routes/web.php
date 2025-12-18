<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Laravel\Fortify\Features;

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
        ]);
    })->name('dashboard');
});

require __DIR__.'/settings.php';
