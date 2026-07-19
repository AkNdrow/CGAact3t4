<?php

namespace Database\Factories;

use App\Models\Expansion;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Civilization>
 */
class CivilizationFactory extends Factory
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
                'Britons', 'Franks', 'Goths', 'Teutons', 'Japanese', 'Chinese', 'Byzantines',
                'Persians', 'Saracens', 'Turks', 'Vikings', 'Mongols', 'Celts',
                'Aztecs', 'Mayans', 'Spanish', 'Koreans', 'Huns',
                'Incas', 'Indians', 'Italians', 'Magyars', 'Slavs',
                'Berbers', 'Ethiopians', 'Malians', 'Portuguese',
                'Burmese', 'Khmer', 'Malay', 'Vietnamese'
            ]),
            'army_type' => $this->faker->randomElement(['Infantry', 'Cavalry', 'Archers', 'Naval', 'Siege', 'Camel', 'Gunpowder']),
            'expansion_id' => Expansion::factory(),
        ];
    }
}
