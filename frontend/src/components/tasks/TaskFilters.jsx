import { LayoutGrid, List, Search } from 'lucide-react';
import Select from '../common/Select';
import { DUE_FILTERS, PRIORITIES, SORT_OPTIONS, STATUSES } from '../../utils/constants';
import { getId } from '../../utils/helpers';

export default function TaskFilters({ filters, categories, onChange, view, onViewChange, onClear, hasActive }) {
  const set = (key) => (e) => onChange(key, e.target.value);
  const viewBtn = (name, Icon, label) => (
    <button
      onClick={() => onViewChange(name)}
      aria-pressed={view === name}
      aria-label={label}
      className={`rounded-md p-2 transition-colors ${view === name ? 'bg-white text-primary-600 shadow-sm dark:bg-slate-700 dark:text-primary-300' : 'text-slate-500'}`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );

  return (
    <div className="card mb-6 space-y-3 p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input type="search" value={filters.search} onChange={set('search')} placeholder="Search tasks by title" aria-label="Search tasks by title" className="field-input pl-9" />
        </div>
        <div className="inline-flex shrink-0 gap-1 self-start rounded-lg bg-slate-100 p-1 dark:bg-slate-900" role="group" aria-label="View mode">
          {viewBtn('grid', LayoutGrid, 'Grid view')}
          {viewBtn('list', List, 'List view')}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Select aria-label="Filter by category" value={filters.category} onChange={set('category')} placeholder="All categories" options={categories.map((c) => ({ value: String(getId(c)), label: c.name }))} />
        <Select aria-label="Filter by status" value={filters.status} onChange={set('status')} placeholder="All statuses" options={STATUSES} />
        <Select aria-label="Filter by priority" value={filters.priority} onChange={set('priority')} placeholder="All priorities" options={PRIORITIES} />
        <Select aria-label="Filter by due date" value={filters.due} onChange={set('due')} placeholder="Any due date" options={DUE_FILTERS} />
        <Select aria-label="Sort tasks" value={filters.sort} onChange={set('sort')} options={SORT_OPTIONS} />
      </div>
      {hasActive && (
        <button onClick={onClear} className="text-sm font-medium text-primary-600 hover:underline dark:text-primary-300">
          Clear filters
        </button>
      )}
    </div>
  );
}
