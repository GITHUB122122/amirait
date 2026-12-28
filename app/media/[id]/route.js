import { Readable } from 'node:stream';
import { openFile } from '../../../lib/admin/files';

/* Public address for images uploaded in the admin. A file never changes under its id, so it can be cached for good. */
export async function GET(request, { params }) {
  const { id } = await params;
  const file = /^[0-9a-f-]{36}$/.test(id) ? await openFile(id) : null;
  if (!file) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(Readable.toWeb(file.stream), {
    headers: {
      'Content-Type': file.type,
      'Content-Length': String(file.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; sandbox",
    },
  });
}
