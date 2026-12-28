import { after, NextResponse } from 'next/server';
import { allow, clientIp } from '../../../lib/auth/rate-limit';
import { connect } from '../../../lib/db/connect.js';
import { models } from '../../../lib/db/models.js';
import { sendEnquiry } from '../../../lib/mail';

/*
  Contact form. Each enquiry is saved to MongoDB, where it appears in the admin,
  and emailed to the team. If one of the two is down, the other still carries it.
*/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(request) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  // Without JavaScript the form posts natively; send the visitor back to the page it came from.
  let back = '/?contact=%s#contact';
  const reply = (status, message) =>
    wantsJson
      ? NextResponse.json({ message }, { status })
      : new NextResponse(null, { status: 303, headers: { Location: back.replace('%s', status < 300 ? 'sent' : 'error') } });

  if (Number(request.headers.get('content-length')) > 50_000) return reply(413, 'That message is too long to send.');
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'The form could not be read. Please try again.');
  }

  if (form.get('from') === 'contact') back = '/contact?contact=%s';

  // Honeypot: real visitors never fill this hidden field.
  if (clip(form.get('company'), 200)) return reply(200, 'Thanks, your message is on its way.');

  const entry = {
    name: clip(form.get('name'), 120).replace(/\s+/g, ' '),
    email: clip(form.get('email'), 200),
    phone: clip(form.get('phone'), 40),
    services: form.getAll('services').map((s) => clip(s, 120)).filter(Boolean).slice(0, 20),
    message: clip(form.get('message'), 4000),
  };

  if (!entry.name || !EMAIL.test(entry.email) || !entry.message) {
    return reply(422, 'Add your name, a valid email and a few words about the project.');
  }

  let saved = false;
  try {
    if (!(await allow(`contact:${clientIp(request)}`, 10, 60))) {
      return reply(429, 'You have sent several messages already. Please email info@amirait.com instead.');
    }
    await connect();
    await models.enquiries.create({ ...entry, status: 'new' });
    saved = true;
  } catch (err) {
    console.error('[contact] not saved:', err.name);
  }

  // Mail errors can repeat addresses or server replies, so only their code is logged.
  const email = () => sendEnquiry(entry).then(() => true, (err) => (console.error('[contact] not emailed:', err.code || err.name), false));
  if (saved) after(email);
  else if (!(await email())) return reply(502, 'The message could not be delivered. Please email info@amirait.com instead.');

  return reply(200, 'Thanks, your message is on its way. We usually reply within one working day.');
}
