<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_user_cannot_access_tasks(): void
    {
        $this->getJson('/api/tasks')->assertStatus(401);
        $this->postJson('/api/tasks', ['title' => 'Test'])->assertStatus(401);
    }

    public function test_user_can_create_and_fetch_task(): void
    {
        $user = User::factory()->create();

        $createResponse = $this->actingAs($user)->postJson('/api/tasks', [
            'title' => 'Ship decoupled React app',
            'description' => 'Connect Vite frontend with Laravel API',
            'status' => 'in-progress',
            'priority' => 'high',
            'due_date' => '2026-12-31',
        ]);

        $createResponse->assertStatus(201)
            ->assertJsonPath('message', 'Task created successfully.')
            ->assertJsonPath('data.title', 'Ship decoupled React app')
            ->assertJsonPath('data.status', 'in-progress')
            ->assertJsonPath('data.priority', 'high')
            ->assertJsonPath('data.due_date', '2026-12-31')
            ->assertJsonPath('data.user_id', $user->id);

        $taskId = $createResponse->json('data.id');

        $this->actingAs($user)
            ->getJson("/api/tasks/{$taskId}")
            ->assertOk()
            ->assertJsonPath('data.title', 'Ship decoupled React app');
    }

    public function test_task_creation_validates_fields(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->postJson('/api/tasks', [
            'title' => '',
            'status' => 'invalid-status',
            'priority' => 'urgent',
        ])->assertStatus(422)
            ->assertJsonValidationErrors(['title', 'status', 'priority']);
    }

    public function test_user_can_filter_and_paginate_tasks(): void
    {
        $user = User::factory()->create();

        Task::factory()->count(3)->create([
            'user_id' => $user->id,
            'status' => 'todo',
            'priority' => 'high',
        ]);
        Task::factory()->count(2)->create([
            'user_id' => $user->id,
            'status' => 'done',
            'priority' => 'low',
        ]);

        $response = $this->actingAs($user)->getJson('/api/tasks?status=todo&priority=high&per_page=2');

        $response->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('meta.total', 3)
            ->assertJsonPath('meta.last_page', 2);
    }

    public function test_user_can_update_and_delete_own_task(): void
    {
        $user = User::factory()->create();
        $task = Task::factory()->create([
            'user_id' => $user->id,
            'status' => 'todo',
        ]);

        $this->actingAs($user)
            ->putJson("/api/tasks/{$task->id}", [
                'title' => 'Updated title',
                'status' => 'done',
            ])
            ->assertOk()
            ->assertJsonPath('data.title', 'Updated title')
            ->assertJsonPath('data.status', 'done');

        $this->assertNotNull($task->fresh()->completed_at);

        $this->actingAs($user)
            ->deleteJson("/api/tasks/{$task->id}")
            ->assertOk()
            ->assertJsonPath('message', 'Task deleted successfully.');

        $this->assertDatabaseMissing('tasks', ['id' => $task->id]);
    }

    public function test_user_cannot_access_or_modify_another_users_task(): void
    {
        $owner = User::factory()->create();
        $other = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($other)->getJson("/api/tasks/{$task->id}")->assertStatus(403);
        $this->actingAs($other)->putJson("/api/tasks/{$task->id}", ['title' => 'Hacked'])->assertStatus(403);
        $this->actingAs($other)->deleteJson("/api/tasks/{$task->id}")->assertStatus(403);
    }

    public function test_user_can_fetch_task_stats(): void
    {
        $user = User::factory()->create();
        Task::factory()->create(['user_id' => $user->id, 'status' => 'todo', 'priority' => 'high']);
        Task::factory()->create(['user_id' => $user->id, 'status' => 'in-progress', 'priority' => 'medium']);
        Task::factory()->create(['user_id' => $user->id, 'status' => 'done', 'priority' => 'low']);

        $this->actingAs($user)
            ->getJson('/api/tasks/stats')
            ->assertOk()
            ->assertJsonPath('data.total', 3)
            ->assertJsonPath('data.todo', 1)
            ->assertJsonPath('data.in_progress', 1)
            ->assertJsonPath('data.done', 1)
            ->assertJsonPath('data.high_priority', 1);
    }
}
