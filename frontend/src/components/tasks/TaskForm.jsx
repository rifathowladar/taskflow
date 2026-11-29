import { useState } from 'react';
import { Link } from 'react-router-dom';
import Alert from '../common/Alert';
import Button from '../common/Button';
import ImageUpload from '../common/ImageUpload';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import { PRIORITIES, STATUSES } from '../../utils/constants';
import { getCategoryId, getId, toDateInput } from '../../utils/helpers';
import { hasErrors } from '../../utils/validators';

const buildInitial = (task) => ({
  title: task?.title || '',
  description: task?.description || '',
  category: task ? getCategoryId(task) : '',
  priority: task?.priority || 'medium',
  status: task?.status || 'pending',
  dueDate: toDateInput(task?.dueDate),
});

// Used for both creating (task = null) and editing a task.
// `onSubmit(values)` should return a promise and throw if the request fails.
export default function TaskForm({ task = null, categories, onSubmit, onCancel }) {
  const isEdit = !!task;
  const [values, setValues] = useState(() => buildInitial(task));
  const [image, setImage] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const existingImage = !removeImage && task?.image ? task.image : null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = {
      title: !values.title.trim() ? 'Enter a task title.' : values.title.trim().length > 100 ? 'Keep the title under 100 characters.' : '',
      description: values.description.length > 1000 ? 'Keep the description under 1000 characters.' : '',
    };
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    setApiError('');
    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description: values.description.trim(),
        image,
        removeImage: removeImage && !image,
      });
    } catch (err) {
      setApiError(err.message);
      if (err.errors) setErrors((er) => ({ ...er, ...err.errors }));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Alert>{apiError}</Alert>
      <Input label="Title" name="title" value={values.title} onChange={handleChange} error={errors.title} placeholder="What needs to be done?" autoFocus />
      <Textarea label="Description" name="description" value={values.description} onChange={handleChange} error={errors.description} placeholder="Add details (optional)" />

      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Category"
          name="category"
          value={values.category}
          onChange={handleChange}
          placeholder="Uncategorized"
          options={categories.map((c) => ({ value: String(getId(c)), label: c.name }))}
        />
        <Input label="Due date" name="dueDate" type="date" value={values.dueDate} onChange={handleChange} error={errors.dueDate} />
        <Select label="Priority" name="priority" value={values.priority} onChange={handleChange} options={PRIORITIES} />
        <Select label="Status" name="status" value={values.status} onChange={handleChange} options={STATUSES} />
      </div>
      {categories.length === 0 && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          You have no categories yet.{' '}
          <Link to="/categories" className="font-medium text-primary-600 hover:underline dark:text-primary-300">Create one</Link> to organise your tasks.
        </p>
      )}

      <ImageUpload
        file={image}
        existingUrl={existingImage}
        onSelect={(f) => { setImage(f); setRemoveImage(false); }}
        onRemove={() => { setImage(null); if (task?.image) setRemoveImage(true); }}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>Cancel</Button>
        <Button type="submit" loading={submitting}>{isEdit ? 'Save changes' : 'Create task'}</Button>
      </div>
    </form>
  );
}
