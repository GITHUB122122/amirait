import { redirect } from 'next/navigation';
import { getSession } from '../auth/session';

/* For admin pages. Call it in the page itself: a layout check alone does not protect its pages. */
export async function requireAccess() {
  const admin = await getSession();
  if (!admin) redirect('/admin/login');
  return admin;
}
