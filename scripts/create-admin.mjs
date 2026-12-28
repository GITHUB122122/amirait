/*
  Creates an administrator, or resets the password of an existing one.   npm run admin:create
  Asks for everything in the terminal. The password is never shown, stored in
  shell history or accepted as an argument.
*/
import { createInterface } from 'node:readline';
import mongoose from 'mongoose';
import { hashPassword, passwordProblem } from '../lib/auth/password.js';
import { Admin } from '../lib/db/auth-models.js';
import { connect } from '../lib/db/connect.js';
import { env } from '../lib/env.js';

if (!process.stdin.isTTY) {
  console.error('Run this in an interactive terminal so the password can be typed privately.');
  process.exit(1);
}

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
const write = rl._writeToOutput.bind(rl);
const ask = (question, hidden = false) =>
  new Promise((resolve) => {
    rl._writeToOutput = write;
    rl.question(question, (answer) => {
      rl._writeToOutput = write;
      if (hidden) process.stdout.write('\n');
      resolve(answer);
    });
    if (hidden) rl._writeToOutput = () => {}; // typed characters are not echoed
  });
rl.on('SIGINT', () => { console.log('\nCancelled. Nothing was changed.'); process.exit(1); });

let failed = false;
try {
  const suggested = env('ADMIN_EMAIL').toLowerCase();
  const email = ((await ask(`Email${suggested ? ' (press Enter to use ADMIN_EMAIL)' : ''}: `)).trim() || suggested).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw new Error('Enter a valid email address.');

  await connect();
  await Admin.init();
  const existing = await Admin.findOne({ email });
  if (existing && !/^y(es)?$/i.test((await ask('This administrator exists. Reset the password and end their sessions? (yes/no) ')).trim())) {
    throw new Error('Nothing was changed.');
  }

  const password = await ask('Password (at least 12 characters, hidden): ', true);
  const problem = passwordProblem(password);
  if (problem) throw new Error(problem);
  if ((await ask('Type it again: ', true)) !== password) throw new Error('The passwords do not match. Nothing was changed.');

  const passwordHash = await hashPassword(password);
  if (existing) {
    await Admin.updateOne({ _id: existing._id }, { $set: { passwordHash }, $inc: { sessionVersion: 1 } });
    console.log('Password reset. All earlier sessions have ended.');
  } else {
    await Admin.create({ email, passwordHash });
    console.log('Administrator created. Sign in at /admin/login.');
  }
} catch (err) {
  failed = true;
  console.error(err.message);
}
rl.close();
await mongoose.disconnect();
process.exitCode = failed ? 1 : 0;
