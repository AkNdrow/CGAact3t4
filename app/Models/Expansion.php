<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Expansion extends Model
{
    /** @use HasFactory<\Database\Factories\ExpansionFactory> */
    use HasFactory;

    protected $fillable = ['name', 'release_year'];

    public function civilizations(): HasMany
    {
        return $this->hasMany(Civilization::class);
    }
}
