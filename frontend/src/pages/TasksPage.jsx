import { Plus, RotateCcw, Search } from 'lucide-react';
import { useState } from 'react';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import Pagination from '../components/Pagination';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import { useTasks } from '../hooks/useTasks';

export default function TasksPage() {
  const {
    tasks,
    meta,
    filters,
    loading,
    error,
    updateFilter,
    resetFilters,
    createTask,
    updateTask,
    deleteTask,
  } = useTasks({ per_page: 8 });

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const handleOpenCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSave = async (payload) => {
    if (editingTask) {
      await updateTask(editingTask.id, payload);
    } else {
      await createTask(payload);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
          <p className="text-sm text-[#706f6c] mt-1">
            Filter, search, create, and manage all your tasks.
          </p>
        </div>

        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1b1b18] px-4 py-2.5 text-sm font-medium text-white hover:bg-black transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Task
        </button>
      </div>

      <div className="rounded-xl border border-[#e3e3e0] bg-white p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#706f6c] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Search tasks by title or description..."
            className="w-full rounded-lg border border-[#e3e3e0] pl-9 pr-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) => updateFilter('status', e.target.value)}
          className="rounded-lg border border-[#e3e3e0] bg-white px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          aria-label="Filter by priority"
          value={filters.priority}
          onChange={(e) => updateFilter('priority', e.target.value)}
          className="rounded-lg border border-[#e3e3e0] bg-white px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        {(filters.status || filters.priority || filters.search) && (
          <button
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#e3e3e0] px-3 py-2 text-sm font-medium hover:bg-[#f4f4f0] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-36 rounded-xl border border-[#e3e3e0] bg-white animate-pulse" />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#d4d4ce] bg-white p-12 text-center">
          <p className="text-base font-medium">No matching tasks found</p>
          <p className="mt-1 text-sm text-[#706f6c]">
            Try adjusting your filters or create a new task.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleOpenEdit}
              onDelete={setDeletingTask}
              onStatusChange={(id, status) => updateTask(id, { status })}
            />
          ))}
        </div>
      )}

      <Pagination meta={meta} onPageChange={(page) => updateFilter('page', page)} />

      <TaskFormModal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
        task={editingTask}
      />

      <DeleteConfirmModal
        task={deletingTask}
        onCancel={() => setDeletingTask(null)}
        onConfirm={deleteTask}
      />
    </div>
  );
}
