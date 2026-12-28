import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import mongoose from 'mongoose';
import { connect } from '../db/connect.js';
import { Admin, RevokedSession } from '../db/auth-models.js';
import { env } from '../env.js';

const HOURS = 2;
const PROD = process.env.NODE_ENV === 'production';
// The __Host- prefix makes browsers insist on Secure, path / and this exact host.
export const COOKIE = PROD ? '__Host-amirait_admin' : 'amirait_admin';
const options = { httpOnly: true, secure: PROD, sameSite: 'strict', path: '/' };
const claims = { issuer: 'amirait', audience: 'amirait-admin' };

function key() {
  const secret = env('JWT_SECRET', { required: true });
  if (secret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters.');
  return new TextEncoder().encode(secret);
}

export async function startSession(admin) {
  const token = await new SignJWT({ v: admin.sessionVersion })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(admin._id))
    .setJti(crypto.randomUUID())
    .setIssuer(claims.issuer)
    .setAudience(claims.audience)
    .setIssuedAt()
    .setExpirationTime(`${HOURS}h`)
    .sign(key());
  (await cookies()).set(COOKIE, token, { ...options, maxAge: HOURS * 3600 });
}

async function readToken() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const secret = key();
  try {
    return (await jwtVerify(token, secret, { ...claims, algorithms: ['HS256'], requiredClaims: ['sub', 'jti', 'exp'] })).payload;
  } catch {
    return null; // expired, altered or signed with another secret
  }
}

/* The signed in admin, or null. Also checks the database, so sign out and password resets take effect at once. */
export async function getSession() {
  const payload = await readToken();
  if (!payload || !mongoose.isObjectIdOrHexString(payload.sub)) return null;
  await connect();
  const [admin, revoked] = await Promise.all([Admin.findById(payload.sub).lean(), RevokedSession.exists({ _id: payload.jti })]);
  if (!admin || revoked || admin.sessionVersion !== payload.v) return null;
  return { id: String(admin._id), email: admin.email };
}

export async function endSession() {
  const payload = await readToken();
  if (payload) {
    await connect();
    await RevokedSession.updateOne({ _id: payload.jti }, { $set: { expiresAt: new Date(payload.exp * 1000) } }, { upsert: true });
  }
  (await cookies()).set(COOKIE, '', { ...options, maxAge: 0 });
}
