import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';
import useData from '../../hooks/useData';
import { formatDate, getId, isOverdue, startOfToday, toLocalDate } from '../../utils/helpers';

const DAY = 24 * 60 * 60 * 1000;

// Notifications are derived from your tasks: overdue and due within 2 days.
export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { tasks } = useData();
  useClickOutside(ref, () => setOpen(false), open);

  const items = useMemo(() => {
    const limit = startOfToday().getTime() + 2 * DAY;
    return tasks
      .filter((t) => {
        const due = toLocalDate(t.dueDate);
        return t.status !== 'completed' && due && (isOverdue(t) || due.getTime() <= limit);
      })
      .sort((a, b) => toLocalDate(a.dueDate) - toLocalDate(b.dueDate))
      .slice(0, 6);
  }, [tasks]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label={`Notifications${items.length ? `, ${items.length} new` : ''}`}
        aria-expanded={open}
      >
        <Bell className="h-5 w-5" />
        {items.length > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger-500" />}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <p className="px-2 py-1.5 text-sm font-semibold">Due soon</p>
          {items.length === 0 ? (
            <p className="px-2 pb-3 text-sm text-slate-500 dark:text-slate-400">Nothing is overdue or due in the next 2 days.</p>
          ) : (
            <ul>
              {items.map((t) => (
                <li key={getId(t)}>
                  <Link to="/tasks" onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/60">
                    <span className="block truncate text-sm font-medium">{t.title}</span>
                    <span className={`text-xs ${isOverdue(t) ? 'text-danger-500' : 'text-slate-500 dark:text-slate-400'}`}>
                      {isOverdue(t) ? 'Overdue · ' : 'Due '}
                      {formatDate(t.dueDate)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
