/**
 * Emails an enquiry to the team through Cloudflare Email Routing's send_email
 * binding. The destination must be a verified address in Email Routing.
 */
import { EmailMessage } from 'cloudflare:email';
import type { Enquiry } from './assistant';

const b64 = (s: string) => {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/.{76}/g, '$&\r\n');
};
// RFC 2047 encoded-word, so names and subjects can contain any characters.
const header = (s: string) => `=?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(s.replace(/[\r\n]+/g, ' '))))}?=`;

export function buildLeadEmail(enquiry: Enquiry, from: string, to: string): string {
  const { name, contact, business, turns } = enquiry;
  const isEmail = contact.includes('@');
  const subject = `New enquiry: ${name}${business ? ` (${business})` : ''}`;
  const body = [
    `New enquiry from the website assistant`,
    ``,
    `Name: ${name}`,
    `Contact: ${contact}`,
    `Business: ${business || 'not given'}`,
    ``,
    `Conversation`,
    ...turns.map((t) => `${t.role === 'user' ? 'Visitor' : 'Assistant'}: ${t.content}`),
    ``,
    isEmail ? `Reply to this email to answer them directly.` : `They left a phone number, so reply by phone.`,
  ].join('\r\n');

  const headers = [
    `From: ${header('AranTech assistant')} <${from}>`,
    `To: <${to}>`,
    isEmail ? `Reply-To: <${contact}>` : '',
    `Subject: ${header(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${from.split('@')[1]}>`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=UTF-8`,
    `Content-Transfer-Encoding: base64`,
  ].filter(Boolean);

  return `${headers.join('\r\n')}\r\n\r\n${b64(body)}\r\n`;
}

export async function sendLeadEmail(binding: SendEmail, from: string, to: string, enquiry: Enquiry) {
  await binding.send(new EmailMessage(from, to, buildLeadEmail(enquiry, from, to)));
}
