<?php

namespace App\Http\Controllers;

use App\Models\Instance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

class InstanceController extends Controller
{
    const PLANS = [
        'lite' => [
            'name' => 'Lite',
            'cpu' => 0.5,
            'memory' => 512,
            'storage' => 10,
            'price' => 50000,
            'description' => 'Cocok untuk testing dan aplikasi kecil.'
        ],
        'standard' => [
            'name' => 'Standard',
            'cpu' => 1.0,
            'memory' => 1024,
            'storage' => 20,
            'price' => 100000,
            'description' => 'Performa stabil untuk aplikasi produksi menengah.'
        ],
        'pro' => [
            'name' => 'Pro',
            'cpu' => 2.0,
            'memory' => 2048,
            'storage' => 40,
            'price' => 200000,
            'description' => 'Performa tinggi untuk beban kerja berat.'
        ],
    ];

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'plan' => 'required|string|in:lite,standard,pro',
        ]);

        $planKey = $request->plan;
        $plan = self::PLANS[$planKey];
        $user = Auth::user();
        $cost = $plan['price'];

        if ($user->balance < $cost) {
            return back()->withErrors(['error' => "Saldo tidak cukup. Minimal saldo Rp " . number_format($cost, 0, ',', '.') . " untuk membuat instance plan {$plan['name']}."]);
        }

        $response = Http::post(config('services.infra.url') . '/api/instances', [
            'user_id' => (int) $user->id,
            'cpu' => $plan['cpu'],
            'memory' => $plan['memory'],
            'storage' => $plan['storage'],
        ]);

        if ($response->failed()) {
            return back()->withErrors(['error' => 'Failed to create instance in infrastructure.']);
        }

        $data = $response->json();

        $instance = $user->instances()->create([
            'name' => $request->name,
            'plan' => $planKey,
            'cpu' => $plan['cpu'],
            'memory' => $plan['memory'],
            'storage' => $plan['storage'],
            'status' => $data['status'] ?? 'creating',
            'url' => $data['url'],
            'external_id' => $data['instanceId'],
        ]);

        // Deduct balance
        $user->decrement('balance', $cost);

        return back()->with('success', "Instance {$plan['name']} created successfully. Saldo berkurang Rp " . number_format($cost, 0, ',', '.') . ".");
    }

    public function stop(Instance $instance)
    {
        $this->authorizeAction($instance);

        $response = Http::post(config('services.infra.url') . "/api/instances/{$instance->external_id}/stop");

        if ($response->successful()) {
            $instance->update(['status' => 'stopped']);
            return back()->with('success', 'Instance stopped successfully.');
        }

        return back()->withErrors(['error' => 'Failed to stop instance.']);
    }

    public function start(Instance $instance)
    {
        $this->authorizeAction($instance);

        $response = Http::post(config('services.infra.url') . "/api/instances/{$instance->external_id}/start");

        if ($response->successful()) {
            $instance->update(['status' => 'running']);
            return back()->with('success', 'Instance started successfully.');
        }

        return back()->withErrors(['error' => 'Failed to start instance.']);
    }

    public function restart(Instance $instance)
    {
        $this->authorizeAction($instance);

        $response = Http::post(config('services.infra.url') . "/api/instances/{$instance->external_id}/restart");

        if ($response->successful()) {
            $instance->update(['status' => 'running']);
            return back()->with('success', 'Instance restarted successfully.');
        }

        return back()->withErrors(['error' => 'Failed to restart instance.']);
    }

    public function destroy(Instance $instance)
    {
        $this->authorizeAction($instance);

        $response = Http::delete(config('services.infra.url') . "/api/instances/{$instance->external_id}");

        if ($response->successful()) {
            $instance->delete();
            return back()->with('success', 'Instance deleted successfully.');
        }

        return back()->withErrors(['error' => 'Failed to delete instance.']);
    }

    public function stats(Instance $instance)
    {
        $this->authorizeAction($instance);

        $response = Http::get(config('services.infra.url') . "/api/instances/{$instance->external_id}/stats");

        if ($response->successful()) {
            return response()->json($response->json());
        }

        return response()->json([
            'cpu_percentage' => 0,
            'memory_usage' => 0,
            'memory_limit' => $instance->memory * 1024 * 1024,
            'memory_percentage' => 0,
            'online' => false,
        ], 500);
    }

    protected function authorizeAction(Instance $instance)
    {
        if ($instance->user_id !== Auth::id()) {
            abort(403);
        }
    }
}
