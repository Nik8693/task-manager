import { AlertCircle, ArrowRight, CheckCircle2, Clock, ListChecks, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import { useAuth } from '../hooks/useAuth';
import { useTasks } from '../hooks/useTasks';

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks, stats, loading, error, createTask, updateTask, deleteTask } = useTasks({ per_page: 4 });
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const statCards = [
    { label: 'Total Tasks', value: stats?.total ?? 0, icon: ListChecks, accent: 'text-[#1b1b18] bg-[#f4f4f0]' },
    { label: 'To Do', value: stats?.todo ?? 0, icon: Clock, accent: 'text-slate-700 bg-slate-100' },
    { label: 'In Progress', value: stats?.in_progress ?? 0, icon: AlertCircle, accent: 'text-amber-700 bg-amber-50' },
    { label: 'Completed', value: stats?.done ?? 0, icon: CheckCircle2, accent: 'text-emerald-700 bg-emerald-50' },
  ];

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
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {user?.name}</h1>
          <p className="text-sm text-[#706f6c] mt-1">
            Here is an overview of your tasks and current progress.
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl border border-[#e3e3e0] bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#706f6c]">{card.label}</span>
                <span className={`p-2 rounded-lg ${card.accent}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold">{card.value}</p>
            </div>
          );
        })}
      </div>

      {stats && (stats.high_priority > 0 || stats.overdue > 0) && (
        <div className="flex flex-wrap gap-3 text-sm">
          {stats.high_priority > 0 && (
            <span className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-rose-700 font-medium">
              {stats.high_priority} open high-priority {stats.high_priority === 1 ? 'task' : 'tasks'}
            </span>
          )}
          {stats.overdue > 0 && (
            <span className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-800 font-medium">
              {stats.overdue} overdue {stats.overdue === 1 ? 'task' : 'tasks'}
            </span>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Tasks</h2>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#1b1b18] hover:underline"
          >
            View all tasks
            <ArrowRight className="h-4 w-4" />
          </Link>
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
          <div className="rounded-xl border border-dashed border-[#d4d4ce] bg-white p-10 text-center">
            <p className="text-base font-medium">No tasks yet</p>
            <p className="mt-1 text-sm text-[#706f6c]">Create your first task to get started.</p>
            <button
              onClick={handleOpenCreate}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white hover:bg-black cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Create Task
            </button>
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
      </div>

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
