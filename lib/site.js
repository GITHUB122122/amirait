/* Published content for the public pages, shaped the way their components expect it. */
import { cache } from 'react';
import { connect } from './db/connect.js';
import { models } from './db/models.js';

const published = cache(async (key) => {
  await connect();
  return models[key].find({ status: 'published' }).sort({ order: 1, _id: 1 }).lean();
});

/* Image sizes and descriptions live in the media library. */
const images = cache(async () => {
  await connect();
  return new Map((await models.media.find().lean()).map((m) => [m.src, { src: m.src, w: m.width, h: m.height, alt: m.alt }]));
});

const TILTS = [-3, 2.5, -1.5, 3, -2.5, 2];

export const getWork = cache(async () => {
  const [items, library] = await Promise.all([published('projects'), images()]);
  return items
    .filter((p) => library.has(p.cover))
    .map((p, i) => ({
      client: p.client,
      slug: p.slug,
      sector: p.sector,
      made: p.made,
      logo: library.get(p.logo),
      img: { ...library.get(p.cover), alt: p.coverAlt },
      back: library.get(p.back),
      more: p.gallery.map((src) => library.get(src)).filter(Boolean),
      tilt: TILTS[i % TILTS.length],
    }));
});

export const getServices = cache(async () => {
  const seen = new Set();
  return (await published('services')).map((s) => {
    // Page anchors and ?service= links use the drawing's name; a second service sharing a drawing uses its address.
    const id = seen.has(s.sketch) ? s.slug : s.sketch;
    seen.add(id);
    return { id, sketch: s.sketch, slug: s.slug, href: `/services/${s.slug}`, name: s.name, text: s.summary, title: s.title, intro: s.intro, scope: s.scope, work: s.showWork };
  });
});

export const getReviews = cache(async () =>
  (await published('reviews')).map((r) => ({ id: String(r._id), name: r.name, when: r.when, tags: r.tags, quote: r.quote, home: r.showHome, homeQuote: r.homeQuote || r.quote }))
);

export const getVideos = cache(async () =>
  (await published('video-testimonials')).map((v) => ({ id: String(v._id), name: v.name, video: v.video, thumb: v.thumb, role: v.role, quote: v.quote }))
);
