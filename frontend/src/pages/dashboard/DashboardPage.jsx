import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Clock, ListTodo, Plus, Tags } from 'lucide-react';
import Button from '../../components/common/Button';
import ErrorState from '../../components/common/ErrorState';
import PageHeader from '../../components/common/PageHeader';
import { ProgressBar, ProgressRing } from '../../components/common/ProgressBar';
import { Skeleton, StatsSkeleton } from '../../components/common/Skeleton';
import StatCard from '../../components/common/StatCard';
import CategoryChip from '../../components/tasks/CategoryChip';
import { PriorityBadge } from '../../components/tasks/TaskBadges';
import useAuth from '../../hooks/useAuth';
import useData from '../../hooks/useData';
import { formatDate, formatTimestamp, getId, isOverdue, startOfToday, toLocalDate } from '../../utils/helpers';

function TaskList({ title, tasks, emptyText, getCategoryFor, showDue }) {
  return (
    <section className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-semibold">{title}</h2>
        <Link to="/tasks" className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-300">View all</Link>
      </div>
      {tasks.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">{emptyText}</p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-700">
          {tasks.map((t) => (
            <li key={getId(t)} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className={`truncate text-sm font-medium ${t.status === 'completed' ? 'text-slate-400 line-through' : ''}`}>{t.title}</p>
                <div className="mt-1 flex items-center gap-3">
                  <CategoryChip category={getCategoryFor(t)} />
                  <span className={`text-xs ${isOverdue(t) ? 'font-semibold text-danger-500' : 'text-slate-500 dark:text-slate-400'}`}>
                    {showDue ? `Due ${formatDate(t.dueDate)}` : formatTimestamp(t.createdAt)}
                  </span>
                </div>
              </div>
              <PriorityBadge priority={t.priority} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { tasks, categories, loading, error, reload, getCategoryFor } = useData();

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length;
    const today = startOfToday();
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
      inProgress,
      overdue: tasks.filter(isOverdue).length,
      percent: tasks.length ? (completed / tasks.length) * 100 : 0,
      recent: [...tasks].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 5),
      upcoming: tasks
        .filter((t) => t.status !== 'completed' && toLocalDate(t.dueDate) && toLocalDate(t.dueDate) >= today)
        .sort((a, b) => toLocalDate(a.dueDate) - toLocalDate(b.dueDate))
        .slice(0, 5),
    };
  }, [tasks]);

  const firstName = user?.name?.split(' ')[0];

  return (
    <>
      <PageHeader
        title={firstName ? `Hello, ${firstName}` : 'Dashboard'}
        description="Here is where your work stands today."
        actions={<Link to="/tasks"><Button icon={Plus}>Add a task</Button></Link>}
      />

      {loading ? (
        <div className="space-y-6">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <StatsSkeleton />
          <div className="grid gap-6 lg:grid-cols-2"><Skeleton className="h-64 rounded-2xl" /><Skeleton className="h-64 rounded-2xl" /></div>
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <div className="space-y-6">
          <section className="card flex flex-col items-center gap-6 p-6 sm:flex-row">
            <ProgressRing value={stats.percent} />
            <div className="w-full flex-1">
              <h2 className="text-lg font-semibold">Task completion</h2>
              <p className="mb-4 mt-1 text-sm text-slate-500 dark:text-slate-400">
                {stats.total === 0
                  ? 'Add your first task to start tracking progress.'
                  : `${stats.completed} of ${stats.total} tasks are done${stats.inProgress ? `, ${stats.inProgress} in progress` : ''}.`}
              </p>
              <ProgressBar value={stats.percent} label="Task completion" />
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard label="Total tasks" value={stats.total} icon={ListTodo} tone="primary" />
            <StatCard label="Completed" value={stats.completed} icon={CheckCircle2} tone="success" />
            <StatCard label="Pending" value={stats.pending} hint={stats.inProgress ? `${stats.inProgress} in progress` : undefined} icon={Clock} tone="warning" />
            <StatCard label="Overdue" value={stats.overdue} icon={AlertTriangle} tone="danger" />
            <StatCard label="Categories" value={categories.length} icon={Tags} tone="secondary" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <TaskList title="Recent tasks" tasks={stats.recent} emptyText="No tasks yet." getCategoryFor={getCategoryFor} />
            <TaskList title="Upcoming tasks" tasks={stats.upcoming} emptyText="Nothing due soon." getCategoryFor={getCategoryFor} showDue />
          </div>
        </div>
      )}
    </>
  );
}
