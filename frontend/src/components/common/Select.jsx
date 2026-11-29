import Field from './Field';

// options: [{ value, label }]. `placeholder` adds an empty first option.
export default function Select({ label, id, name, options, placeholder, error, hint, className = '', ...rest }) {
  const inputId = id || name;
  return (
    <Field label={label} id={inputId} error={error} hint={hint} className={className}>
      <select
        id={inputId}
        name={name}
        aria-invalid={!!error}
        className={`field-input pr-8 ${error ? 'field-input-error' : ''}`}
        {...rest}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
