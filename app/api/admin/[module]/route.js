import { adminRoute, readJson, refreshSite } from '../../../../lib/admin/api';
import { AdminError } from '../../../../lib/admin/errors';
import { validate } from '../../../../lib/admin/validate';

export const GET = adminRoute(async ({ mod, store }) => ({ items: await store.list(mod) }));

export const POST = adminRoute(async ({ request, mod, store }) => {
  const { data, errors } = validate(mod, await readJson(request));
  if (errors) throw new AdminError(422, 'Some fields need attention.', errors);
  const item = await store.create(mod, data);
  refreshSite(mod);
  return { item };
});
