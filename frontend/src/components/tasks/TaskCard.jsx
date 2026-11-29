import { CalendarDays, Clock } from 'lucide-react';
import CategoryChip from './CategoryChip';
import TaskActions from './TaskActions';
import { PriorityBadge, StatusBadge } from './TaskBadges';
import { formatDate, formatTimestamp, isOverdue, resolveImageUrl } from '../../utils/helpers';

export default function TaskCard({ task, category, busy, onToggle, onEdit, onDelete }) {
  const image = resolveImageUrl(task.image);
  const done = task.status === 'completed';
  const overdue = isOverdue(task);

  return (
    <article className="card flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      {image && <img src={image} alt="" loading="lazy" className="h-36 w-full object-cover" />}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <CategoryChip category={category} />
          <TaskActions task={task} busy={busy} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
        </div>
        <h3 className={`font-semibold ${done ? 'text-slate-400 line-through dark:text-slate-500' : ''}`}>{task.title}</h3>
        {task.description && <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{task.description}</p>}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-slate-500 dark:text-slate-400">
          <span className={`inline-flex items-center gap-1 ${overdue ? 'font-semibold text-danger-500' : ''}`}>
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
            {task.dueDate ? `${overdue ? 'Overdue · ' : 'Due '}${formatDate(task.dueDate)}` : 'No due date'}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Created {formatTimestamp(task.createdAt)}
          </span>
        </div>
      </div>
    </article>
  );
}
