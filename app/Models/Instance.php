<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Instance extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'plan',
        'cpu',
        'memory',
        'storage',
        'status',
        'url',
        'external_id',
    ];

    protected $casts = [
        'cpu' => 'float',
        'memory' => 'integer',
        'storage' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
