import { NextResponse } from 'next/server';

/*
  Contact form handler.
  Production: set CONTACT_WEBHOOK_URL (for example a Zapier, Make or CRM webhook)
  and each enquiry is forwarded there as JSON. Without it the handler runs in
  demo mode: it validates and logs the enquiry but delivers it nowhere, and says so.
*/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v, n) => String(v ?? '').trim().slice(0, n);

export async function POST(request) {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  // Without JavaScript the form posts natively; send the visitor back to the page it came from.
  let back = '/?contact=%s#contact';
  const reply = (status, message, extra = {}) =>
    wantsJson
      ? NextResponse.json({ message, ...extra }, { status })
      : NextResponse.redirect(new URL(back.replace('%s', status < 300 ? 'sent' : 'error'), request.url), 303);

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
    name: clip(form.get('name'), 120),
    email: clip(form.get('email'), 200),
    phone: clip(form.get('phone'), 40),
    services: form.getAll('services').map((s) => clip(s, 60)).slice(0, 10),
    message: clip(form.get('message'), 4000),
    receivedAt: new Date().toISOString(),
  };

  if (!entry.name || !EMAIL.test(entry.email) || !entry.message) {
    return reply(422, 'Add your name, a valid email and a few words about the project.');
  }

  const hook = process.env.CONTACT_WEBHOOK_URL;
  if (!hook) {
    console.info('[contact] demo mode, enquiry not delivered:', { ...entry, message: `${entry.message.length} chars` });
    return reply(
      200,
      'Form received in demo mode, so it was not delivered. To reach the team now, email info@amirait.com.',
      { demo: true }
    );
  }

  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (err) {
    console.error('[contact] delivery failed:', err.message);
    return reply(502, 'The message could not be delivered. Please email info@amirait.com instead.');
  }

  return reply(200, 'Thanks, your message is on its way. We usually reply within one working day.');
}
