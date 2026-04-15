<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Artista extends Model
{
    use HasFactory;

    protected $fillable = [
        'nombre',
        'genero',
        'pais_origen',
        'anio_inicio',
        'bio',
    ];

    public function canciones(): HasMany
    {
        return $this->hasMany(Cancion::class);
    }
}