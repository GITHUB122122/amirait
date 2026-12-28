import { adminRoute, readJson, refreshSite } from '../../../../../lib/admin/api';
import { AdminError } from '../../../../../lib/admin/errors';

export const PUT = adminRoute(async ({ request, mod, store }) => {
  const { ids } = await readJson(request);
  if (!mod.sortable || !Array.isArray(ids) || !ids.every((id) => typeof id === 'string')) throw new AdminError(400, 'This list cannot be sorted that way.');
  await store.reorder(mod, ids);
  refreshSite(mod);
  return { ok: true };
});
