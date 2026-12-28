import { revalidatePath } from 'next/cache';
import { getSession } from '../auth/session';
import { AdminError } from './errors';
import { getModule } from './modules';
import * as store from './store';

const send = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/* Browsers always send Origin on writes, so another site cannot act through an admin's browser. */
export function sameOrigin(request) {
  if (request.method === 'GET') return true;
  const origin = request.headers.get('origin');
  if (!origin) return !['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site'));
  // Behind a hosting proxy the public host arrives in x-forwarded-host. Browsers cannot set either header.
  const hosts = [request.headers.get('host'), request.headers.get('x-forwarded-host')];
  try { return hosts.includes(new URL(origin).host); } catch { return false; }
}

export async function readJson(request) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) throw new AdminError(415, 'Send JSON.');
  const text = await request.text();
  if (text.length > 100_000) throw new AdminError(413, 'That is too much content to save at once.');
  try {
    const body = JSON.parse(text);
    if (body && typeof body === 'object' && !Array.isArray(body)) return body;
  } catch {}
  throw new AdminError(400, 'The request could not be read.');
}

/* Wraps every admin route handler: access, origin, module lookup and error replies in one place. */
export function adminRoute(fn) {
  return async (request, ctx) => {
    try {
      if (!(await getSession())) return send({ message: 'Your session has ended. Sign in again in another tab, then save here.' }, 401);
      if (!sameOrigin(request)) return send({ message: 'Request blocked.' }, 403);
      const params = (await ctx.params) || {};
      const mod = params.module ? getModule(params.module) : null;
      if (params.module && !mod) return send({ message: 'Not found.' }, 404);
      const result = await fn({ request, params, mod, store });
      return result instanceof Response ? result : send(result);
    } catch (err) {
      if (err instanceof AdminError) return send({ message: err.message, errors: err.errors }, err.status);
      console.error('[admin]', err);
      return send({ message: 'Something went wrong on the server. Nothing was saved.' }, 500);
    }
  };
}

/* Public pages are prerendered. After a content change, mark them all to be rebuilt on their next visit. */
export function refreshSite(mod) {
  if (mod.key === 'enquiries') return;
  revalidatePath('/', 'layout');
  revalidatePath('/sitemap.xml');
}
