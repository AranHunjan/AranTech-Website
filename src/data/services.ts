export type Deliverable = { title: string; body: string };
export type Step = { title: string; body: string };
export type QA = { q: string; a: string };

export type Service = {
  slug: string;
  index: string;
  /** Industry name, used for search and as a secondary label */
  name: string;
  /** What it is in everyday words; the main heading everywhere */
  plain: string;
  /** Very short label for chips and forms */
  chip: string;
  /** The explainer page for this service */
  guide: string;
  /** Page headline */
  headline: string;
  /** One line used in lists and cards */
  short: string;
  /** A concrete example of what a client ends up with */
  outcome: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
  signs: string[];
  deliverables: Deliverable[];
  steps: Step[];
  tools: string[];
  faqs: QA[];
  /** Which worked example illustrates this service */
  example: string;
  /** Visual used in the page hero */
  visual: 'flow' | 'pipeline' | 'stock' | 'chat' | 'frames';
};

export const services: Service[] = [
  {
    slug: 'ai-process-automation',
    index: '01',
    name: 'AI Process Automation',
    plain: 'Take repetitive tasks off your plate',
    chip: 'Repetitive tasks',
    guide: 'what-is-automation',
    headline: 'Take repetitive tasks off your plate',
    short:
      'Orders, invoices, reminders and reports that move along by themselves, with a person approving anything that touches money.',
    outcome:
      'Orders that arrive by email or text are entered for you, ready for QuickBooks or Xero. A person on your team approves each one before it goes into your books.',
    intro:
      'If a task follows the same steps every time, software can probably do it for you: reading an order, entering it, sending the confirmation, updating the report. We build that software, connect it to the tools you already use, and make sure a person approves anything that touches your money or your customers before it’s final.',
    seoTitle: 'AI Process Automation for Small Businesses',
    seoDescription:
      'We automate repetitive work like order entry, invoicing, follow-ups and reporting for small businesses, using the tools you already have, like QuickBooks, Xero and Shopify.',
    tags: ['Order entry', 'Invoices', 'Reminders', 'Reports'],
    signs: [
      'Someone retypes orders from emails or texts into another program.',
      'Invoices and receipts arrive as PDFs and get entered by hand.',
      'Follow-ups only happen if somebody remembers.',
      'The weekly report takes most of a morning.',
    ],
    deliverables: [
      {
        title: 'Reading documents for you',
        body: 'Invoices, purchase orders, forms and emails turned into clean data. Anything the software isn’t sure about goes to a person to check.',
      },
      {
        title: 'Tasks that run themselves',
        body: 'When something arrives, the software checks it, files it, updates the right programs and lets the right person know.',
      },
      {
        title: 'AI assistants with limits',
        body: 'Assistants that sort your inbox, draft replies or answer staff questions from your own documents. They can only do what you approve, and everything they do is logged.',
      },
      {
        title: 'Reports that write themselves',
        body: 'Daily or weekly summaries pulled from your systems and sent to your inbox before the day starts.',
      },
    ],
    steps: [
      {
        title: 'Watch how it’s done',
        body: 'We sit with whoever does the task today, shortcuts and all, and find the step that eats the most time.',
      },
      {
        title: 'Automate one task',
        body: 'We build that one task end to end and run it next to your team until the results match.',
      },
      {
        title: 'Hand you the controls',
        body: 'You get a simple log of everything it did, alerts when something needs a person, and clear instructions your team can follow.',
      },
    ],
    tools: ['QuickBooks Online', 'Xero', 'Shopify', 'Square', 'Google Workspace', 'Microsoft 365', 'Gmail and Outlook', 'Zapier', 'Make', 'n8n', 'Claude', 'GPT', 'Python'],
    faqs: [
      {
        q: 'Will the AI make mistakes?',
        a: 'Sometimes, so we plan for it. Nothing that touches your money is final until a person approves it. When the software isn’t confident about something, it stops and asks instead of guessing, and everything it does is logged, so you can see exactly what it changed.',
      },
      {
        q: 'Do we have to replace the software we use now?',
        a: 'Usually not. Most of this work is connecting the tools you already pay for. If something truly can’t be connected, we’ll tell you before you spend anything.',
      },
      {
        q: 'What does it cost to run once it’s built?',
        a: 'Mostly small monthly fees for hosting and AI usage. We measure them during the first project and tell you the number before you commit to anything bigger.',
      },
    ],
    example: 'order-desk',
    visual: 'flow',
  },
  {
    slug: 'crm-development',
    index: '02',
    name: 'CRM Systems',
    plain: 'Never lose track of a customer',
    chip: 'Customer tracking',
    guide: 'what-is-a-crm',
    headline: 'Never lose track of a customer',
    short:
      'Every enquiry, quote and follow-up in one place, set up in a tool like HubSpot or Zoho, or built for you when nothing fits.',
    outcome:
      'Enquiries from your website, Google, social media and phone calls land in one list, and follow-ups go out on time, even when someone is away.',
    intro:
      'A CRM is a shared list of your customers that remembers every conversation and reminds you what to do next. We set one up around the way your team already works, bring in enquiries from everywhere automatically, and handle the reminders people forget.',
    seoTitle: 'CRM Setup and Custom CRM Development for Small Businesses',
    seoDescription:
      'CRM setup on HubSpot, Zoho and Salesforce, or a custom CRM built for you. Every enquiry in one place, automatic follow-ups and simple reports for small businesses.',
    tags: ['Every enquiry in one place', 'Follow-up reminders', 'Quotes', 'Simple reports'],
    signs: [
      'Enquiries arrive from five places and end up in a spreadsheet, or nowhere.',
      'Nobody’s sure who last spoke to a customer, or what was promised.',
      'Follow-ups stop when someone is busy or on vacation.',
      'You tried a CRM once, and the team quietly stopped using it.',
    ],
    deliverables: [
      {
        title: 'Every enquiry in one place',
        body: 'Website forms, Google Business Profile messages, Facebook and Instagram ads, phone calls and referrals, with duplicates removed and the source noted.',
      },
      {
        title: 'Follow-ups that happen',
        body: 'Automatic emails and texts, reminders for your team, and an alert when a good lead goes quiet.',
      },
      {
        title: 'A little help from AI',
        body: 'Short summaries of calls and meetings, a suggested next step, and a score that shows which leads look most likely to buy, based on your own past sales.',
      },
      {
        title: 'Reports you’ll actually read',
        body: 'Which enquiries turned into sales, where they came from, and what’s coming up, all on one page.',
      },
    ],
    steps: [
      {
        title: 'See how you sell',
        body: 'We follow a customer’s path from first contact to payment and find the spots where people fall through.',
      },
      {
        title: 'Set it up, or build it',
        body: 'If HubSpot, Zoho or Salesforce fit, we set them up properly. If your process is unusual, we build a simple CRM that you own.',
      },
      {
        title: 'Move your contacts and train the team',
        body: 'We bring over your existing contacts and history, then show the team the few screens they’ll use every day.',
      },
    ],
    tools: ['HubSpot', 'Zoho CRM', 'Salesforce', 'Pipedrive', 'Jobber', 'Google Business Profile', 'Meta lead ads', 'Twilio (texts)', 'Calendly', 'Custom-built'],
    faqs: [
      {
        q: 'Should we use a ready-made CRM or a custom one?',
        a: 'Ready-made, most of the time. Custom only makes sense when your process would need so many workarounds that the team stops using it. We’ll recommend one after we’ve seen how you work, and explain why.',
      },
      {
        q: 'Can you move our contacts from spreadsheets or an old system?',
        a: 'Yes. We clean them up, remove duplicates and bring them over, and we keep a copy of the original so nothing is lost.',
      },
      {
        q: 'Will it work on phones?',
        a: 'Yes. If your team works on the road, we design the everyday screens for phones first.',
      },
    ],
    example: 'renovation-crm',
    visual: 'pipeline',
  },
  {
    slug: 'erp-development',
    index: '03',
    name: 'ERP Systems',
    plain: 'Run the whole business from one system',
    chip: 'Stock and orders',
    guide: 'what-is-an-erp',
    headline: 'Run the whole business from one system',
    short:
      'Stock, purchasing, orders and invoices together, on Odoo or ERPNext, or built around the way you work.',
    outcome:
      'Stock, purchasing and invoicing in one system, with numbers that match your bookkeeper’s books at month-end.',
    intro:
      'An ERP keeps the moving parts of your business in one place, so the warehouse, sales and accounts all see the same numbers. We set it up one piece at a time so nothing stops, and we keep the accounting software your bookkeeper already trusts.',
    seoTitle: 'ERP Setup and Custom ERP for Small and Growing Businesses',
    seoDescription:
      'ERP implementation on Odoo and ERPNext, or custom-built. Inventory, purchasing, orders and invoicing that sync with QuickBooks or Xero, with sales tax handled.',
    tags: ['Stock', 'Purchasing', 'Orders and invoices', 'QuickBooks and Xero sync'],
    signs: [
      'The stock count on screen doesn’t match what’s on the shelf.',
      'Sales, purchasing and accounts each keep their own numbers.',
      'Month-end means days of checking one spreadsheet against another.',
      'You’ve outgrown spreadsheets, but your bookkeeper lives in QuickBooks or Xero.',
    ],
    deliverables: [
      {
        title: 'Only the parts you need',
        body: 'Stock, purchasing, sales, production, projects or staff scheduling. We switch on only what earns its place.',
      },
      {
        title: 'Sales tax handled',
        body: 'GST, HST, PST and QST worked out on every invoice, and everything synced to QuickBooks or Xero so your bookkeeper’s routine doesn’t change.',
      },
      {
        title: 'Smart suggestions',
        body: 'Reorder suggestions based on your sales history, and an alert when a number looks wrong.',
      },
      {
        title: 'A screen for each role',
        body: 'The owner sees profit, the warehouse sees stock, the bookkeeper sees who owes what.',
      },
    ],
    steps: [
      {
        title: 'Map how things move',
        body: 'We write down how stock, money and paperwork move today, including the parts that live in one person’s head.',
      },
      {
        title: 'Roll it out in stages',
        body: 'We switch on one part at a time, usually starting with stock, and run it next to your old system until the numbers agree.',
      },
      {
        title: 'Move your data and train the team',
        body: 'Products, opening balances and open orders come across cleanly. Each person learns the screens they’ll use.',
      },
    ],
    tools: ['Odoo', 'ERPNext', 'QuickBooks Online', 'Xero', 'Shopify', 'Lightspeed', 'Square', 'Barcode scanners', 'Metabase', 'Power BI'],
    faqs: [
      {
        q: 'How long does it take?',
        a: 'It depends on how many parts and locations are involved. Because we roll it out in stages, the first part is usually working within weeks, not at the end of a year-long project.',
      },
      {
        q: 'Do we have to stop using QuickBooks or Xero?',
        a: 'No. We can keep QuickBooks or Xero as your books and send invoices and bills to it automatically.',
      },
      {
        q: 'Can it handle more than one location?',
        a: 'Yes. Stock across locations, transfers between them and reports for each one are standard.',
      },
    ],
    example: 'cabinet-erp',
    visual: 'stock',
  },
  {
    slug: 'ai-websites',
    index: '04',
    name: 'AI Websites',
    plain: 'A website that brings in customers',
    chip: 'Website',
    guide: 'do-i-need-a-new-website',
    headline: 'A website that brings in customers',
    short: 'Fast, carefully designed sites that show up on Google and answer common questions, even after hours.',
    outcome:
      'A fast site that shows up in local searches, takes bookings or payments, and answers the questions your front desk hears all day.',
    intro:
      'Your website is often the first conversation a customer has with you. We design it from a blank page, make it fast on any phone, set it up so Google understands it, and can add an assistant that answers common questions using only your own information.',
    seoTitle: 'Small Business Website Design with AI Assistants',
    seoDescription:
      'Fast, search-friendly websites for small businesses, with online booking, payments, English and French pages, and an AI assistant that answers from your own content.',
    tags: ['Custom design', 'Found on Google', 'Bookings and payments', 'English and French'],
    signs: [
      'It looks fine, but nobody finds it on Google.',
      'The same five questions arrive by phone every day.',
      'Changing one sentence means calling a developer.',
      'It’s slow on a phone.',
    ],
    deliverables: [
      {
        title: 'A design that’s yours',
        body: 'Designed from a blank page around your business and your customers, not a template with your logo dropped in.',
      },
      {
        title: 'Built to be found',
        body: 'Clean code, fast loading and pages planned around what your customers actually search for.',
      },
      {
        title: 'An assistant that knows your business',
        body: 'Answers questions from your own pages, prices and policies, and hands over to a person when it should.',
      },
      {
        title: 'The useful extras',
        body: 'Online booking, payments through Stripe, Square or Shopify, English and French pages, accessibility built in, and an editor your team can use.',
      },
    ],
    steps: [
      {
        title: 'Words first',
        body: 'We work out what visitors need to find, and in what order, and write the pages before designing anything.',
      },
      {
        title: 'Design and build',
        body: 'You see real pages in a browser early on, not static pictures, and we refine them together.',
      },
      {
        title: 'Launch and check in',
        body: 'We set up visitor stats and Google Search Console, then check in a month after launch to see what’s working.',
      },
    ],
    tools: ['Astro', 'Next.js', 'WordPress', 'Webflow', 'Shopify', 'Stripe', 'Square', 'Sanity', 'Cloudflare', 'Google Search Console'],
    faqs: [
      {
        q: 'Can we update the site ourselves?',
        a: 'Yes. Every site comes with an easy editor for the pages you change most, and a short walkthrough for your team.',
      },
      {
        q: 'Will the AI assistant make things up?',
        a: 'We limit it to your own content, and tell it to say “I don’t know” and offer a person for anything else. Every conversation is saved so you can see what customers ask.',
      },
      {
        q: 'Do you build online stores?',
        a: 'Yes, usually on Shopify, or custom-built when you need pricing, stock or checkout rules a platform can’t handle.',
      },
    ],
    example: 'clinic-site',
    visual: 'chat',
  },
  {
    slug: 'ai-video-generation',
    index: '05',
    name: 'AI Video Generation',
    plain: 'Video, without the film crew',
    chip: 'Video',
    guide: 'what-is-ai-video',
    headline: 'Video, without the film crew',
    short: 'Product videos, ads, explainers and training videos made with AI tools and finished by people.',
    outcome:
      'A short video for every product you sell, in English and French and in the right shape for each platform, made from one spreadsheet.',
    intro:
      'Most businesses need far more video than they can film. We use AI tools to create scenes, voices and variations, keep your real products accurate, and edit everything together properly. A person checks every frame before you see it.',
    seoTitle: 'AI Video Production for Small Businesses',
    seoDescription:
      'Product videos, ads, explainers and training videos made with AI tools, with English and French voiceovers, in every format you need.',
    tags: ['Product videos', 'Ads', 'English and French', 'How-to videos'],
    signs: [
      'Every product needs a video, and the budget covers five.',
      'Your ads need ten versions to test, and you have one.',
      'Training videos are out of date soon after they’re filmed.',
      'You need the same video in English and French.',
    ],
    deliverables: [
      {
        title: 'Product videos',
        body: 'Videos made from your product photos and details, in a consistent style across everything you sell.',
      },
      {
        title: 'Ad versions',
        body: 'One idea, many cuts: different openings, lengths and shapes for Instagram, TikTok and YouTube.',
      },
      {
        title: 'Presenters and voiceovers',
        body: 'AI presenters and natural voiceovers in English and French, or your own voice, with your permission.',
      },
      {
        title: 'Explainers and training',
        body: 'How-to and training videos that can be updated in an afternoon when something changes.',
      },
    ],
    steps: [
      {
        title: 'Script and plan',
        body: 'We agree on the message, the look and a shot list before anything is made.',
      },
      {
        title: 'Create and edit',
        body: 'AI-made scenes, your real product shots and the voiceover are edited together properly.',
      },
      {
        title: 'Review and make versions',
        body: 'You review a first cut, then we make the other lengths, languages and formats in one go.',
      },
    ],
    tools: ['Veo', 'Runway', 'Kling', 'ElevenLabs', 'HeyGen', 'Midjourney', 'DaVinci Resolve', 'After Effects', 'CapCut'],
    faqs: [
      {
        q: 'Will it look obviously AI-made?',
        a: 'Not when it’s done carefully. We use AI for what it’s good at, edit everything else the traditional way, and check every frame.',
      },
      {
        q: 'Will our products look right?',
        a: 'Yes. We work from your real photos so the product stays accurate. AI-made scenes go around it, never in place of it.',
      },
      {
        q: 'Who owns the finished videos?',
        a: 'You do, along with the scripts and project files. We check that every tool we use allows commercial use.',
      },
    ],
    example: 'catalogue-video',
    visual: 'frames',
  },
];

