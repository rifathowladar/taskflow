import { useState } from 'react';
import { Ban } from 'lucide-react';
import Alert from '../common/Alert';
import Button from '../common/Button';
import Input from '../common/Input';
import Textarea from '../common/Textarea';
import { CATEGORY_COLORS } from '../../utils/constants';
import { CATEGORY_ICONS } from '../../utils/categoryIcons';
import { hasErrors } from '../../utils/validators';

export default function CategoryForm({ category = null, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: category?.name || '',
    description: category?.description || '',
    color: category?.color || CATEGORY_COLORS[0],
    icon: category?.icon || '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const set = (key, value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((er) => ({ ...er, [key]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = values.name.trim();
    const found = {
      name: !name ? 'Enter a category name.' : name.length > 40 ? 'Keep the name under 40 characters.' : '',
      description: values.description.length > 200 ? 'Keep the description under 200 characters.' : '',
    };
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    setApiError('');
    try {
      await onSubmit({ ...values, name, description: values.description.trim() });
    } catch (err) {
      setApiError(err.message);
      if (err.errors) setErrors((er) => ({ ...er, ...err.errors }));
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Alert>{apiError}</Alert>
      <Input label="Name" name="name" value={values.name} onChange={(e) => set('name', e.target.value)} error={errors.name} placeholder="e.g. Work" autoFocus />
      <Textarea label="Description" name="description" value={values.description} onChange={(e) => set('description', e.target.value)} error={errors.description} placeholder="What goes in this category? (optional)" rows={2} />

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">Color</legend>
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORY_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => set('color', c)}
              aria-label={`Color ${c}`}
              aria-pressed={values.color === c}
              className={`h-8 w-8 rounded-full ring-offset-2 ring-offset-white transition dark:ring-offset-slate-800 ${values.color === c ? 'ring-2 ring-slate-900 dark:ring-white' : ''}`}
              style={{ backgroundColor: c }}
            />
          ))}
          <label className="ml-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <input type="color" value={values.color} onChange={(e) => set('color', e.target.value)} className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent p-0" aria-label="Custom color" />
            Custom
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">Icon (optional)</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => set('icon', '')}
            aria-pressed={values.icon === ''}
            aria-label="No icon"
            className={`flex h-9 w-9 items-center justify-center rounded-lg border text-slate-400 ${values.icon === '' ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/15' : 'border-slate-200 dark:border-slate-700'}`}
          >
            <Ban className="h-4 w-4" />
          </button>
          {Object.entries(CATEGORY_ICONS).map(([key, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => set('icon', key)}
              aria-pressed={values.icon === key}
              aria-label={`${key} icon`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${values.icon === key ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/15' : 'border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50'}`}
              style={values.icon === key ? { color: values.color } : undefined}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onCancel} disabled={submitting}>Cancel</Button>
        <Button type="submit" loading={submitting}>{category ? 'Save changes' : 'Create category'}</Button>
      </div>
    </form>
  );
}
