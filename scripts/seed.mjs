/*
  Copies the website's original content into MongoDB.   npm run db:seed
  Safe to run again: each item is added once and remembered, so later edits,
  renames and deletions made in the admin are never undone.
*/
import { readFile } from 'node:fs/promises';
import mongoose from 'mongoose';
import sharp from 'sharp';
import { getModule } from '../lib/admin/modules.js';
import { validate } from '../lib/admin/validate.js';
import { connect } from '../lib/db/connect.js';
import { models } from '../lib/db/models.js';
import { brands } from '../app/content.js';
import { reels, reviews, serviceDetails, services, testimonials, work } from './seed-data.mjs';

const media = new Map();
const addImage = (src, alt) => media.has(src) || media.set(src, { src, name: src.split('/').pop(), alt });
for (const w of work) {
  addImage(w.img.src, w.img.alt);
  for (const m of w.more || []) addImage(m.src, m.alt);
  if (w.back) addImage(w.back.src, `Artwork for ${w.client}`);
  if (w.logo) addImage(w.logo.src, `${w.client} logo`);
}
for (const r of reels) addImage(r.thumb, `${r.name} speaking in a video testimonial`);
for (const b of brands) addImage(b.src, `${b.name} logo`);

// Each entry: module, the field that identifies an item, and the items.
const sets = [
  ['media', 'src', [...media.values()]],
  ['projects', 'slug', work.map((w) => ({
    client: w.client, slug: w.slug, sector: w.sector, made: w.made, cover: w.img.src, coverAlt: w.img.alt,
    back: w.back?.src, gallery: (w.more || []).map((m) => m.src), logo: w.logo?.src,
  }))],
  ['services', 'slug', services.map((s) => {
    const d = serviceDetails[s.id];
    return { name: s.name, slug: s.slug, summary: s.text, title: d.title, intro: d.intro, scope: d.scope, sketch: s.id, showWork: d.work };
  })],
  ['reviews', 'name', testimonials.map((t) => {
    const home = reviews.find((r) => r.name === t.name);
    return { ...t, showHome: Boolean(home), homeQuote: home && home.quote !== t.quote ? home.quote : '' };
  })],
  ['video-testimonials', 'video', reels.map((r) => ({ name: r.name, video: r.video, thumb: r.thumb, quote: r.quote }))],
];

let failed = false;
try {
  await connect();
  const done = mongoose.connection.db.collection('seedlog');
  for (const [key, idField, items] of sets) {
    const mod = getModule(key);
    const Model = models[key];
    await Model.init();
    let added = 0;
    for (const [order, item] of items.entries()) {
      const _id = `${key}:${item[idField]}`;
      if (await done.findOne({ _id })) continue;
      const { data, errors } = validate(mod, { ...item, status: 'published' });
      if (errors) throw new Error(`${_id} is not valid: ${JSON.stringify(errors)}`);
      if (mod.sortable) data.order = order;
      if (key === 'media') {
        const file = await readFile(new URL(`../public${item.src}`, import.meta.url));
        const { width, height } = await sharp(file).metadata();
        Object.assign(data, { width, height, bytes: file.length });
      }
      await new Model(data).validate();
      const result = await Model.updateOne({ [idField]: data[idField] }, { $setOnInsert: data }, { upsert: true });
      await done.insertOne({ _id, at: new Date() });
      added += result.upsertedCount;
    }
    console.log(`${mod.label}: ${added} added, ${items.length - added} already there`);
  }
} catch (err) {
  failed = true;
  console.error(`Seeding stopped: ${err.message}`);
}
await mongoose.disconnect();
process.exitCode = failed ? 1 : 0;
