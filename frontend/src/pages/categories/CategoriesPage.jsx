import { useMemo, useState } from 'react';
import { Plus, Search, SearchX, Tags } from 'lucide-react';
import CategoryCard from '../../components/categories/CategoryCard';
import CategoryForm from '../../components/categories/CategoryForm';
import Button from '../../components/common/Button';
import ConfirmModal from '../../components/common/ConfirmModal';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import Modal from '../../components/common/Modal';
import PageHeader from '../../components/common/PageHeader';
import { CardGridSkeleton } from '../../components/common/Skeleton';
import useData from '../../hooks/useData';
import useToast from '../../hooks/useToast';
import { getId } from '../../utils/helpers';

export default function CategoriesPage() {
  const { categories, taskCounts, loading, error, reload, createCategory, updateCategory, deleteCategory } = useData();
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q ? categories.filter((c) => `${c.name} ${c.description || ''}`.toLowerCase().includes(q)) : categories;
  }, [categories, search]);

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (c) => { setEditing(c); setFormOpen(true); };
  const closeForm = () => setFormOpen(false);

  const handleSubmit = async (values) => {
    if (editing) {
      await updateCategory(getId(editing), values);
      toast.success('Category updated');
    } else {
      await createCategory(values);
      toast.success('Category created');
    }
    closeForm();
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteCategory(getId(toDelete));
      toast.success('Category deleted');
      setToDelete(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const deleteCount = toDelete ? taskCounts[String(getId(toDelete))] || 0 : 0;

  return (
    <>
      <PageHeader
        title="Categories"
        description="Group tasks with your own labels and colors."
        actions={<Button icon={Plus} onClick={openCreate}>New category</Button>}
      />

      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search categories" aria-label="Search categories" className="field-input pl-9" />
      </div>

      {loading ? (
        <CardGridSkeleton count={6} columns="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : categories.length === 0 ? (
        <EmptyState icon={Tags} title="No categories yet" description="Create a category, then assign it to tasks to keep them organised." action={<Button icon={Plus} onClick={openCreate}>New category</Button>} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={SearchX} title="No categories match your search" description="Try a different name." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((c) => (
            <CategoryCard key={getId(c)} category={c} taskCount={taskCounts[String(getId(c))] || 0} onEdit={openEdit} onDelete={setToDelete} />
          ))}
        </div>
      )}

      <Modal open={formOpen} onClose={closeForm} title={editing ? 'Edit category' : 'New category'}>
        {formOpen && <CategoryForm key={editing ? getId(editing) : 'new'} category={editing} onSubmit={handleSubmit} onCancel={closeForm} />}
      </Modal>

      <ConfirmModal
        open={!!toDelete}
        title="Delete category?"
        message={
          deleteCount > 0 ? (
            <>
              “{toDelete?.name}” is used by <strong>{deleteCount} task{deleteCount === 1 ? '' : 's'}</strong>. The tasks are not deleted;
              they will show as Uncategorized.
            </>
          ) : (
            <>“{toDelete?.name}” will be permanently deleted.</>
          )
        }
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
