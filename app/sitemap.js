import { services, work, policyDocs } from './content';

const BASE = 'https://www.amirait.com';

export default function sitemap() {
  const paths = ['', '/about', '/services', '/work', '/ai-services', '/testimonials', '/contact',
    ...services.map((s) => s.href), ...work.map((w) => `/work/${w.slug}`), ...Object.keys(policyDocs).map((p) => `/${p}`)];
  return paths.map((p) => ({ url: `${BASE}${p}`, changeFrequency: 'monthly', priority: p === '' ? 1 : 0.7 }));
}
