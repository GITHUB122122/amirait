/* Everything the admin reads and writes. Callers must have checked the session first (adminRoute or requireAccess). */
import mongoose from 'mongoose';
import { connect } from '../db/connect.js';
import { models } from '../db/models.js';
import { AdminError } from './errors';
import { deleteFile, fileInfo } from './files';
import { findUsage } from './usage';

const plain = ({ _id, __v, createdAt, updatedAt, ...rest }) => ({
  ...rest,
  id: String(_id),
  createdAt: createdAt?.toISOString() ?? null,
  updatedAt: updatedAt?.toISOString() ?? null,
});
const gone = (mod) => new AdminError(404, `This ${mod.one} no longer exists.`);
const checkId = (mod, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) throw gone(mod);
};

async function model(mod) {
  await connect();
  return models[mod.key];
}

async function guardDuplicates(run) {
  try {
    return await run();
  } catch (err) {
    if (err.code === 11000 && err.keyPattern?.src) throw new AdminError(409, 'This image is already in the media library.');
    if (err.code === 11000) throw new AdminError(409, 'That page address is already used.', { slug: 'Already used. Choose another address.' });
    throw err;
  }
}

export async function list(mod) {
  const Model = await model(mod);
  const docs = await Model.find().sort(mod.sortable ? { order: 1, _id: 1 } : { createdAt: -1, _id: 1 }).lean();
  return docs.map(plain);
}

export async function get(mod, id) {
  checkId(mod, id);
  const doc = await (await model(mod)).findById(id).lean();
  if (!doc) throw gone(mod);
  return plain(doc);
}

/* Every chosen image must exist in the media library, which is also where its size comes from. */
async function checkImages(mod, data) {
  const errors = {};
  for (const field of mod.fields.filter((f) => f.type === 'image' || f.type === 'images')) {
    const wanted = [...new Set([data[field.name]].flat().filter(Boolean))];
    if (wanted.length && (await models.media.countDocuments({ src: { $in: wanted } })) !== wanted.length) {
      errors[field.name] = 'This image is no longer in the media library. Choose another.';
    }
  }
  if (Object.keys(errors).length) throw new AdminError(422, 'Some fields need attention.', errors);
}

export async function create(mod, data) {
  const Model = await model(mod);
  await checkImages(mod, data);
  if (mod.key === 'media' && data.src) {
    const info = await fileInfo(data.src);
    if (!info) throw new AdminError(422, 'Some fields need attention.', { src: 'Upload the image again.' });
    data = { ...data, ...info };
  }
  const last = mod.sortable ? await Model.findOne().sort({ order: -1 }).select('order').lean() : null;
  const extra = mod.sortable ? { order: (last?.order ?? -1) + 1 } : {};
  const doc = await guardDuplicates(() => Model.create({ ...data, ...extra }));
  return plain(doc.toObject());
}

/* An image's file never changes once saved, because projects and videos point at it. A draft without one can still gain it. */
async function keepFile(Model, id, { src, ...rest }) {
  const current = await Model.findById(id).select('src').lean();
  if (current?.src || !src) return rest;
  const info = await fileInfo(src);
  if (!info) throw new AdminError(422, 'Some fields need attention.', { src: 'Upload the image again.' });
  return { ...rest, src, ...info };
}

export async function update(mod, id, data) {
  checkId(mod, id);
  const Model = await model(mod);
  await checkImages(mod, data);
  if (mod.key === 'media') data = await keepFile(Model, id, data);
  const doc = await guardDuplicates(() =>
    Model.findByIdAndUpdate(id, { $set: data }, { returnDocument: 'after', runValidators: true }).lean()
  );
  if (!doc) throw gone(mod);
  return plain(doc);
}

export async function remove(mod, id) {
  const item = await get(mod, id);
  if (mod.key === 'media' && item.src) {
    const usedBy = (await findUsage({ list }))[item.src];
    if (usedBy) throw new AdminError(409, `This image is used by ${usedBy.join(', ')}. Choose another image there first.`);
  }
  await models[mod.key].deleteOne({ _id: id });
  if (mod.key === 'media') await deleteFile(item.src);
}

export async function reorder(mod, ids) {
  const Model = await model(mod);
  const known = new Set((await Model.find().select('_id').lean()).map((d) => String(d._id)));
  if (ids.length !== known.size || new Set(ids).size !== ids.length || !ids.every((id) => known.has(id))) {
    throw new AdminError(409, 'The list changed while you were sorting. Reload and try again.');
  }
  if (!ids.length) return;
  await Model.bulkWrite(ids.map((id, order) => ({ updateOne: { filter: { _id: id }, update: { $set: { order } } } })), { timestamps: false });
}

