import { getModule } from './modules';

/* Which projects and videos use each image, as { src: [names] }, so deleting one can warn first. */
export async function findUsage(store) {
  const usage = {};
  for (const key of ['projects', 'video-testimonials']) {
    const mod = getModule(key);
    const fields = mod.fields.filter((f) => f.type === 'image' || f.type === 'images').map((f) => f.name);
    for (const item of await store.list(mod)) {
      for (const src of new Set(fields.flatMap((name) => item[name]).filter(Boolean))) (usage[src] ??= []).push(item[mod.title]);
    }
  }
  return usage;
}
