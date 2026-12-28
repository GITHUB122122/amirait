import { createHash } from 'node:crypto';
import { connect } from '../db/connect.js';
import { RateLimit } from '../db/auth-models.js';

/* Fixed windows. Keys are hashed so no email or IP address is stored. */
const idFor = (name, minutes) =>
  createHash('sha256').update(`${name}|${minutes}|${Math.floor(Date.now() / (minutes * 60000))}`).digest('hex');

/* Counts one attempt and says whether it is still within the limit. Counting first means parallel guesses cannot slip through. */
export async function allow(name, limit, minutes) {
  await connect();
  const hit = () =>
    RateLimit.findOneAndUpdate(
      { _id: idFor(name, minutes) },
      { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date(Date.now() + minutes * 60000) } },
      { upsert: true, returnDocument: 'after' }
    ).lean();
  const doc = await hit().catch((err) => (err.code === 11000 ? hit() : Promise.reject(err)));
  return doc.count <= limit;
}

export async function clear(name, minutes) {
  await RateLimit.deleteOne({ _id: idFor(name, minutes) });
}

/* The address added by the nearest proxy. Earlier entries in x-forwarded-for can be made up by the visitor. */
export function clientIp(request) {
  const h = request.headers;
  return h.get('x-nf-client-connection-ip') || h.get('x-forwarded-for')?.split(',').pop().trim() || 'unknown';
}
