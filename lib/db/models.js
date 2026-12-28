import mongoose from 'mongoose';
import { getModule, isList, moduleKeys } from '../admin/modules.js';

/*
  Mongoose models built from lib/admin/modules.js: Project, VideoTestimonial,
  Review, Service, Media and Enquiry. "Required when publishing" depends on
  status, so it is enforced in lib/admin/validate.js; the schema holds the
  rules that are always true.
*/
function pathFor(field, mod) {
  if (field.type === 'bool') return { type: Boolean, default: false };
  if (isList(field)) {
    const item = { type: String, trim: true };
    if (field.options) item.enum = field.options.map((o) => o.id);
    if (field.max) item.maxlength = field.max;
    return { type: [item], default: [] };
  }
  const path = { type: String, trim: true, default: '' };
  if (field.max) path.maxlength = field.max;
  if (field.name === mod.title) path.required = true;
  return path;
}

function build(mod) {
  const states = mod.states.map((s) => s.id);
  const paths = Object.fromEntries(mod.fields.map((f) => [f.name, pathFor(f, mod)]));
  paths.status = { type: String, enum: states, default: states[0], required: true };
  if (mod.sortable) paths.order = { type: Number, default: 0 };
  if (mod.key === 'media') Object.assign(paths, { width: Number, height: Number, bytes: Number });

  const schema = new mongoose.Schema(paths, { timestamps: true });
  schema.index(mod.sortable ? { status: 1, order: 1 } : { status: 1, createdAt: -1 });
  // Unique once set, so several unfinished drafts can have no address yet.
  if (paths.slug) schema.index({ slug: 1 }, { unique: true, partialFilterExpression: { slug: { $gt: '' } } });
  if (mod.key === 'media') schema.index({ src: 1 }, { unique: true, partialFilterExpression: { src: { $gt: '' } } });
  return schema;
}

export const models = Object.fromEntries(
  moduleKeys.map((key) => {
    const mod = getModule(key);
    return [key, mongoose.models[mod.model] || mongoose.model(mod.model, build(mod))];
  })
);
