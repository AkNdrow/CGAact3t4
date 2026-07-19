<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Technology>
 */
class TechnologyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->randomElement([
                'Loom', 'Wheelbarrow', 'Hand Cart', 'Town Watch', 'Town Patrol',
                'Fletching', 'Bodkin Arrow', 'Bracer',
                'Padded Archer Armor', 'Leather Archer Armor', 'Ring Archer Armor',
                'Forging', 'Iron Casting', 'Blast Furnace',
                'Scale Mail Armor', 'Chain Mail Armor', 'Plate Mail Armor',
                'Scale Barding Armor', 'Chain Barding Armor', 'Plate Barding Armor',
                'Bloodlines', 'Husbandry', 'Squires', 'Arson',
                'Chemistry', 'Ballistics', 'Thumb Ring', 'Parthian Tactics'
            ]),
            'description' => $this->faker->sentence(),
        ];
    }
}
