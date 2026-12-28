import { policyDocs } from './content';
import { getServices, getWork } from '../lib/site';

export const revalidate = 600;

const BASE = 'https://www.amirait.com';

export default async function sitemap() {
  const [services, work] = await Promise.all([getServices(), getWork()]);
  const paths = ['', '/about', '/services', '/work', '/ai-services', '/testimonials', '/contact',
    ...services.map((s) => s.href), ...work.map((w) => `/work/${w.slug}`), ...Object.keys(policyDocs).map((p) => `/${p}`)];
  return paths.map((p) => ({ url: `${BASE}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
