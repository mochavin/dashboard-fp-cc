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

        // Simulate external API call
        // $response = Http::withHeaders([
        //     'Authorization' => 'Bearer ' . config('services.n8n.api_key'),
        // ])->post(config('services.n8n.api_url') . '/instances', [
        //     'name' => $request->name,
        //     'user_id' => Auth::id(),
        // ]);

        // For now, we'll just create it locally with a dummy URL
        $instance = Auth::user()->instances()->create([
            'name' => $request->name,
            'status' => 'running',
            'url' => 'https://n8n.example.com/' . strtolower(str_replace(' ', '-', $request->name)),
            'external_id' => 'ext_' . uniqid(),
        ]);

        return back()->with('success', 'Instance created successfully.');
    }

    public function stop(Instance $instance)
    {
        $this->authorizeAction($instance);

        // Simulate external API call
        // Http::withHeaders([...])->post(config('services.n8n.api_url') . "/instances/{$instance->external_id}/stop");

        $instance->update(['status' => 'stopped']);

        return back()->with('success', 'Instance stopped successfully.');
    }

    public function start(Instance $instance)
    {
        $this->authorizeAction($instance);

        // Simulate external API call
        // Http::withHeaders([...])->post(config('services.n8n.api_url') . "/instances/{$instance->external_id}/start");

        $instance->update(['status' => 'running']);

        return back()->with('success', 'Instance started successfully.');
    }

    public function destroy(Instance $instance)
    {
        $this->authorizeAction($instance);

        // Simulate external API call
        // Http::withHeaders([...])->delete(config('services.n8n.api_url') . "/instances/{$instance->external_id}");

        $instance->delete();

        return back()->with('success', 'Instance deleted successfully.');
    }

    protected function authorizeAction(Instance $instance)
    {
        if ($instance->user_id !== Auth::id()) {
            abort(403);
        }
    }
}
