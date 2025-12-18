<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Instance extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'status',
        'url',
        'external_id',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
