'use server';
import nodemailer from 'nodemailer';

const ALLOWED_RECIPIENTS = new Set([
  'hmaassociates269@gmail.com',
  'info@hmago.com',
]);
const DEFAULT_RECIPIENT = 'hmaassociates269@gmail.com';

export async function sendMail({
  email,
  sendTo,
  subject,
  text,
}) {
  const smtpUser = process.env.SMTP_SERVER_USERNAME;
  const smtpPass = process.env.SMTP_SERVER_PASSWORD;

  if (!smtpUser || !smtpPass) {
    console.error('SMTP credentials are not configured in environment variables.');
    throw new Error('Email service is not configured.');
  }

  const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 254) : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim().slice(0, 200) : 'Website Inquiry';
  const cleanText = typeof text === 'string' ? text.trim().slice(0, 5000) : '';

  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || !cleanText) {
    throw new Error('Invalid email or message content.');
  }

  const recipient = ALLOWED_RECIPIENTS.has(sendTo) ? sendTo : DEFAULT_RECIPIENT;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.verify();

  const info = await transporter.sendMail({
    from: smtpUser,
    replyTo: cleanEmail,
    to: recipient,
    subject: cleanSubject,
    text: cleanText,
  });

  return { messageId: info.messageId };
}
