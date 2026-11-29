import { getCategoryIcon } from '../../utils/categoryIcons';

// Small coloured label. `category` is null for tasks without a (known) category.
export default function CategoryChip({ category }) {
  const Icon = getCategoryIcon(category?.icon);
  const color = category?.color || '#64748B';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
      <span className="flex h-5 w-5 items-center justify-center rounded" style={{ backgroundColor: `${color}22`, color }}>
        <Icon className="h-3 w-3" aria-hidden="true" />
      </span>
      {category?.name || 'Uncategorized'}
    </span>
  );
}
