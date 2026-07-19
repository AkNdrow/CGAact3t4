<?php

namespace App\Http\Controllers;

use App\Models\Civilization;
use App\Models\Expansion;
use App\Models\Technology;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CivilizationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $civilizations = Civilization::with('expansion')->paginate(10);

        return Inertia::render('Civilizations/Index', [
            'civilizations' => $civilizations,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Civilizations/Create', [
            'expansions' => Expansion::all(),
            'technologies' => Technology::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'army_type' => 'required|string|max:255',
            'expansion_id' => 'required|exists:expansions,id',
            'technologies' => 'array',
            'technologies.*' => 'exists:technologies,id',
        ]);

        $civilization = Civilization::create($validated);

        if ($request->has('technologies')) {
            $civilization->technologies()->attach($request->technologies);
        }

        return redirect()->route('civilizations.index')->with('success', 'Civilization created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Civilization $civilization)
    {
        $civilization->load(['expansion', 'technologies']);

        return Inertia::render('Civilizations/Show', [
            'civilization' => $civilization,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Civilization $civilization)
    {
        $civilization->load('technologies');

        return Inertia::render('Civilizations/Edit', [
            'civilization' => $civilization,
            'expansions' => Expansion::all(),
            'technologies' => Technology::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Civilization $civilization)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'army_type' => 'required|string|max:255',
            'expansion_id' => 'required|exists:expansions,id',
            'technologies' => 'array',
            'technologies.*' => 'exists:technologies,id',
        ]);

        $civilization->update($validated);

        if ($request->has('technologies')) {
            $civilization->technologies()->sync($request->technologies);
        } else {
            $civilization->technologies()->detach();
        }

        return redirect()->route('civilizations.index')->with('success', 'Civilization updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Civilization $civilization)
    {
        $civilization->delete();

        return redirect()->route('civilizations.index')->with('success', 'Civilization deleted successfully.');
    }
}
