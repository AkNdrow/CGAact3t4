<?php

namespace Database\Seeders;

use App\Models\Civilization;
use App\Models\Expansion;
use App\Models\Technology;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create 3 Expansions
        $expansions = Expansion::factory(3)->create();

        // Create 10 Technologies
        $technologies = Technology::factory(10)->create();

        // Create 20 Civilizations
        foreach (range(1, 20) as $i) {
            $civ = Civilization::factory()->create([
                'expansion_id' => $expansions->random()->id,
            ]);

            // Attach 2 to 4 random technologies to each civilization
            $civ->technologies()->attach(
                $technologies->random(rand(2, 4))->pluck('id')->toArray()
            );
        }
    }
}
