import { Link } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import { getCategoryIcon } from '../../utils/categoryIcons';
import { getId } from '../../utils/helpers';

export default function CategoryCard({ category, taskCount, onEdit, onDelete }) {
  const Icon = getCategoryIcon(category.icon);
  const color = category.color || '#64748B';

  return (
    <article className="card flex flex-col p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${color}22`, color }}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="flex gap-0.5">
          <button onClick={() => onEdit(category)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700" aria-label={`Edit ${category.name}`}>
            <Pencil className="h-4 w-4" />
          </button>
          <button onClick={() => onDelete(category)} className="rounded-lg p-1.5 text-slate-500 hover:bg-danger-50 hover:text-danger-600 dark:hover:bg-danger-500/15" aria-label={`Delete ${category.name}`}>
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
      <h3 className="mt-3 font-semibold">{category.name}</h3>
      <p className="mt-1 line-clamp-2 min-h-10 text-sm text-slate-500 dark:text-slate-400">{category.description || 'No description'}</p>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm dark:border-slate-700">
        <span className="text-slate-500 dark:text-slate-400">
          {taskCount} task{taskCount === 1 ? '' : 's'}
        </span>
        <Link to={`/tasks?category=${getId(category)}`} className="font-medium text-primary-600 hover:underline dark:text-primary-300">
          View tasks
        </Link>
      </div>
    </article>
  );
}
