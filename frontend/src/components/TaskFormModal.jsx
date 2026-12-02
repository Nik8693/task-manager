import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { extractErrorMessage } from '../services/api';

const INITIAL_FORM = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  due_date: '',
};

export default function TaskFormModal({ isOpen, onClose, onSubmit, task = null }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setForm(
        task
          ? {
              title: task.title || '',
              description: task.description || '',
              status: task.status || 'todo',
              priority: task.priority || 'medium',
              due_date: task.due_date || '',
            }
          : INITIAL_FORM
      );
    }
  }, [isOpen, task]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        description: form.description.trim() || null,
        due_date: form.due_date || null,
      });
      onClose();
    } catch (err) {
      setError(extractErrorMessage(err, 'Unable to save task.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white border border-[#e3e3e0] shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e3e3e0]">
          <h2 className="text-lg font-semibold">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#706f6c] hover:text-[#1b1b18] hover:bg-[#f4f4f0] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="task-title" className="block text-sm font-medium mb-1">
              Title <span className="text-rose-600">*</span>
            </label>
            <input
              id="task-title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g., Prepare weekly sprint report"
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
              required
            />
          </div>

          <div>
            <label htmlFor="task-description" className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              id="task-description"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Optional details or notes..."
              className="w-full rounded-lg border border-[#e3e3e0] px-3.5 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="task-status" className="block text-sm font-medium mb-1">
                Status
              </label>
              <select
                id="task-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3e3e0] bg-white px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-priority" className="block text-sm font-medium mb-1">
                Priority
              </label>
              <select
                id="task-priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3e3e0] bg-white px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-due-date" className="block text-sm font-medium mb-1">
                Due Date
              </label>
              <input
                id="task-due-date"
                name="due_date"
                type="date"
                value={form.due_date}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#e3e3e0] px-3 py-2 text-sm focus:border-[#1b1b18] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#e3e3e0] px-4 py-2 text-sm font-medium hover:bg-[#f4f4f0] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[#1b1b18] px-4 py-2 text-sm font-medium text-white hover:bg-black disabled:opacity-50 cursor-pointer"
            >
              {submitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
