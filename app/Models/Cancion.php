<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cancion extends Model
{
    use HasFactory;

    protected $fillable = [
        'artista_id',
        'titulo',
        'album',
        'anio',
        'duracion_segundos',
        'link_youtube',
        'rating_personal',
    ];

    public function artista(): BelongsTo
    {
        return $this->belongsTo(Artista::class);
    }
}