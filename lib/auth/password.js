import bcrypt from 'bcryptjs';

export const MIN_PASSWORD = 12;
const COST = 12;
// A real hash of random bytes, so an unknown email takes as long to reject as a wrong password.
let dummy;

/* bcrypt only reads the first 72 bytes, so anything longer is refused rather than silently cut. */
export function passwordProblem(password) {
  if (password.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`;
  if (Buffer.byteLength(password) > 72) return 'Use a shorter password (72 bytes at most).';
  return null;
}

export const hashPassword = (password) => bcrypt.hash(password, COST);

export async function checkPassword(password, hash) {
  dummy ??= await bcrypt.hash(crypto.randomUUID(), COST);
  const tooLong = Buffer.byteLength(password) > 72;
  const ok = await bcrypt.compare(tooLong ? '' : password, hash || dummy);
  return ok && Boolean(hash) && !tooLong;
}
