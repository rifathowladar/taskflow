import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Field from './Field';

// `revealable` adds a show/hide button for password fields.
export default function Input({ label, id, name, error, hint, icon: Icon, revealable = false, type = 'text', className = '', ...rest }) {
  const [show, setShow] = useState(false);
  const inputId = id || name;

  return (
    <Field label={label} id={inputId} error={error} hint={hint} className={className}>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />}
        <input
          id={inputId}
          name={name}
          type={revealable && show ? 'text' : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`field-input ${Icon ? 'pl-9' : ''} ${revealable ? 'pr-10' : ''} ${error ? 'field-input-error' : ''}`}
          {...rest}
        />
        {revealable && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label={show ? 'Hide password' : 'Show password'}
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    </Field>
  );
}
