import { Calendar, Eye, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PriorityBadge, StatusBadge } from './Badges';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="rounded-xl border border-[#e3e3e0] bg-white p-5 shadow-2xs hover:border-[#c9c9c4] transition-colors flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/tasks/${task.id}`}
            className="text-base font-semibold text-[#1b1b18] hover:underline line-clamp-1"
          >
            {task.title}
          </Link>
          <div className="flex items-center gap-1.5 shrink-0">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
          </div>
        </div>

        {task.description ? (
          <p className="text-sm text-[#706f6c] line-clamp-2">{task.description}</p>
        ) : (
          <p className="text-sm text-[#a3a29e] italic">No description provided.</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f0f0ec]">
        <div className="flex items-center gap-3 text-xs text-[#706f6c]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {task.due_date ? `Due ${task.due_date}` : 'No due date'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label={`Change status for ${task.title}`}
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            className="rounded-lg border border-[#e3e3e0] bg-[#FDFDFC] px-2 py-1 text-xs font-medium focus:border-[#1b1b18] focus:outline-none cursor-pointer"
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <Link
            to={`/tasks/${task.id}`}
            className="p-1.5 rounded-lg border border-[#e3e3e0] text-[#52524e] hover:text-[#1b1b18] hover:bg-[#f4f4f0]"
            title="View details"
          >
            <Eye className="h-4 w-4" />
          </Link>

          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg border border-[#e3e3e0] text-[#52524e] hover:text-[#1b1b18] hover:bg-[#f4f4f0] cursor-pointer"
            title="Edit task"
          >
            <Pencil className="h-4 w-4" />
          </button>

          <button
            onClick={() => onDelete(task)}
            className="p-1.5 rounded-lg border border-[#e3e3e0] text-rose-600 hover:bg-rose-50 cursor-pointer"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
