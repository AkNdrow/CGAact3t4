<?php

namespace App\Models;

use Database\Factories\CivilizationFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Civilization extends Model
{
    /** @use HasFactory<CivilizationFactory> */
    use HasFactory;

    protected $fillable = ['name', 'army_type', 'expansion_id'];

    public function expansion(): BelongsTo
    {
        return $this->belongsTo(Expansion::class);
    }

    public function technologies(): BelongsToMany
    {
        return $this->belongsToMany(Technology::class);
    }
}
