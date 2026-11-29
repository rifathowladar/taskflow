// ---------- Response shape helpers ----------
// Your backend can answer with `[...]`, `{ tasks: [...] }` or `{ data: [...] }`.
// These helpers accept all of those so you do not have to match one exact shape.
export const extractList = (res, key) => {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.[key])) return res[key];
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.data?.[key])) return res.data[key];
  return [];
};

export const extractItem = (res, key) => res?.[key] ?? res?.data?.[key] ?? res?.data ?? res ?? null;

// MongoDB documents use `_id`; support `id` too.
export const getId = (item) => (item && typeof item === 'object' ? item._id ?? item.id : item);

// A task's `category` can be an id string or a populated object.
export const getCategoryId = (task) => {
  const c = task?.category ?? task?.categoryId;
  return c ? String(getId(c)) : '';
};

// ---------- Dates ----------
// Date-only strings ("2025-03-01" or "2025-03-01T00:00:00Z") are read as local dates
// so a due date never shifts by one day because of the time zone.
export const toLocalDate = (value) => {
  if (!value) return null;
  if (typeof value === 'string') {
    const m = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

const DAY = 24 * 60 * 60 * 1000;

export const isOverdue = (task) => {
  const due = toLocalDate(task?.dueDate);
  return task?.status !== 'completed' && !!due && due < startOfToday();
};

export const matchesDueFilter = (task, filter) => {
  if (!filter) return true;
  const due = toLocalDate(task.dueDate);
  if (filter === 'none') return !due;
  if (!due) return false;
  const today = startOfToday();
  if (filter === 'overdue') return isOverdue(task);
  if (filter === 'today') return due.getTime() === today.getTime();
  if (filter === 'week') return due >= today && due <= new Date(today.getTime() + 7 * DAY);
  return true;
};

export const formatDate = (value) => {
  const d = toLocalDate(value);
  return d ? d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
};

// For full timestamps such as createdAt.
export const formatTimestamp = (value) => {
  if (!value) return '—';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? '—'
    : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

export const toDateInput = (value) => {
  const d = toLocalDate(value);
  if (!d) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

// ---------- Files ----------
export const resolveImageUrl = (image) => {
  const path = typeof image === 'object' && image ? image.url : image;
  if (!path) return null;
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  const base =
    import.meta.env.VITE_FILE_BASE_URL ||
    (import.meta.env.VITE_API_BASE_URL || '').replace(/\/api\/?$/, '');
  return `${base}/${String(path).replace(/^\//, '')}`;
};

export const getInitials = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || '?';
