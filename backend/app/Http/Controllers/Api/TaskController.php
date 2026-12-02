<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Task\StoreTaskRequest;
use App\Http\Requests\Task\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TaskController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $query = $request->user()->tasks()->with('category');

        if ($request->filled('status') && in_array($request->string('status')->toString(), ['todo', 'in-progress', 'done'], true)) {
            $query->where('status', $request->string('status')->toString());
        }

        if ($request->filled('priority') && in_array($request->string('priority')->toString(), ['low', 'medium', 'high'], true)) {
            $query->where('priority', $request->string('priority')->toString());
        }

        if ($request->filled('search')) {
            $search = $request->string('search')->toString();
            $query->where(function ($q) use ($search): void {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $allowedSorts = ['created_at', 'due_date', 'priority', 'title', 'status'];
        $sortBy = in_array($request->query('sort_by'), $allowedSorts, true)
            ? $request->query('sort_by')
            : 'created_at';
        $sortDir = $request->query('sort_dir') === 'asc' ? 'asc' : 'desc';

        $perPage = min(max((int) $request->query('per_page', 10), 1), 100);

        $tasks = $query->orderBy($sortBy, $sortDir)->paginate($perPage);

        return TaskResource::collection($tasks);
    }

    public function stats(Request $request): JsonResponse
    {
        $base = $request->user()->tasks();

        return response()->json([
            'data' => [
                'total' => (clone $base)->count(),
                'todo' => (clone $base)->where('status', 'todo')->count(),
                'in_progress' => (clone $base)->where('status', 'in-progress')->count(),
                'done' => (clone $base)->where('status', 'done')->count(),
                'high_priority' => (clone $base)->where('priority', 'high')->where('status', '!=', 'done')->count(),
                'overdue' => (clone $base)
                    ->whereNotNull('due_date')
                    ->whereDate('due_date', '<', now()->toDateString())
                    ->where('status', '!=', 'done')
                    ->count(),
            ],
        ]);
    }

    public function store(StoreTaskRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['status'] = $data['status'] ?? 'todo';
        $data['priority'] = $data['priority'] ?? 'medium';

        if ($data['status'] === 'done') {
            $data['completed_at'] = now();
        }

        $task = $request->user()->tasks()->create($data);
        $task->load('category');

        return response()->json([
            'message' => 'Task created successfully.',
            'data' => new TaskResource($task),
        ], 201);
    }

    public function show(Request $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);
        $task->load('category');

        return response()->json([
            'data' => new TaskResource($task),
        ]);
    }

    public function update(UpdateTaskRequest $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);

        $data = $request->validated();

        if (array_key_exists('status', $data)) {
            $data['completed_at'] = $data['status'] === 'done'
                ? ($task->completed_at ?? now())
                : null;
        }

        $task->update($data);
        $task->load('category');

        return response()->json([
            'message' => 'Task updated successfully.',
            'data' => new TaskResource($task),
        ]);
    }

    public function destroy(Request $request, Task $task): JsonResponse
    {
        $this->authorizeTask($request, $task);
        $task->delete();

        return response()->json([
            'message' => 'Task deleted successfully.',
        ]);
    }

    private function authorizeTask(Request $request, Task $task): void
    {
        if ($task->user_id !== $request->user()->id) {
            abort(403, 'You do not have permission to access this task.');
        }
    }
}
