/**
 * Chat logic for the website assistant. Runtime-agnostic so it can be tested
 * without Cloudflare or network access: the Claude call and the email sender
 * are passed in.
 */
import type Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT, SERVICE_SLUGS } from './knowledge';
import { SITE } from '../src/config';

export type ChatTurn = { role: 'user' | 'assistant'; content: string };

export type Lead = {
  name: string;
  contact: string;
  business: string;
  summary: string;
  suggested_service: string;
};

export type CreateMessage = (
  params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming,
) => Promise<Anthropic.Beta.Messages.BetaMessage>;

export type ChatDeps = {
  create: CreateMessage;
  model: string;
  /** Sends the lead to the team. Resolve on success, throw on failure. */
  sendLead: (lead: Lead, transcript: ChatTurn[]) => Promise<void>;
  /** Return false to refuse another submission from this visitor right now. */
  allowSubmission?: () => boolean;
};

export type ChatResult = { reply: string; submitted: boolean };

export const LIMITS = {
  maxTurns: 30,
  maxTurnChars: 2000,
  maxTotalChars: 24000,
  maxToolRounds: 3,
};

export class InputError extends Error {}

/** Validates and normalises the conversation sent by the browser. */
export function parseTurns(body: unknown): ChatTurn[] {
  const raw = (body as { messages?: unknown })?.messages;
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
  if (turns[0].role !== 'user') turns.shift(); // the greeting shown in the browser is not part of the API history
  if (!turns.length || turns[turns.length - 1].role !== 'user') throw new InputError('The last message must be yours.');
  return turns;
}

export const SUBMIT_TOOL: Anthropic.Beta.Messages.BetaTool = {
  name: 'submit_enquiry',
  description:
    "Send the visitor's enquiry to the AranTech team by email. Call this only after the visitor has given their name and an email address or phone number, has seen the summary you wrote, and has clearly said yes to sending it.",
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: "The visitor's name, as they gave it." },
      contact: { type: 'string', description: 'The email address or phone number the visitor gave.' },
      business: { type: 'string', description: 'Business name or type, or an empty string if not given.' },
      summary: {
        type: 'string',
        description:
          'Two to five sentences in plain words: what the problem is, what they use today, and anything specific they asked for.',
      },
      suggested_service: {
        type: 'string',
        enum: [...SERVICE_SLUGS, 'other', 'not_sure'],
        description: 'The service that fits best, or other / not_sure.',
      },
      consent: { type: 'boolean', description: 'True only if the visitor explicitly agreed to send this to the team.' },
    },
    required: ['name', 'contact', 'business', 'summary', 'suggested_service', 'consent'],
    additionalProperties: false,
  },
};

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i;
const PHONE = /^[+()\d][\d\s().-]{6,20}$/;

/** Checks the tool input before anything is sent. Returns an error message or null. */
export function checkLead(input: unknown): { lead?: Lead; error?: string } {
  const i = input as Partial<Lead & { consent: boolean }>;
  if (!i || i.consent !== true) return { error: 'The visitor has not agreed to send this yet. Ask them first.' };
  const name = String(i.name ?? '').trim();
  const contact = String(i.contact ?? '').trim();
  const summary = String(i.summary ?? '').trim();
  if (!name || name.length > 120) return { error: 'A name is needed. Ask the visitor for it.' };
  if (!EMAIL.test(contact) && !PHONE.test(contact)) {
    return { error: 'That does not look like a valid email address or phone number. Ask the visitor to check it.' };
  }
  if (!summary || summary.length > 2000) return { error: 'Write a short summary of what the visitor needs first.' };
  return {
    lead: {
      name,
      contact,
      business: String(i.business ?? '').trim().slice(0, 200),
      summary,
      suggested_service: String(i.suggested_service ?? 'not_sure'),
    },
  };
}

const SORRY = `Sorry, something went wrong on my side. You can email the team directly at ${SITE.email}.`;

function usesServerFallback(model: string) {
  // Server-side refusal fallbacks are available on these models; Haiku has none.
  return /^claude-(opus-5-5|opus-5|sonnet-5-5|fable-5)/.test(model);
}

/** Runs one visitor turn: asks Claude, runs submit_enquiry if requested, returns the reply. */
export async function runChat(turns: ChatTurn[], deps: ChatDeps): Promise<ChatResult> {
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = turns.map((t) => ({ role: t.role, content: t.content }));
  let submitted = false;

  for (let round = 0; round <= LIMITS.maxToolRounds; round++) {
    const params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming = {
      model: deps.model,
      max_tokens: 16000,
      // Tools and the system prompt never change, so they are cached together.
      system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
      tools: [SUBMIT_TOOL],
      output_config: { effort: 'low' },
      messages,
    };
    if (usesServerFallback(deps.model)) {
      params.betas = ['server-side-fallback-2026-07-01'];
      params.fallbacks = 'default';
    }

    const response = await deps.create(params);

    if (response.stop_reason === 'refusal') {
      return {
        reply: `I can't help with that one, but the team might. You can email ${SITE.email} or use the form at /contact/.`,
        submitted,
      };
    }

    const text = response.content
      .filter((b): b is Anthropic.Beta.Messages.BetaTextBlock => b.type === 'text')
      .map((b) => b.text)
      .join('\n')
      .trim();

    if (response.stop_reason !== 'tool_use') {
      return { reply: text || SORRY, submitted };
    }

    // Run the requested tool call(s) and send the results back in one message.
    const calls = response.content.filter(
      (b): b is Anthropic.Beta.Messages.BetaToolUseBlock => b.type === 'tool_use',
    );
    messages.push({ role: 'assistant', content: response.content });
    const results: Anthropic.Beta.Messages.BetaToolResultBlockParam[] = [];
    for (const call of calls) {
      if (call.name !== SUBMIT_TOOL.name) {
        results.push({ type: 'tool_result', tool_use_id: call.id, content: 'Unknown tool.', is_error: true });
        continue;
      }
      if (submitted || (deps.allowSubmission && !deps.allowSubmission())) {
        results.push({
          type: 'tool_result',
          tool_use_id: call.id,
          content: 'Not sent: an enquiry was already sent recently from this visitor. Tell them the team already has it.',
          is_error: true,
        });
        continue;
      }
      const { lead, error } = checkLead(call.input);
      if (!lead) {
        results.push({ type: 'tool_result', tool_use_id: call.id, content: error!, is_error: true });
        continue;
      }
      try {
        await deps.sendLead(lead, turns);
        submitted = true;
        results.push({ type: 'tool_result', tool_use_id: call.id, content: 'Sent to the team.' });
      } catch {
        results.push({
          type: 'tool_result',
          tool_use_id: call.id,
          content: `Sending failed. Apologise and give the visitor ${SITE.email} to email directly.`,
          is_error: true,
        });
      }
    }
    messages.push({ role: 'user', content: results });
  }

  return { reply: SORRY, submitted };
}
