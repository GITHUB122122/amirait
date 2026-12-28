import { adminRoute, readJson, refreshSite } from '../../../../../lib/admin/api';
import { AdminError } from '../../../../../lib/admin/errors';
import { validate } from '../../../../../lib/admin/validate';

export const GET = adminRoute(async ({ mod, params, store }) => ({ item: await store.get(mod, params.id) }));

/* Accepts any subset of fields. The merged result is validated, so publishing always checks the whole item. */
export const PATCH = adminRoute(async ({ request, mod, params, store }) => {
  const input = await readJson(request);
  const { data, errors } = validate(mod, { ...(await store.get(mod, params.id)), ...input });
  if (errors) throw new AdminError(422, 'Some fields need attention.', errors);
  const item = await store.update(mod, params.id, data);
  refreshSite(mod);
  return { item };
});

export const DELETE = adminRoute(async ({ mod, params, store }) => {
  await store.remove(mod, params.id);
  refreshSite(mod);
  return { ok: true };
});