export type Capability = { code: string; title: string; body: string };

/** Everything else we can take on, usually alongside a core service. */
export const capabilities: Capability[] = [
  { code: 'A.01', title: 'AI assistants', body: 'Helpers that answer your team’s questions from your own manuals and documents.' },
  { code: 'A.02', title: 'Text and email automation', body: 'Order updates, appointment reminders and replies sent by text or email, automatically.' },
  { code: 'A.03', title: 'Document reading', body: 'Invoices, contracts and forms turned into clean information you can search.' },
  { code: 'A.04', title: 'Chat and phone assistants', body: 'Website chat and phone answering, in English and French.' },
  { code: 'B.01', title: 'Connecting your apps', body: 'QuickBooks, Xero, Shopify, Square, Stripe, Google Workspace and most other business software.' },
  { code: 'B.02', title: 'Tools for your team', body: 'Simple screens for approvals, schedules, checklists and customer or supplier portals.' },
  { code: 'B.03', title: 'Web and mobile apps', body: 'Apps for your customers, on phones and on the web.' },
  { code: 'B.04', title: 'Dashboards', body: 'Your key numbers on one screen, updated automatically.' },
  { code: 'C.01', title: 'Moving your data', body: 'Years of spreadsheets and old records moved into a system that can use them.' },
  { code: 'C.02', title: 'Updating old software', body: 'Older systems documented and rebuilt without stopping the business.' },
  { code: 'C.03', title: 'Checks and testing', body: 'Security reviews and testing for software you already have.' },
  { code: 'C.04', title: 'Hosting and backups', body: 'Reliable hosting, backups and monitoring, in Canadian data centres if you need them.' },
  { code: 'D.01', title: 'Getting found on Google', body: 'Search audits and content plans that help the right people find you.' },
  { code: 'D.02', title: 'Writing and presentations', body: 'Proposals, product descriptions, decks and guides, written and designed.' },
  { code: 'D.03', title: 'Making sense of your data', body: 'Your sales or customer data looked at closely to answer a specific question.' },
  { code: 'D.04', title: 'AI training for teams', body: 'Hands-on workshops so your team can use AI tools well, and safely.' },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
