/**
 * Chat logic for the website assistant. Runtime-agnostic so it can be tested
 * without Cloudflare: the model call is passed in.
 *
 * The model only writes replies. It can't send anything: enquiries go to the
 * team through the "Send this chat to the team" form (see parseEnquiry), so
 * the visitor's click is the consent and the model never sees contact details.
 */
import { SYSTEM_PROMPT } from './knowledge';
import { SITE } from '../src/config';

export type ChatTurn = { role: 'user' | 'assistant'; content: string };
export type ModelMessage = { role: 'system' | 'user' | 'assistant'; content: string };

/** Calls the model with the full message list and resolves with its raw output. */
export type Generate = (messages: ModelMessage[]) => Promise<unknown>;

export type Enquiry = { name: string; contact: string; business: string; turns: ChatTurn[] };

export const LIMITS = {
  maxTurns: 30,
  maxTurnChars: 2000,
  maxTotalChars: 24000,
};

export class InputError extends Error {}

/** Validates a conversation sent by the browser and drops the greeting it shows. */
function readTurns(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw) || raw.length === 0) throw new InputError('No messages.');
  if (raw.length > LIMITS.maxTurns) throw new InputError('This conversation is too long. Please start a new one.');
  let total = 0;
  const turns: ChatTurn[] = raw.map((m) => {
    const role = (m as ChatTurn)?.role;
    const content = (m as ChatTurn)?.content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') throw new InputError('Bad message.');
    const text = content.trim();
    if (!text) throw new InputError('Empty message.');
    if (text.length > LIMITS.maxTurnChars) throw new InputError('That message is too long. Please shorten it.');
    total += text.length;
    return { role, content: text };
  });
  if (total > LIMITS.maxTotalChars) throw new InputError('This conversation is too long. Please start a new one.');
  while (turns.length && turns[0].role !== 'user') turns.shift();
  return turns;
}

/** The conversation for /api/chat: it must end with the visitor's message. */
export function parseTurns(body: unknown): ChatTurn[] {
  const turns = readTurns((body as { messages?: unknown })?.messages);
  if (!turns.length || turns[turns.length - 1].role !== 'user') throw new InputError('The last message must be yours.');
  return turns;
}

const EMAIL = /^[^\s@<>,;:"]{1,64}@[^\s@<>,;:"]{1,190}\.[a-z]{2,}$/i;
const PHONE = /^[+()\d][\d\s().-]{6,20}$/;
export const isContact = (s: string) => EMAIL.test(s) || PHONE.test(s);

/** The body of /api/enquiry: contact details plus the conversation so far. */
export function parseEnquiry(body: unknown): Enquiry {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
  const name = str(b.name);
  const contact = str(b.contact);
  const business = str(b.business);
  if (!name) throw new InputError('Please add your name.');
  if (name.length > 120) throw new InputError('That name is too long.');
  if (!isContact(contact)) throw new InputError('Please add an email address or phone number we can reach you on.');
  if (business.length > 200) throw new InputError('That business name is too long.');
  const turns = readTurns(b.messages);
  if (!turns.some((t) => t.role === 'user')) throw new InputError('Tell the assistant what you need first.');
  return { name, contact, business, turns };
}

/** Pulls the reply out of a Workers AI response, OpenAI-style or classic. */
export function replyText(out: unknown): { text: string; truncated: boolean } {
  const o = out as {
    choices?: { message?: { content?: unknown }; finish_reason?: string }[];
    response?: unknown;
  } | null;
  const choice = o?.choices?.[0];
  if (choice) {
    const content = choice.message?.content;
    return { text: typeof content === 'string' ? content : '', truncated: choice.finish_reason === 'length' };
  }
  if (typeof o?.response === 'string') return { text: o.response, truncated: false };
  return { text: '', truncated: false };
}

const SITE_HOST = new URL(SITE.url).hostname.replace(/\./g, '\\.');

/**
 * Open models like to write Markdown. The chat shows plain text, so this turns
 * Markdown into plain text and links to this site into bare paths.
 */
export function cleanReply(text: string, truncated = false): string {
  let s = text
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/^[\s\S]*<\/think>/i, '')
    .replace(new RegExp(`https?://(?:www\\.)?${SITE_HOST}(/[^\\s)\\]]*)?`, 'gi'), (_, path) => path || '/')
    .replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, (_, label, href) => (label.trim() === href ? href : `${label} (${href})`))
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[*•]\s+/gm, '- ')
    .replace(/\*\*([^*\n]+)\*\*|__([^_\n]+)__/g, '$1$2')
    .replace(/(^|[^\w*])\*([^*\n]+)\*(?![\w*])/g, '$1$2')
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (truncated) {
    // The reply hit the length limit: end it at the last full sentence.
    const end = Math.max(s.lastIndexOf('. '), s.lastIndexOf('.\n'), s.lastIndexOf('? '), s.lastIndexOf('! '));
    s = end > s.length * 0.4 ? s.slice(0, end + 1) : `${s}…`;
  }
  return s;
}

export const SORRY = `Sorry, something went wrong on my side. You can email the team directly at ${SITE.email}.`;

/** Runs one visitor turn and returns the assistant's reply. */
export async function runChat(turns: ChatTurn[], generate: Generate): Promise<string> {
  const out = await generate([{ role: 'system', content: SYSTEM_PROMPT }, ...turns]);
  const { text, truncated } = replyText(out);
  return cleanReply(text, truncated) || SORRY;
}
