import nodemailer from 'npm:nodemailer@10.6.1';
import { webhookHandler } from './handler.mjs';

const user = Deno.env.get('SMTP_USER');
const pass = Deno.env.get('SMTP_PASS');
const transport = nodemailer.createTransport({
  host: 'asmtp.mail.hostpoint.ch', port: 465, secure: true,
  auth: { user, pass }, tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
  logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true
});
Deno.serve(webhookHandler({ secret: Deno.env.get('ANFRAGEN_WEBHOOK_SECRET'), smtpUser: user,
  send: (mail: object) => { if (!user || !pass) throw new Error('MAIL_NOT_CONFIGURED'); return transport.sendMail(mail); }
}));
