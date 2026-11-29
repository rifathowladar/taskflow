import Field from './Field';

export default function Textarea({ label, id, name, error, hint, className = '', rows = 3, ...rest }) {
  const inputId = id || name;
  return (
    <Field label={label} id={inputId} error={error} hint={hint} className={className}>
      <textarea
        id={inputId}
        name={name}
        rows={rows}
        aria-invalid={!!error}
        className={`field-input resize-y ${error ? 'field-input-error' : ''}`}
        {...rest}
      />
    </Field>
  );
}
