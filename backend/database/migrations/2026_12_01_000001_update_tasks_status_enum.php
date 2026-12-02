<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (DB::getDriverName() === 'mysql' && Schema::hasTable('tasks')) {
            DB::statement("ALTER TABLE tasks MODIFY COLUMN status ENUM('pending', 'in_progress', 'completed', 'todo', 'in-progress', 'done') NOT NULL DEFAULT 'todo'");

            DB::table('tasks')->where('status', 'pending')->update(['status' => 'todo']);
            DB::table('tasks')->where('status', 'in_progress')->update(['status' => 'in-progress']);
            DB::table('tasks')->where('status', 'completed')->update(['status' => 'done']);

            DB::statement("ALTER TABLE tasks MODIFY COLUMN status ENUM('todo', 'in-progress', 'done') NOT NULL DEFAULT 'todo'");
        }
    }

    public function down(): void
    {
        if (DB::getDriverName() === 'mysql' && Schema::hasTable('tasks')) {
            DB::statement("ALTER TABLE tasks MODIFY COLUMN status ENUM('pending', 'in_progress', 'completed', 'todo', 'in-progress', 'done') NOT NULL DEFAULT 'pending'");

            DB::table('tasks')->where('status', 'todo')->update(['status' => 'pending']);
            DB::table('tasks')->where('status', 'in-progress')->update(['status' => 'in_progress']);
            DB::table('tasks')->where('status', 'done')->update(['status' => 'completed']);

            DB::statement("ALTER TABLE tasks MODIFY COLUMN status ENUM('pending', 'in_progress', 'completed') NOT NULL DEFAULT 'pending'");
        }
    }
};
