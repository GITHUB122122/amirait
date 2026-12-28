import nodemailer from 'nodemailer';
import { env } from './env.js';

/* Tells the team about a new enquiry. Replying to the email answers the visitor. */
export async function sendEnquiry(enquiry) {
  const user = env('EMAIL_USER', { required: true });
  const port = Number(env('EMAIL_PORT') || 465);
  const transport = nodemailer.createTransport({
    host: env('EMAIL_HOST') || 'smtp.gmail.com',
    port,
    secure: port === 465,
    requireTLS: port !== 465 && process.env.NODE_ENV === 'production',
    auth: { user, pass: env('EMAIL_PASS', { required: true }) },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });
  await transport.sendMail({
    from: { name: 'Amirait website', address: user },
    to: env('ADMIN_EMAIL') || user,
    replyTo: { name: enquiry.name, address: enquiry.email },
    subject: `New enquiry from ${enquiry.name}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || 'Not given'}`,
      `Interested in: ${enquiry.services.join(', ') || 'Not sure yet'}`,
      '',
      enquiry.message,
    ].join('\n'),
  });
}
