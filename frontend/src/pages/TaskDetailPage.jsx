import { ArrowLeft, Calendar, Clock, Pencil, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PriorityBadge, StatusBadge } from '../components/Badges';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import TaskFormModal from '../components/TaskFormModal';
import { extractErrorMessage } from '../services/api';
import { taskService } from '../services/taskService';

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const loadTask = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await taskService.getTask(id);
      setTask(data);
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to load task details.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTask();
  }, [loadTask]);

  const handleUpdate = async (payload) => {
    const res = await taskService.updateTask(task.id, payload);
    setTask(res.data);
  };

  const handleDelete = async (taskId) => {
    await taskService.deleteTask(taskId);
    navigate('/tasks');
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-6 w-32 rounded bg-[#e3e3e0] animate-pulse" />
        <div className="h-56 rounded-xl border border-[#e3e3e0] bg-white animate-pulse" />
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="space-y-4">
        <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to tasks
        </Link>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
          {error || 'Task not found.'}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to="/tasks" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#52524e] hover:text-[#1b1b18]">
        <ArrowLeft className="h-4 w-4" />
        Back to tasks
      </Link>

      <div className="rounded-2xl border border-[#e3e3e0] bg-white p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">{task.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm font-medium hover:bg-[#f4f4f0] cursor-pointer"
            >
              <Pencil className="h-4 w-4" />
              Edit
            </button>
            <button
              onClick={() => setDeleteOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-medium text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        </div>

        <div className="border-t border-[#f0f0ec] pt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[#706f6c] mb-2">
            Description
          </h2>
          <p className="text-sm leading-relaxed text-[#1b1b18] whitespace-pre-line">
            {task.description || 'No description provided.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#f0f0ec] pt-5 text-sm">
          <div className="flex items-center gap-2 text-[#52524e]">
            <Calendar className="h-4 w-4 text-[#706f6c]" />
            <span>Due: {task.due_date || 'Not set'}</span>
          </div>
          <div className="flex items-center gap-2 text-[#52524e]">
            <Clock className="h-4 w-4 text-[#706f6c]" />
            <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-[#52524e]">
            <Clock className="h-4 w-4 text-[#706f6c]" />
            <span>Updated: {new Date(task.updated_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <TaskFormModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        onSubmit={handleUpdate}
        task={task}
      />

      <DeleteConfirmModal
        task={deleteOpen ? task : null}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
