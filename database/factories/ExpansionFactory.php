<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Expansion>
 */
class ExpansionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->randomElement([
                'The Age of Kings', 'The Conquerors', 'The Forgotten', 
                'The African Kingdoms', 'Rise of the Rajas', 
                'Lords of the West', 'Dawn of the Dukes', 'Dynasties of India'
            ]),
            'release_year' => $this->faker->numberBetween(1999, 2022),
        ];
    }
}
