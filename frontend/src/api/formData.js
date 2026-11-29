// Builds a multipart FormData from a plain object.
// - Keys with undefined/null values are skipped (so partial updates work).
// - Booleans become "true"/"false" strings (FormData only carries strings and files).
export const toFormData = (values) => {
  const fd = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    fd.append(key, value instanceof File ? value : String(value));
  });
  return fd;
};
