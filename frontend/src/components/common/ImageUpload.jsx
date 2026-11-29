import { useEffect, useMemo, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { validateImage } from '../../utils/validators';
import { resolveImageUrl } from '../../utils/helpers';
import { ALLOWED_IMAGE_TYPES } from '../../utils/constants';

// Controlled image picker with preview.
//   file        -> newly selected File (or null)
//   existingUrl -> image already saved on the server (shown when no new file)
export default function ImageUpload({ label = 'Image', file, existingUrl, onSelect, onRemove }) {
  const inputRef = useRef(null);
  const [error, setError] = useState('');

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => () => previewUrl && URL.revokeObjectURL(previewUrl), [previewUrl]);

  const shown = previewUrl || resolveImageUrl(existingUrl);

  const handleChange = (e) => {
    const picked = e.target.files?.[0];
    e.target.value = ''; // allow picking the same file again
    if (!picked) return;
    const problem = validateImage(picked);
    setError(problem);
    if (!problem) onSelect(picked);
  };

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
      {shown ? (
        <div className="relative inline-block">
          <img src={shown} alt="Selected preview" className="h-32 w-48 rounded-lg border border-slate-200 object-cover dark:border-slate-700" />
          <button
            type="button"
            onClick={() => {
              setError('');
              onRemove();
            }}
            className="absolute -right-2 -top-2 rounded-full bg-danger-500 p-1 text-white shadow hover:bg-danger-600"
            aria-label="Remove image"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-2 block text-xs font-medium text-primary-600 hover:underline dark:text-primary-300"
          >
            Replace image
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500 transition-colors hover:border-primary-500 hover:text-primary-600 dark:border-slate-600 dark:text-slate-400"
        >
          <ImagePlus className="h-6 w-6" aria-hidden="true" />
          <span>Choose an image</span>
          <span className="text-xs text-slate-400">JPG, PNG, WEBP or GIF, up to 2 MB</span>
        </button>
      )}
      <input ref={inputRef} type="file" accept={ALLOWED_IMAGE_TYPES.join(',')} onChange={handleChange} className="sr-only" tabIndex={-1} />
      {error && <p role="alert" className="mt-1.5 text-xs text-danger-500">{error}</p>}
    </div>
  );
}
