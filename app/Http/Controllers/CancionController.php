<?php

namespace App\Http\Controllers;

use App\Models\Artista;
use App\Models\Cancion;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CancionController extends Controller
{
    public function index(): Response
    {
        $canciones = Cancion::with('artista')->orderBy('titulo')->get();

        return Inertia::render('Canciones/Index', [
            'canciones' => $canciones,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Canciones/Create', [
            'artistas' => Artista::orderBy('nombre')->get(['id', 'nombre']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'artista_id' => 'required|exists:artistas,id',
            'titulo' => 'required|string|max:255',
            'album' => 'nullable|string|max:255',
            'anio' => 'required|integer|min:1900|max:2100',
            'duracion_segundos' => 'required|integer|min:1',
            'link_youtube' => 'nullable|url|max:500',
            'rating_personal' => 'required|integer|min:1|max:5',
        ]);

        Cancion::create($validated);

        return redirect()->route('canciones.index')->with('success', 'Canción creada correctamente.');
    }

    public function show(Cancion $cancione): Response
    {
        $cancione->load('artista');

        return Inertia::render('Canciones/Show', [
            'cancion' => $cancione,
        ]);
    }

    public function edit(Cancion $cancione): Response
    {
        return Inertia::render('Canciones/Edit', [
            'cancion' => $cancione,
            'artistas' => Artista::orderBy('nombre')->get(['id', 'nombre']),
        ]);
    }

    public function update(Request $request, Cancion $cancione)
    {
        $validated = $request->validate([
            'artista_id' => 'required|exists:artistas,id',
            'titulo' => 'required|string|max:255',
            'album' => 'nullable|string|max:255',
            'anio' => 'required|integer|min:1900|max:2100',
            'duracion_segundos' => 'required|integer|min:1',
            'link_youtube' => 'nullable|url|max:500',
            'rating_personal' => 'required|integer|min:1|max:5',
        ]);

        $cancione->update($validated);

        return redirect()->route('canciones.index')->with('success', 'Canción actualizada correctamente.');
    }

    public function destroy(Cancion $cancione)
    {
        $cancione->delete();

        return redirect()->route('canciones.index')->with('success', 'Canción eliminada correctamente.');
    }
}