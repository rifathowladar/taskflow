import { CalendarDays, ImageIcon } from 'lucide-react';
import CategoryChip from './CategoryChip';
import TaskActions from './TaskActions';
import { PriorityBadge, StatusBadge } from './TaskBadges';
import { formatDate, formatTimestamp, isOverdue, resolveImageUrl } from '../../utils/helpers';

export default function TaskRow({ task, category, busy, onToggle, onEdit, onDelete }) {
  const image = resolveImageUrl(task.image);
  const done = task.status === 'completed';
  const overdue = isOverdue(task);

  return (
    <article className="card flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:gap-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {image ? (
          <img src={image} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-lg object-cover" />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400 dark:bg-slate-700/50">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <div className="min-w-0">
          <h3 className={`truncate font-semibold ${done ? 'text-slate-400 line-through dark:text-slate-500' : ''}`}>{task.title}</h3>
          {task.description && <p className="truncate text-sm text-slate-500 dark:text-slate-400">{task.description}</p>}
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <CategoryChip category={category} />
            <span className={`inline-flex items-center gap-1 text-xs ${overdue ? 'font-semibold text-danger-500' : 'text-slate-500 dark:text-slate-400'}`}>
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {task.dueDate ? `${overdue ? 'Overdue · ' : ''}${formatDate(task.dueDate)}` : 'No due date'}
            </span>
            <span className="text-xs text-slate-400">Created {formatTimestamp(task.createdAt)}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
        <PriorityBadge priority={task.priority} />
        <StatusBadge status={task.status} />
      </div>
      <TaskActions task={task} busy={busy} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
    </article>
  );
}
