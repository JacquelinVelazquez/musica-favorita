<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cancions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('artista_id')->constrained('artistas')->onDelete('cascade');
            $table->string('titulo');
            $table->string('album')->nullable();
            $table->integer('anio');
            $table->integer('duracion_segundos');
            $table->string('link_youtube')->nullable();
            $table->tinyInteger('rating_personal')->default(3);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cancions');
    }
};