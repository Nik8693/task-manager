const STATUS_STYLES = {
  todo: {
    label: 'To Do',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  'in-progress': {
    label: 'In Progress',
    classes: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  done: {
    label: 'Done',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

const PRIORITY_STYLES = {
  low: {
    label: 'Low',
    classes: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  medium: {
    label: 'Medium',
    classes: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  high: {
    label: 'High',
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
  },
};

export function StatusBadge({ status }) {
  const config = STATUS_STYLES[status] || STATUS_STYLES.todo;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.classes}`}>
      {config.label}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const config = PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.classes}`}>
      {config.label}
    </span>
  );
}
