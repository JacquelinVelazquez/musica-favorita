<?php

namespace App\Http\Controllers;

use App\Models\Artista;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArtistaController extends Controller
{
    public function index(): Response
    {
        $artistas = Artista::withCount('canciones')->orderBy('nombre')->get();

        return Inertia::render('Artistas/Index', [
            'artistas' => $artistas,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Artistas/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'genero' => 'required|string|max:100',
            'pais_origen' => 'required|string|max:100',
            'anio_inicio' => 'required|integer|min:1900|max:2100',
            'bio' => 'nullable|string',
        ]);

        Artista::create($validated);

        return redirect()->route('artistas.index')->with('success', 'Artista creado correctamente.');
    }

    public function show(Artista $artista): Response
    {
        $artista->load('canciones');

        return Inertia::render('Artistas/Show', [
            'artista' => $artista,
        ]);
    }

    public function edit(Artista $artista): Response
    {
        return Inertia::render('Artistas/Edit', [
            'artista' => $artista,
        ]);
    }

    public function update(Request $request, Artista $artista)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'genero' => 'required|string|max:100',
            'pais_origen' => 'required|string|max:100',
            'anio_inicio' => 'required|integer|min:1900|max:2100',
            'bio' => 'nullable|string',
        ]);

        $artista->update($validated);

        return redirect()->route('artistas.index')->with('success', 'Artista actualizado correctamente.');
    }

    public function destroy(Artista $artista)
    {
        $artista->delete();

        return redirect()->route('artistas.index')->with('success', 'Artista eliminado correctamente.');
    }
}