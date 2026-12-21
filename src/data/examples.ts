/**
 * Worked examples.
 *
 * These are concept builds: realistic scenarios designed end to end to show
 * how AranTech approaches a problem. They are labelled as concepts everywhere
 * they appear. When real client work can be published, add it here with
 * `kind: 'client'` and the label changes automatically.
 */
export type Example = {
  slug: string;
  kind: 'concept' | 'client';
  title: string;
  sector: string;
  services: string[]; // service slugs
  summary: string;
  problem: string;
  build: string[];
  stack?: string[];
  scope?: string;
  /** Live link for client work */
  url?: string;
  /** Client name, shown on the title card for client work */
  client?: string;
  /** What changed, as reported by the client (never invented) */
  results?: string[];
  /** What's planned next with this client */
  next?: string;
  /** The client's own words, used with permission (lightly edited for grammar only) */
  quote?: { text: string; who: string };
  visual: 'flow' | 'pipeline' | 'stock' | 'chat' | 'frames' | 'site';
};

export const examples: Example[] = [
  {
    slug: 'crumbs-and-cravings',
    kind: 'client',
    client: 'Crumbs & Cravings',
    title: 'Online ordering for Crumbs & Cravings',
    sector: 'Home bakery',
    services: ['ai-websites', 'ai-process-automation'],
    summary:
      'A website for a home bakery where customers order and pay online, with an admin dashboard to manage every order.',
    problem:
      'Crumbs & Cravings, a home bakery, needed a website where customers could order and pay online, and one place to see and manage those orders.',
    build: [
      'A website for the bakery, live at crumbsandcravings.ca, set up to show up on Google.',
      'Online ordering, with payment taken at checkout.',
      'Every paid order recorded and processed.',
      'An admin dashboard where the owner sees and manages all orders.',
    ],
    results: [
      'Orders went up after the site launched and the bakery started showing up on Google.',
      'Quote requests now come in almost every day.',
    ],
    next: 'A cake builder, so customers can design their own cakes right on the website.',
    quote: {
      text: 'For the first couple of weeks after the website launched, not much changed, and I was a little discouraged. But once the first order came in, my dashboard filled up with quote requests and orders booked two months ahead.',
      who: 'Owner, Crumbs & Cravings',
    },
    url: 'https://crumbsandcravings.ca',
    visual: 'site',
  },
  {
    slug: 'order-desk',
    kind: 'concept',
    title: 'An order desk that runs itself',
    sector: 'Food service supply',
    services: ['ai-process-automation', 'erp-development'],
    summary:
      'Orders arrive by email, text and PDF. Software reads them, matches every line to the product list and drafts the invoice and confirmation without anyone retyping a thing. A person approves each order with one click.',
    problem:
      'A supplier to cafés and restaurants gets orders by email, text message and PDF purchase order. Two people spend most of the day typing them into QuickBooks, and mistakes only show up as wrong deliveries.',
    build: [
      'Software watches the inbox and the text line, and reads every order, even quick, informal messages.',
      'Each line is matched to the product list, and every order goes to a one-screen check. Anything uncertain is flagged.',
      'Approved orders become invoices in QuickBooks, with HST worked out item by item.',
      'The customer gets a confirmation with the delivery date.',
    ],
    stack: ['Email and SMS intake', 'Python', 'AI document reading', 'QuickBooks Online', 'Twilio'],
    scope: 'Typical build: 4–6 weeks',
    visual: 'flow',
  },
  {
    slug: 'renovation-crm',
    kind: 'concept',
    title: 'One list for every renovation enquiry',
    sector: 'Home services',
    services: ['crm-development', 'ai-process-automation'],
    summary:
      'Enquiries from the website, Google, review sites and phone calls land in one place. Every lead gets a reply within minutes, and quotes don’t go cold.',
    problem:
      'A renovation company gets enquiries from its website, Google, review sites, referrals and phone calls. They live in inboxes and a shared spreadsheet, quotes go out late, and nobody can say which source brings in the best jobs.',
    build: [
      'Every enquiry lands in one list with its source attached.',
      'New leads get a text right away with a link to book a site visit.',
      'Quotes that haven’t had an answer get a friendly follow-up after a few days.',
      'Won jobs move straight into the scheduling software the crews already use.',
    ],
    stack: ['HubSpot', 'Twilio', 'Calendly', 'Jobber', 'Google Business Profile'],
    scope: 'Typical build: 3–5 weeks',
    visual: 'pipeline',
  },
  {
    slug: 'clinic-site',
    kind: 'concept',
    title: 'A clinic website that books its own appointments',
    sector: 'Physiotherapy clinic',
    services: ['ai-websites'],
    summary:
      'A fast English and French site with a page for every practitioner and treatment, online booking, and an assistant that answers the front desk’s most common questions.',
    problem:
      'A clinic’s phone rings all day with questions about hours, prices, parking and insurance billing. The website is a brochure that hasn’t changed in years and barely shows up in local search.',
    build: [
      'A fast English and French site with a page for each practitioner and treatment, set up for local search.',
      'Online booking connected to the clinic’s existing scheduling software.',
      'An assistant that answers from the clinic’s own information and helps people book. It never gives medical advice.',
      'Reminder texts the day before each appointment.',
    ],
    stack: ['Astro', 'Sanity CMS', 'Clinic booking system', 'AI with your own content', 'Twilio'],
    scope: 'Typical build: 3–4 weeks',
    visual: 'chat',
  },
  {
    slug: 'catalogue-video',
    kind: 'concept',
    title: 'Product videos for an entire catalogue',
    sector: 'Online home goods store',
    services: ['ai-video-generation', 'ai-process-automation'],
    summary:
      'A spreadsheet of products drives a process that writes, creates, voices and exports a short video for every item, in three shapes and two languages.',
    problem:
      'An online store with 150 products has proper video for twelve of them. Shoots are expensive, and social media needs something new every week.',
    build: [
      'One product spreadsheet drives everything: details, photos and the main selling points for each item.',
      'Scripts are drafted for each product in the brand’s voice and approved in the same spreadsheet.',
      'Scenes are created around the real product photos, with voiceover in English and French.',
      'Videos are exported in tall, square and wide formats, named and ready to post.',
    ],
    stack: ['Google Sheets', 'AI scriptwriting', 'Veo / Runway', 'ElevenLabs', 'DaVinci Resolve', 'Shopify'],
    scope: 'Typical build: 2–3 weeks to set up',
    visual: 'frames',
  },
  {
    slug: 'cabinet-erp',
    kind: 'concept',
    title: 'Month-end without a week of reconciling',
    sector: 'Custom cabinet shop',
    services: ['erp-development', 'ai-process-automation'],
    summary:
      'Materials, jobs and invoicing in one system, synced to QuickBooks, with purchase requests drafted automatically when materials run low, ready for someone to approve.',
    problem:
      'A 40-person cabinet shop tracks materials in one spreadsheet, jobs in another and invoices in QuickBooks. Every month-end is a week of making the three agree.',
    build: [
      'ERPNext for materials, job costing and production, with barcode scanning in the shop.',
      'Purchase requests drafted automatically when materials run low, for someone to approve.',
      'Invoices and bills synced to QuickBooks, so the bookkeeper keeps working the way they know.',
      'An owner’s dashboard showing the profit on each job and who still owes money.',
    ],
    stack: ['ERPNext', 'QuickBooks Online', 'Python', 'Metabase', 'Barcode scanners'],
    scope: 'Typical build: 8–12 weeks, in stages',
    visual: 'stock',
  },
];

export const clientWork = examples.filter((e) => e.kind === 'client');
export const concepts = examples.filter((e) => e.kind === 'concept');

export const exampleBySlug = (slug: string) => examples.find((e) => e.slug === slug);
