import type { QA, Step } from './services';

export const process: (Step & { when: string })[] = [
  {
    when: 'Day 1',
    title: 'A friendly call',
    body: 'Thirty minutes about what’s eating your time. No jargon, no sales pitch. If we’re not the right fit, we’ll say so and suggest who is.',
  },
  {
    when: 'Week 1',
    title: 'We see how you work',
    body: 'We look at how things really get done today: the emails, the spreadsheets, the workarounds. Then we send you a short write-up of what we found.',
  },
  {
    when: 'Weeks 2–6',
    title: 'A small first project',
    body: 'One task or one system, built and working in your business. You know exactly what it covers and what it costs before we start.',
  },
  {
    when: 'After',
    title: 'Grow it, or take it from here',
    body: 'If the first project pays off, we tackle the next one. Or we hand everything over with training and instructions.',
  },
];

export const principles: { title: string; body: string }[] = [
  {
    title: 'If a spreadsheet is enough, we’ll tell you.',
    body: 'Not every problem needs new software, and very few need AI. We’d rather lose a project than sell you one you don’t need.',
  },
  {
    title: 'You own everything we build.',
    body: 'The software, your data, the accounts and the instructions are in your name from day one.',
  },
  {
    title: 'AI where it helps. Simple rules where they’re cheaper.',
    body: 'AI is great at reading messy messages. It’s wasteful for adding up numbers, so we don’t use it there.',
  },
  {
    title: 'A person signs off on anything that matters.',
    body: 'Money, customers and anything legal get a human check. The software does the legwork and people make the decisions.',
  },
];

export const homeFaqs: QA[] = [
  {
    q: 'Do I need to be technical?',
    a: 'No. You know your business, and that’s the part we can’t do without. We take care of the technical side, show you working software early, and train your team on it.',
  },
  {
    q: 'How much does it cost?',
    a: 'It depends on what you need, so we quote after we’ve seen how you work rather than guessing. Most work starts with a small first project with a fixed price, so you know the full cost before anything is built.',
  },
  {
    q: 'How long does it take?',
    a: 'A first automation or website is usually up and running in three to six weeks. Bigger systems take longer, but we set them up in stages so something useful is working early.',
  },
  {
    q: 'Will it work with the software we already use?',
    a: 'Almost always. QuickBooks, Xero, Shopify, Square, Stripe, Google Workspace, Microsoft 365 and most other business tools can be connected. Replacing what works is a last resort.',
  },
  {
    q: 'Is our information safe?',
    a: 'We use business versions of AI tools that don’t learn from your data, keep your records in your own accounts where possible, and can host everything in Canadian data centres when you need that.',
  },
  {
    q: 'What happens after it’s built?',
    a: 'You can run it yourselves with the training and instructions we provide, or keep us on a monthly plan for fixes, check-ups and small improvements.',
  },
];
