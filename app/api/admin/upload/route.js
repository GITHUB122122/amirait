import { adminRoute } from '../../../../lib/admin/api';
import { AdminError } from '../../../../lib/admin/errors';
import { saveFile } from '../../../../lib/admin/files';

// Serverless hosts commonly cap a request near 6 MB once encoded, so 4 MB stays safely under that.
const MAX = 4 * 1024 * 1024;

export const POST = adminRoute(async ({ request }) => {
  const tooBig = new AdminError(413, 'Choose an image under 4 MB.');
  if (Number(request.headers.get('content-length')) > MAX + 10_000) throw tooBig;
  let file;
  try { file = (await request.formData()).get('file'); } catch {}
  if (!file || typeof file === 'string') throw new AdminError(400, 'Choose an image to upload.');
  if (file.size > MAX) throw tooBig;
  return saveFile({ bytes: Buffer.from(await file.arrayBuffer()), name: file.name });
});
