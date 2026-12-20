import type { QA, Step } from './services';

export const process: (Step & { when: string })[] = [
  {
    when: 'Day 1',
    title: 'A call, not a pitch',
    body: 'Thirty minutes about what’s slowing you down. If we’re not the right fit, we’ll say so and suggest who is.',
  },
  {
    when: 'Week 1',
    title: 'Walkthrough',
    body: 'We sit with the people who do the work: screen shares, spreadsheets, WhatsApp groups. Then we write up what actually happens.',
  },
  {
    when: 'Weeks 2–6',
    title: 'A fixed-scope pilot',
    body: 'One workflow or module, built end to end and running in production. Scope and price are agreed before we start.',
  },
  {
    when: 'After',
    title: 'Expand or hand over',
    body: 'Once the pilot proves itself, we take on the next piece, or hand everything over with documentation, training and the source code.',
  },
];

export const principles: { title: string; body: string }[] = [
  {
    title: 'If a spreadsheet is enough, we’ll tell you.',
    body: 'Not every problem needs software, and very few need AI. We would rather lose a project than sell you one you don’t need.',
  },
  {
    title: 'You own everything we build.',
    body: 'Code, data, accounts and documentation sit in your name from the first day. No lock-in, no hostage hosting.',
  },
  {
    title: 'AI where it helps. Plain rules where they’re cheaper.',
    body: 'Language models are good at reading messy input. They’re wasteful for arithmetic and lookups, so we don’t use them there.',
  },
  {
    title: 'A person signs off on anything that matters.',
    body: 'Money, customers and compliance get a human check. The software does the legwork and people make the calls.',
  },
];

export const homeFaqs: QA[] = [
  {
    q: 'What kind of businesses do you work with?',
    a: 'Mostly growing businesses with a real operation behind them: distributors, manufacturers, clinics, institutes, agencies and D2C brands. Usually somewhere between ten and a few hundred people.',
  },
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope, so we quote after the walkthrough rather than guessing. Most work starts as a fixed-price pilot, which means you know the full cost before anything is built.',
  },
  {
    q: 'How long does it take?',
    a: 'A first automation or website is typically live in three to six weeks. ERP rollouts take longer but are phased, so something useful goes live early.',
  },
  {
    q: 'Can you work with the software we already use?',
    a: 'Almost always. Tally, Zoho, Google Workspace, Microsoft 365, Shopify, WhatsApp and most tools with an API can be connected. Replacing what works is a last resort.',
  },
  {
    q: 'Is our data safe with AI tools?',
    a: 'We use business-tier model APIs that don’t train on your data, keep records in your own cloud accounts where possible, and can run open-source models on your servers for sensitive work.',
  },
  {
    q: 'Do you use AI to do the work itself?',
    a: 'Yes, openly. AI drafts code, tests, copy and documentation, and people review every change. That’s how a small team delivers across automation, CRM, ERP, web and video.',
  },
  {
    q: 'What happens after launch?',
    a: 'You can run it yourselves with the documentation and training we provide, or keep us on a monthly support plan for fixes, monitoring and small improvements.',
  },
];
