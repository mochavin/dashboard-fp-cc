<?php

namespace App\Http\Controllers;

use App\Models\Instance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;

class InstanceController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $user = Auth::user();
        $cost = 50000;

        if ($user->balance < $cost) {
            return back()->withErrors(['error' => 'Saldo tidak cukup. Minimal saldo Rp 50.000 untuk membuat instance baru.']);
        }

        $response = Http::post(config('services.infra.url') . '/api/instances', [
            'user_id' => (int) $user->id,
            'cpu' => 0.5,
            'memory' => 512,
            'storage' => 1,
        ]);

        if ($response->failed()) {
            return back()->withErrors(['error' => 'Failed to create instance in infrastructure.']);
        }

        $data = $response->json();

        $instance = $user->instances()->create([
            'name' => $request->name,
            'status' => $data['status'] ?? 'creating',
            'url' => $data['url'],
            'external_id' => $data['instanceId'],
        ]);

        // Deduct balance
        $user->decrement('balance', $cost);

        return back()->with('success', 'Instance created successfully. Saldo berkurang Rp 50.000.');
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

    protected function authorizeAction(Instance $instance)
    {
        if ($instance->user_id !== Auth::id()) {
            abort(403);
        }
    }
}
