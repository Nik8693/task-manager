<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin user
        $admin = User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@taskmanager.com',
            'role' => 'admin',
        ]);

        // Regular user
        $user = User::factory()->create([
            'name' => 'John Doe',
            'email' => 'user@taskmanager.com',
            'role' => 'user',
        ]);

        // Create categories and tasks for each user
        foreach ([$admin, $user] as $u) {
            $categories = collect([
                ['name' => 'Work', 'color' => '#ef4444'],
                ['name' => 'Personal', 'color' => '#3b82f6'],
                ['name' => 'Health', 'color' => '#22c55e'],
            ])->map(fn ($cat) => Category::create([...$cat, 'user_id' => $u->id]));

            foreach ($categories as $category) {
                Task::factory(5)->for($u)->withCategory($category)->create();
            }

            Task::factory(3)->for($u)->create();
        }
    }
}
