<?php

namespace Database\Factories;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<Category> */
class CategoryFactory extends Factory
{
    protected $model = Category::class;

    private static array $categories = [
        ['name' => 'Work', 'color' => '#ef4444'],
        ['name' => 'Personal', 'color' => '#3b82f6'],
        ['name' => 'Health', 'color' => '#22c55e'],
        ['name' => 'Finance', 'color' => '#f59e0b'],
        ['name' => 'Education', 'color' => '#8b5cf6'],
    ];

    public function definition(): array
    {
        $cat = fake()->randomElement(self::$categories);

        return [
            'user_id' => User::factory(),
            'name' => $cat['name'],
            'color' => $cat['color'],
        ];
    }
}
