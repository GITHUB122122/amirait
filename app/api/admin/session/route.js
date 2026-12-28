import { sameOrigin } from '../../../../lib/admin/api';
import { checkPassword } from '../../../../lib/auth/password';
import { allow, clear, clientIp } from '../../../../lib/auth/rate-limit';
import { endSession, startSession } from '../../../../lib/auth/session';
import { connect } from '../../../../lib/db/connect.js';
import { Admin } from '../../../../lib/db/auth-models.js';

const WINDOW = 15; // minutes
const send = (message, status, headers) => Response.json({ message }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const failed = (err) => {
  console.error('[admin] session:', err.message);
  return send('Sign in is not available right now. Try again shortly.', 503);
};

/* Sign in */
export async function POST(request) {
  if (!sameOrigin(request)) return send('Request blocked.', 403);
  if (Number(request.headers.get('content-length')) > 10_000) return send('Request too large.', 413);
  let email, password;
  try {
    const form = await request.formData();
    email = form.get('email');
    password = form.get('password');
  } catch {}
  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) return send('Enter your email and password.', 400);
  email = email.trim().toLowerCase().slice(0, 200);

  try {
    // Per person and place, per place, and per account from anywhere.
    const pair = `login:${clientIp(request)}:${email}`;
    const within = await Promise.all([allow(pair, 5, WINDOW), allow(`login-ip:${clientIp(request)}`, 20, WINDOW), allow(`login-email:${email}`, 30, WINDOW)]);
    if (within.includes(false)) return send(`Too many attempts. Wait ${WINDOW} minutes and try again.`, 429, { 'Retry-After': String(WINDOW * 60) });

    await connect();
    const admin = await Admin.findOne({ email }).select('+passwordHash').lean();
    if (!(await checkPassword(password, admin?.passwordHash))) return send('That email and password do not match.', 401);
    await clear(pair, WINDOW);
    await startSession(admin);
    return send('Signed in.', 200);
  } catch (err) {
    return failed(err);
  }
}

/* Sign out */
export async function DELETE(request) {
  if (!sameOrigin(request)) return send('Request blocked.', 403);
  try {
    await endSession();
    return send('Signed out.', 200);
  } catch (err) {
    return failed(err);
  }
}
