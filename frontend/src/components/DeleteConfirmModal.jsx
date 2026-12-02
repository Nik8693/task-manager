import { AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export default function DeleteConfirmModal({ task, onCancel, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  if (!task) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm(task.id);
      onCancel();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white border border-[#e3e3e0] shadow-xl p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold">Delete Task</h3>
            <p className="mt-1 text-sm text-[#706f6c]">
              Are you sure you want to delete <span className="font-medium text-[#1b1b18]">"{task.title}"</span>? This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-lg border border-[#e3e3e0] px-4 py-2 text-sm font-medium hover:bg-[#f4f4f0] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={deleting}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
