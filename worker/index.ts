/**
 * AranTech Worker: serves the static site and the website assistant API.
 *
 * Settings (Cloudflare dashboard → Workers & Pages → arantech-website → Settings):
 *   ANTHROPIC_API_KEY  secret  Claude API key. Without it the assistant stays hidden.
 *   LEAD_TO            var     Where enquiries are emailed. Must be a verified
 *                              destination address in Email Routing.
 *   LEAD_FROM          var     Sender address on arantech.ca (set in wrangler.jsonc).
 *   CLAUDE_MODEL       var     Optional. Defaults to claude-opus-5-5.
 */
import Anthropic from '@anthropic-ai/sdk';
import { InputError, parseTurns, runChat } from './assistant';
import { sendLeadEmail } from './email';

export interface Env {
  ASSETS: Fetcher;
  LEAD_EMAIL?: SendEmail;
  ANTHROPIC_API_KEY?: string;
  LEAD_TO?: string;
  LEAD_FROM?: string;
  CLAUDE_MODEL?: string;
}

const DEFAULT_MODEL = 'claude-opus-5-5';

// Best-effort, per-instance limits. For stronger protection add a Cloudflare
// rate limiting rule on /api/chat in the dashboard.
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

async function handleChat(request: Request, env: Env): Promise<Response> {
  if (!env.ANTHROPIC_API_KEY) return json({ ok: false }, 503);
  if (request.method === 'GET') return json({ ok: true });
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

  // Only accept calls from this site's own pages.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ error: 'Forbidden.' }, 403);

  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  if (limited(`chat:${ip}`, 40, 10 * 60 * 1000)) {
    return json({ error: 'You’re sending messages very quickly. Please wait a few minutes and try again.' }, 429);
  }

  const text = await request.text();
  if (text.length > 60_000) return json({ error: 'That conversation is too long.' }, 413);

  let turns;
  try {
    turns = parseTurns(JSON.parse(text));
  } catch (e) {
    return json({ error: e instanceof InputError ? e.message : 'Bad request.' }, 400);
  }

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  try {
    const result = await runChat(turns, {
      model: env.CLAUDE_MODEL || DEFAULT_MODEL,
      create: (params) => client.beta.messages.create(params),
      allowSubmission: () => !limited(`lead:${ip}`, 3, 60 * 60 * 1000),
      sendLead: async (lead, transcript) => {
        if (!env.LEAD_EMAIL || !env.LEAD_TO || !env.LEAD_FROM) throw new Error('Email is not configured.');
        await sendLeadEmail(env.LEAD_EMAIL, env.LEAD_FROM, env.LEAD_TO, lead, transcript);
        console.log(JSON.stringify({ event: 'lead_sent', service: lead.suggested_service }));
      },
    });
    return json(result);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return json({ error: 'The assistant is busy right now. Please try again in a minute.' }, 503);
    }
    if (error instanceof Anthropic.APIError) {
      console.error(JSON.stringify({ event: 'claude_error', status: error.status, message: error.message }));
    } else {
      console.error(JSON.stringify({ event: 'chat_error', message: String(error) }));
    }
    return json({ error: 'Something went wrong on our side.' }, 502);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat') return handleChat(request, env);
    if (url.pathname.startsWith('/api/')) return json({ error: 'Not found.' }, 404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
