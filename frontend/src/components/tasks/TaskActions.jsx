import { CheckCircle2, Pencil, RotateCcw, Trash2 } from 'lucide-react';

const base = 'rounded-lg p-1.5 transition-colors disabled:opacity-50';

export default function TaskActions({ task, busy, onToggle, onEdit, onDelete }) {
  const done = task.status === 'completed';
  return (
    <div className="flex items-center gap-0.5">
      <button
        onClick={() => onToggle(task)}
        disabled={busy}
        className={`${base} text-slate-500 hover:bg-success-50 hover:text-success-600 dark:hover:bg-success-500/15`}
        aria-label={done ? `Reopen ${task.title}` : `Mark ${task.title} as completed`}
        title={done ? 'Reopen' : 'Mark as completed'}
      >
        {done ? <RotateCcw className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
      </button>
      <button onClick={() => onEdit(task)} className={`${base} text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700`} aria-label={`Edit ${task.title}`} title="Edit">
        <Pencil className="h-4 w-4" />
      </button>
      <button onClick={() => onDelete(task)} className={`${base} text-slate-500 hover:bg-danger-50 hover:text-danger-600 dark:hover:bg-danger-500/15`} aria-label={`Delete ${task.title}`} title="Delete">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
