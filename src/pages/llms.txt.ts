/**
 * /llms.txt: a plain summary of the site for AI search tools and assistants
 * (format: https://llmstxt.org). Built from the same data as the pages.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../config';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { guides } from '../data/guides';
import { clientWork } from '../data/examples';
import { principles } from '../data/studio';

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL(SITE.url)).href.replace(/\/$/, '');
  const link = (title: string, path: string, note: string) => `- [${title}](${base}${path}): ${note}`;

  const text = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} is a small Canadian studio. It builds AI automation, AI agents, customer tracking (CRM), business systems (ERP), websites with AI chatbots and AI video for small businesses, working with tools they already use, like QuickBooks Online, Xero and Shopify. A person on the client’s team approves anything that touches money, customers or legal records. Work starts with a free 30-minute call and a small fixed-price first project. Contact: ${SITE.email}.`,
    '',
    '## Services',
    ...services.map((s) => link(`${s.plain} (${s.name})`, `/services/${s.slug}/`, s.short)),
    '',
    '## Industries',
    ...industries.map((i) => link(i.headline, `/industries/${i.slug}/`, i.lede)),
    '',
    '## Explainers',
    ...guides.map((g) => link(g.question, `/guides/${g.slug}/`, g.answer)),
    '',
    '## Client work',
    ...clientWork.map((e) => link(e.title, `/examples/#${e.slug}`, e.summary)),
    '',
    '## How we work',
    ...principles.map((p) => `- ${p.title} ${p.body}`),
    '',
    '## Other pages',
    link('Start here', '/start/', 'Helps owners who aren’t sure what they need.'),
    link('Our work', '/examples/', 'Client projects and clearly labelled worked examples.'),
    link('About', '/about/', 'Who we are and how we use AI.'),
    link('Contact', '/contact/', 'Book a free 30-minute call.'),
    '',
  ].join('\n');

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
