/**
 * AranTech Worker: serves the static site and the website assistant API.
 *
 *   GET  /api/chat     Is the assistant on, and can enquiries be emailed?
 *   POST /api/chat     One chat turn. Runs on Cloudflare Workers AI.
 *   POST /api/enquiry  Emails the conversation and contact details to the team.
 *
 * The assistant uses Workers AI's free daily allowance (10,000 Neurons). On the
 * Workers Free plan, going over it never costs money: the assistant just pauses
 * until the allowance resets at 00:00 UTC, and the site keeps working.
 *
 * Settings (Cloudflare dashboard → Workers & Pages → arantech-website → Settings):
 *   LEAD_TO    var  Where enquiries are emailed. Must be a verified destination
 *                   address in Email Routing.
 *   LEAD_FROM  var  Sender address on arantech.ca (set in wrangler.jsonc).
 *   AI_MODEL   var  Optional. A Workers AI text model; defaults to Gemma 4.
 *   ASSISTANT  var  Optional. Set to "off" to hide the assistant.
 */
import { InputError, parseEnquiry, parseTurns, runChat, type Generate } from './assistant';
import { sendLeadEmail } from './email';
import { SITE } from '../src/config';

export interface Env {
  ASSETS: Fetcher;
  AI?: Ai;
  LEAD_EMAIL?: SendEmail;
  LEAD_TO?: string;
  LEAD_FROM?: string;
  AI_MODEL?: string;
  ASSISTANT?: string;
}

export const DEFAULT_MODEL = '@cf/google/gemma-4-26b-a4b-it';
// Models whose step-by-step "thinking" can be switched off. Replies here are
// short, so thinking would only spend the daily allowance faster.
const CAN_SKIP_THINKING = /gemma-4|glm-4\.7|qwen3/;

// Best-effort, per-instance limits. For stronger protection add a Cloudflare
// rate limiting rule on /api/* in the dashboard.
const hits = new Map<string, number[]>();
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const assistantOn = (env: Env) => Boolean(env.AI) && env.ASSISTANT?.toLowerCase() !== 'off';
const emailReady = (env: Env) => Boolean(env.LEAD_EMAIL && env.LEAD_TO && env.LEAD_FROM);

/** Reads a JSON body from one of this site's own pages, or returns an error response. */
async function readBody(request: Request): Promise<{ body?: unknown; error?: Response }> {
  if (request.method !== 'POST') return { error: json({ error: 'Method not allowed.' }, 405) };
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return { error: json({ error: 'Forbidden.' }, 403) };
  const text = await request.text();
  if (text.length > 60_000) return { error: json({ error: 'That conversation is too long.' }, 413) };
  try {
    return { body: JSON.parse(text) };
  } catch {
    return { error: json({ error: 'Bad request.' }, 400) };
  }
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  if (!assistantOn(env)) return json({ ok: false }, 503);
  if (request.method === 'GET') return json({ ok: true, enquiries: emailReady(env) });

  const { body, error } = await readBody(request);
  if (error) return error;

  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  if (limited(`chat:${ip}`, 40, 10 * 60 * 1000)) {
    return json({ error: 'You’re sending messages very quickly. Please wait a few minutes and try again.' }, 429);
  }

  let turns;
  try {
    turns = parseTurns(body);
  } catch (e) {
    return json({ error: e instanceof InputError ? e.message : 'Bad request.' }, 400);
  }

  const model = env.AI_MODEL || DEFAULT_MODEL;
  const ai = env.AI as unknown as { run(model: string, inputs: Record<string, unknown>): Promise<unknown> };
  const generate: Generate = async (messages) => {
    const out = await ai.run(model, {
      messages,
      max_tokens: 600,
      temperature: 0.5,
      ...(CAN_SKIP_THINKING.test(model) ? { chat_template_kwargs: { enable_thinking: false } } : {}),
    });
    // Token counts only, never the conversation itself.
    const usage = (out as { usage?: { prompt_tokens?: number; completion_tokens?: number } })?.usage;
    console.log(JSON.stringify({ event: 'chat', model, in: usage?.prompt_tokens, out: usage?.completion_tokens }));
    return out;
  };

  try {
    return json({ reply: await runChat(turns, generate) });
  } catch (e) {
    const message = String((e as Error)?.message ?? e);
    if (/\b3036\b|free allocation/i.test(message)) {
      console.log(JSON.stringify({ event: 'daily_allowance_used' }));
      return json(
        {
          code: 'daily_limit',
          error: `The assistant is offline for now and will be back within a day. You can still send this chat to the team, or email ${SITE.email}.`,
        },
        503,
      );
    }
    if (/\b3040\b|capacity/i.test(message)) {
      return json({ error: 'The assistant is busy right now. Please try again in a minute.' }, 503);
    }
    console.error(JSON.stringify({ event: 'ai_error', model, message: message.slice(0, 300) }));
    return json({ error: 'Something went wrong on our side.' }, 502);
  }
}

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  if (!emailReady(env)) {
    return json({ error: `Sending isn’t set up yet. Please email ${SITE.email} instead.` }, 503);
  }
  const { body, error } = await readBody(request);
  if (error) return error;

  let enquiry;
  try {
    enquiry = parseEnquiry(body);
  } catch (e) {
    return json({ error: e instanceof InputError ? e.message : 'Bad request.' }, 400);
  }

  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  if (limited(`lead:${ip}`, 3, 60 * 60 * 1000)) {
    return json({ error: `You’ve sent a few already, and the team has them. For anything else, email ${SITE.email}.` }, 429);
  }

  try {
    await sendLeadEmail(env.LEAD_EMAIL!, env.LEAD_FROM!, env.LEAD_TO!, enquiry);
    console.log(JSON.stringify({ event: 'lead_sent' }));
    return json({ ok: true });
  } catch (e) {
    console.error(JSON.stringify({ event: 'lead_failed', message: String((e as Error)?.message ?? e).slice(0, 300) }));
    return json({ error: `Sending failed. Please email ${SITE.email} instead.` }, 502);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat') return handleChat(request, env);
    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env);
    if (url.pathname.startsWith('/api/')) return json({ error: 'Not found.' }, 404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
