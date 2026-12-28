import { emptyValue, isContent, isList } from './modules.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const isHttps = (v) => {
  try { return new URL(v).protocol === 'https:'; } catch { return false; }
};
// Paths on this site only. store.js then checks the image really is in the media library.
const isImage = (v) => /^\/(?![/\\])[^\\]*$/.test(v);

function check(field, value) {
  if (isList(field)) {
    if (value.length > (field.maxItems ?? 50)) return `Use ${field.maxItems ?? 50} items or fewer.`;
    if (field.type === 'checks' && value.some((v) => !field.options.some((o) => o.id === v))) return 'Choose from the listed options.';
    if (field.type === 'images' && !value.every(isImage)) return 'Choose images from the media library.';
    if (field.type === 'lines' && value.some((v) => v.length > field.max)) return `Keep each line under ${field.max} characters.`;
    return null;
  }
  if (field.type === 'bool' || !value) return null;
  if (field.max && value.length > field.max) return `Keep this under ${field.max} characters.`;
  if (field.type === 'select' && !field.options.some((o) => o.id === value)) return 'Choose from the listed options.';
  if (field.type === 'email' && !EMAIL.test(value)) return 'Enter a valid email address.';
  if (field.type === 'url' && !isHttps(value)) return 'Enter a full link starting with https://';
  if (field.type === 'slug' && !SLUG.test(value)) return 'Use lowercase letters, numbers and single hyphens.';
  if (['image', 'upload'].includes(field.type) && !isImage(value)) return 'Choose an image from the media library.';
  return null;
}

function clean(field, value) {
  if (field.type === 'bool') return value === true;
  if (isList(field)) {
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string').map((v) => v.trim()).filter(Boolean) : [];
  }
  return typeof value === 'string' ? value.trim() : emptyValue(field);
}

/* Returns only known fields, cleaned, plus messages keyed by field name. */
export function validate(mod, input) {
  const data = {};
  const errors = {};
  data.status = input.status ?? mod.states[0].id;
  if (!mod.states.some((s) => s.id === data.status)) errors.status = 'Choose a valid status.';

  const strict = !isContent(mod) || data.status === 'published';
  for (const field of mod.fields) {
    const value = clean(field, input[field.name]);
    data[field.name] = value;
    const missing = isList(field) ? !value.length : !value;
    if (missing && field.required && (strict || field.name === mod.title)) {
      errors[field.name] = `Add this before ${strict && isContent(mod) ? 'publishing' : 'saving'}.`;
    } else {
      const problem = check(field, value);
      if (problem) errors[field.name] = problem;
    }
  }
  return { data, errors: Object.keys(errors).length ? errors : null };
}
