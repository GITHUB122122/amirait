/* Uploaded images, stored in MongoDB GridFS and served by app/media/[id]/route.js. */
import mongoose from 'mongoose';
import sharp from 'sharp';
import { connect } from '../db/connect.js';
import { models } from '../db/models.js';
import { AdminError } from './errors';

const FORMATS = ['jpeg', 'png', 'webp', 'heif']; // sharp reports AVIF as heif
const PREFIX = '/media/';
const idFrom = (src) => (src?.startsWith(PREFIX) ? src.slice(PREFIX.length) : null);

async function bucket() {
  await connect();
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'media' });
}

/* Decoding and encoding again proves the file is an image, and drops hidden data such as GPS location. */
export async function saveFile({ bytes, name }) {
  let out;
  try {
    const image = sharp(bytes, { limitInputPixels: 50_000_000 });
    const { format } = await image.metadata();
    if (!FORMATS.includes(format)) throw new Error('format');
    out = await image.rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
  } catch {
    throw new AdminError(415, 'Use a JPG, PNG, WebP or AVIF image. This file could not be read as one.');
  }
  const files = await bucket();
  await removeAbandoned(files);
  const id = crypto.randomUUID();
  const metadata = { contentType: 'image/webp', width: out.info.width, height: out.info.height };
  await new Promise((resolve, reject) => {
    files.openUploadStreamWithId(id, String(name).slice(0, 160), { metadata }).on('finish', resolve).on('error', reject).end(out.data);
  });
  return { src: PREFIX + id, width: metadata.width, height: metadata.height, bytes: out.data.length };
}

/* Uploads that were never saved to the library are cleared after a day. */
async function removeAbandoned(files) {
  const old = await files.find({ uploadDate: { $lt: new Date(Date.now() - 86400000) } }).project({ _id: 1 }).toArray();
  if (!old.length) return;
  const kept = new Set(await models.media.distinct('src', { src: { $in: old.map((f) => PREFIX + f._id) } }));
  for (const f of old) if (!kept.has(PREFIX + f._id)) await files.delete(f._id);
}

export async function fileInfo(src) {
  const id = idFrom(src);
  if (!id) return null;
  const [file] = await (await bucket()).find({ _id: id }).limit(1).toArray();
  return file ? { width: file.metadata.width, height: file.metadata.height, bytes: file.length } : null;
}

export async function openFile(id) {
  const files = await bucket();
  const [file] = await files.find({ _id: id }).limit(1).toArray();
  return file ? { type: file.metadata.contentType, length: file.length, stream: files.openDownloadStream(id) } : null;
}

export async function deleteFile(src) {
  if (await fileInfo(src)) await (await bucket()).delete(idFrom(src));
}
