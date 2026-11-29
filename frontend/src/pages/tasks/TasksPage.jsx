import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ClipboardList, Plus, SearchX } from 'lucide-react';
import Button from '../../components/common/Button';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import Modal from '../../components/common/Modal';
import PageHeader from '../../components/common/PageHeader';
import Pagination from '../../components/common/Pagination';
import { CardGridSkeleton } from '../../components/common/Skeleton';
import TaskCard from '../../components/tasks/TaskCard';
import TaskFilters from '../../components/tasks/TaskFilters';
import TaskForm from '../../components/tasks/TaskForm';
import TaskRow from '../../components/tasks/TaskRow';
import useData from '../../hooks/useData';
import useToast from '../../hooks/useToast';
import { getCategoryId, getId, matchesDueFilter, toLocalDate } from '../../utils/helpers';

const VIEW_KEY = 'taskflow_view';

export default function TasksPage() {
  const { tasks, categories, loading, error, reload, getCategoryFor, createTask, updateTask, deleteTask } = useData();
  const toast = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search and category live in the URL so the navbar search and "view tasks" links work.
  const [other, setOther] = useState({ status: '', priority: '', due: '', sort: 'newest' });
  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    ...other,
  };

  const [view, setView] = useState(() => localStorage.getItem(VIEW_KEY) || 'grid');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState(null);

  const pageSize = view === 'grid' ? 9 : 10;

  const changeFilter = (key, value) => {
    if (key === 'search' || key === 'category') {
      const next = new URLSearchParams(searchParams);
      if (value) next.set(key, value);
      else next.delete(key);
      setSearchParams(next, { replace: true });
    } else {
      setOther((o) => ({ ...o, [key]: value }));
    }
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
    setOther((o) => ({ ...o, status: '', priority: '', due: '' }));
  };

  const changeView = (v) => {
    setView(v);
    localStorage.setItem(VIEW_KEY, v);
  };

  const hasActive = !!(filters.search || filters.category || filters.status || filters.priority || filters.due);

  const filtered = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const list = tasks.filter(
      (t) =>
        (!q || (t.title || '').toLowerCase().includes(q)) &&
        (!filters.category || getCategoryId(t) === filters.category) &&
        (!filters.status || t.status === filters.status) &&
        (!filters.priority || t.priority === filters.priority) &&
        matchesDueFilter(t, filters.due)
    );
    const created = (t) => new Date(t.createdAt || 0).getTime();
    const due = (t) => toLocalDate(t.dueDate)?.getTime() ?? Infinity; // no due date goes last
    const sorters = {
      newest: (a, b) => created(b) - created(a),
      oldest: (a, b) => created(a) - created(b),
      due: (a, b) => due(a) - due(b),
    };
    return [...list].sort(sorters[filters.sort]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, filters.search, filters.category, filters.status, filters.priority, filters.due, filters.sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Go back to page 1 whenever the result set changes.
  useEffect(() => setPage(1), [filters.search, filters.category, filters.status, filters.priority, filters.due, filters.sort, view]);

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (task) => { setEditing(task); setFormOpen(true); };
  const closeForm = () => setFormOpen(false);

  const handleSubmit = async (values) => {
    if (editing) {
      await updateTask(getId(editing), values);
      toast.success('Task updated');
    } else {
      await createTask(values);
      toast.success('Task created');
    }
    closeForm();
  };

  const handleToggle = async (task) => {
    const completing = task.status !== 'completed';
    setBusyId(getId(task));
    try {
      await updateTask(getId(task), { status: completing ? 'completed' : 'pending' });
      toast.success(completing ? 'Task completed' : 'Task reopened');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(getId(toDelete));
      toast.success('Task deleted');
      setToDelete(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const Item = view === 'grid' ? TaskCard : TaskRow;

  return (
    <>
      <PageHeader
        title="My Tasks"
        description={loading ? 'Loading your tasks…' : `${filtered.length} of ${tasks.length} task${tasks.length === 1 ? '' : 's'}`}
        actions={<Button icon={Plus} onClick={openCreate}>New task</Button>}
      />

      <TaskFilters filters={filters} categories={categories} onChange={changeFilter} view={view} onViewChange={changeView} onClear={clearFilters} hasActive={hasActive} />

      {loading ? (
        <CardGridSkeleton count={6} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : tasks.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No tasks yet" description="Create your first task to start tracking your work." action={<Button icon={Plus} onClick={openCreate}>New task</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={SearchX} title="No tasks match your filters" description="Try a different search or clear the filters." action={<Button variant="secondary" onClick={clearFilters}>Clear filters</Button>} />
      ) : (
        <>
          <div className={view === 'grid' ? 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3' : 'space-y-3'}>
            {visible.map((task) => (
              <Item
                key={getId(task)}
                task={task}
                category={getCategoryFor(task)}
                busy={busyId === getId(task)}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={setToDelete}
              />
            ))}
          </div>
          <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Edit task' : 'New task'}>
        {formOpen && <TaskForm key={editing ? getId(editing) : 'new'} task={editing} categories={categories} onSubmit={handleSubmit} onCancel={closeForm} />}
      </Modal>

      <ConfirmModal
        open={!!toDelete}
        title="Delete task?"
        message={<>“{toDelete?.title}” will be permanently deleted. This can’t be undone.</>}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
