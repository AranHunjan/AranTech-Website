/**
 * Industry pages (/industries/<slug>/).
 *
 * Each page answers "what would this look like in a business like mine?"
 * in short chunks. Keep every claim true to what we actually build: link
 * builds to a real service, and only point to examples that exist.
 */
export type Industry = {
  slug: string;
  name: string; // "Accounting and bookkeeping firms"
  short: string; // short label for chips and cards
  headline: string; // the page's H1, phrased the way people search
  lede: string;
  timeSinks: string[]; // where the hours go
  builds: { title: string; body: string; service: string }[]; // what we'd set up
  before: string;
  after: string;
  inCharge: string; // how a person stays in charge in this industry
  tools: string[];
  examples: string[]; // example slugs from examples.ts
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
};

export const industries: Industry[] = [
  {
    slug: 'accounting-and-bookkeeping',
    name: 'Accounting and bookkeeping firms',
    short: 'Accounting firms',
    headline: 'AI automation for accounting and bookkeeping firms',
    lede: 'Less time chasing clients for paperwork and typing receipts into QuickBooks. More time on the work clients actually pay you for.',
    timeSinks: [
      'Emailing clients again and again for missing slips, statements and receipts.',
      'Typing bills and receipts into QuickBooks Online or Xero by hand.',
      'Keeping track of who has sent what, and which files are still waiting.',
      'Answering the same client questions every tax season.',
    ],
    builds: [
      {
        title: 'Document chasing that runs itself',
        body: 'The system knows what each client still owes you and sends polite reminders by email or text until it arrives, then stops on its own.',
        service: 'ai-process-automation',
      },
      {
        title: 'Bills and receipts read for you',
        body: 'Invoices and receipts are read and drafted as entries for QuickBooks Online or Xero. Your staff approve each one before anything is posted.',
        service: 'ai-process-automation',
      },
      {
        title: 'Every client and deadline in one list',
        body: 'Who you’re waiting on, what stage each file is at, and what’s due this week, without a spreadsheet nobody trusts.',
        service: 'crm-development',
      },
    ],
    before:
      'A client says they sent everything. Someone digs through the inbox, finds two slips missing, emails again, waits, then types forty receipts into QuickBooks.',
    after:
      'Missing documents are chased automatically. Receipts arrive already drafted as entries, and a bookkeeper approves them in a few clicks.',
    inCharge:
      'Nothing goes into a client’s books until a person on your team approves it, and every change is logged, so you can always see what the system did. We use business versions of AI tools that don’t learn from your data, and can host in Canadian data centres.',
    tools: ['QuickBooks Online', 'Xero', 'Gmail', 'Outlook', 'Google Drive', 'OneDrive', 'Microsoft 365'],
    examples: ['order-desk'],
    faqs: [
      {
        q: 'Is it safe to use AI with client financial records?',
        a: 'It can be, if it’s set up carefully. We use business versions of AI tools that don’t learn from your data, give the system access only to what each task needs, and keep records in your own accounts. A person approves every entry before it’s posted.',
      },
      {
        q: 'Do we have to change our accounting software?',
        a: 'No. We work with QuickBooks Online and Xero as they are. Your team keeps working the way they know.',
      },
      {
        q: 'Where do we start?',
        a: 'Usually with document chasing or receipt entry, whichever eats more of your week. It’s a small first project at a fixed price, so you see results before deciding on anything bigger.',
      },
    ],
    seoTitle: 'AI Automation for Accounting and Bookkeeping Firms',
    seoDescription:
      'Automate document chasing and receipt entry into QuickBooks Online or Xero. Built for Canadian accounting and bookkeeping firms, with a person approving every entry.',
  },
  {
    slug: 'trades-and-contractors',
    name: 'Trades and contractors',
    short: 'Trades and contractors',
    headline: 'Automation and CRM for trades and contractors',
    lede: 'Reply to every enquiry while you’re on the job, follow up on every quote, and stop running the business from your text messages.',
    timeSinks: [
      'Calls and messages missed while you’re on a job site.',
      'Quotes that go out late, then never get followed up.',
      'Enquiries spread across texts, email, Google and review sites.',
      'Chasing unpaid invoices and asking happy customers for reviews.',
    ],
    builds: [
      {
        title: 'Every enquiry in one list',
        body: 'Website forms, Google, review sites and calls land in one place, with where each one came from.',
        service: 'crm-development',
      },
      {
        title: 'Instant replies and quote follow-ups',
        body: 'New enquiries get a text right away with a link to book a visit. Quotes with no answer get a friendly nudge after a few days.',
        service: 'ai-process-automation',
      },
      {
        title: 'A website that brings in local jobs',
        body: 'Fast on a phone, set up for local search, with a page for each service you offer and the areas you cover.',
        service: 'ai-websites',
      },
    ],
    before:
      'A homeowner calls while you’re on a roof. By the time you call back that evening, they’ve booked someone else.',
    after:
      'They get a text within a minute with a link to book a site visit. The enquiry is waiting in your list, and the quote follow-up is already scheduled.',
    inCharge:
      'You set the prices and write the quotes. The system only sends the messages you’ve approved, and you can see every one it sent.',
    tools: ['Jobber', 'HubSpot', 'QuickBooks Online', 'Google Business Profile', 'Calendly', 'Twilio (texts)'],
    examples: ['renovation-crm'],
    faqs: [
      {
        q: 'We’re on job sites all day. Is this going to be complicated?',
        a: 'No. It works from your phone, and most of it runs in the background. If you can read a text, you can use it.',
      },
      {
        q: 'Do we have to stop using Jobber or our current software?',
        a: 'No. We connect to what you already use, like Jobber or QuickBooks, so won jobs land where your crews already look.',
      },
      {
        q: 'Can it answer the phone?',
        a: 'We can set up a text-back for missed calls, or a phone assistant that takes messages and books site visits. Anything it can’t handle goes to you.',
      },
    ],
    seoTitle: 'Automation and CRM for Trades and Contractors',
    seoDescription:
      'Missed-call text-back, one list for every enquiry, automatic quote follow-ups and local websites for Canadian trades, renovation and home service businesses.',
  },
  {
    slug: 'restaurants-cafes-and-bakeries',
    name: 'Restaurants, cafés and bakeries',
    short: 'Restaurants and bakeries',
    headline: 'Online ordering and automation for restaurants, cafés and bakeries',
    lede: 'Take orders and payments on your own website, keep every order in one place, and spend less time answering the same messages.',
    timeSinks: [
      'Taking orders by phone, text and direct message, then writing them down.',
      'Back-and-forth on custom orders and catering quotes.',
      'Answering the same questions about hours, menus and pickup.',
      'Keeping track of which orders are paid, ready or picked up.',
    ],
    builds: [
      {
        title: 'Ordering and payment on your own website',
        body: 'Customers order and pay online, and every order is recorded automatically. No delivery-app commission on orders from your own site.',
        service: 'ai-websites',
      },
      {
        title: 'One dashboard for every order',
        body: 'See what’s due, what’s paid and what’s ready, and manage custom orders and quote requests in the same place.',
        service: 'ai-websites',
      },
      {
        title: 'Confirmations and reminders that send themselves',
        body: 'Customers get an order confirmation and a pickup reminder by email or text, without anyone typing them.',
        service: 'ai-process-automation',
      },
    ],
    before:
      'Orders come in by Instagram, text and phone. They’re written on paper, payments are checked by hand, and a busy weekend means something gets missed.',
    after:
      'Customers order and pay on your site. Every order shows up on one dashboard, and confirmations go out on their own.',
    inCharge:
      'You decide what’s on the menu, what custom orders you accept and what they cost. If you add an assistant, it answers from your own menu and policies, and passes allergy questions to a person.',
    tools: ['Square', 'Stripe', 'Shopify', 'Google Business Profile', 'Instagram', 'QuickBooks Online'],
    examples: ['crumbs-and-cravings', 'order-desk'],
    faqs: [
      {
        q: 'We’re a small home bakery. Is this too much for us?',
        a: 'No. We built online ordering and an order dashboard for Crumbs & Cravings, a home bakery. We start with whatever saves you the most time and keep it simple.',
      },
      {
        q: 'Do we still pay a commission on every order?',
        a: 'Not on orders from your own website. You pay the payment processor’s standard card fees, like Square or Stripe, and the hosting.',
      },
      {
        q: 'Can customers request custom cakes or catering?',
        a: 'Yes. A quote request form can collect the details you need, like date, size and flavours, so you’re not going back and forth by text.',
      },
    ],
    seoTitle: 'Online Ordering for Restaurants, Cafés and Bakeries',
    seoDescription:
      'Online ordering and payment on your own website, one dashboard for every order, and automatic confirmations for Canadian restaurants, cafés and bakeries.',
  },
  {
    slug: 'wholesale-and-distribution',
    name: 'Wholesale and distribution',
    short: 'Wholesale and distribution',
    headline: 'Order automation for wholesalers and distributors',
    lede: 'Orders that arrive by email, text and PDF, read and priced for you, with stock and invoices kept in step.',
    timeSinks: [
      'Retyping orders from emails, texts and PDF purchase orders.',
      'Checking stock before you can confirm an order.',
      'Looking up each customer’s prices and terms.',
      'Turning orders into invoices and chasing payment.',
    ],
    builds: [
      {
        title: 'An order desk that reads every order',
        body: 'Informal messages and PDF purchase orders are read, matched to your products and priced. Anything uncertain is flagged for a person.',
        service: 'ai-process-automation',
      },
      {
        title: 'Stock, purchasing and invoices in one system',
        body: 'You see what’s in stock before you confirm, and purchase requests are drafted when items run low.',
        service: 'erp-development',
      },
      {
        title: 'A reorder portal for regular customers',
        body: 'Regular customers see their own prices and past orders, and reorder in a few taps.',
        service: 'erp-development',
      },
    ],
    before:
      'Two people spend most of the day typing orders into QuickBooks. Mistakes only show up as wrong deliveries.',
    after:
      'Orders are read and priced in seconds. A person approves each one with one click, and it becomes an invoice with sales tax worked out.',
    inCharge:
      'Every order is approved by a person before it’s invoiced, and purchase requests wait for someone to sign off. Everything the system does is logged.',
    tools: ['QuickBooks Online', 'Xero', 'Odoo', 'ERPNext', 'Shopify', 'Gmail', 'Outlook', 'Twilio (texts)'],
    examples: ['order-desk'],
    faqs: [
      {
        q: 'Our customers order by text with no product codes. Can software really read that?',
        a: 'Yes. That’s exactly the messy part AI is good at. Try the order desk on our homepage: it reads informal orders, typos included, and flags anything it isn’t sure about.',
      },
      {
        q: 'Can it handle different prices for different customers?',
        a: 'Yes. The system uses each customer’s own price list and terms when it prices an order.',
      },
      {
        q: 'Do we have to replace QuickBooks?',
        a: 'No. Approved orders become invoices in QuickBooks Online or Xero, so your bookkeeper keeps working the same way.',
      },
    ],
    seoTitle: 'Order Automation for Wholesalers and Distributors',
    seoDescription:
      'Read orders from email, text and PDF purchase orders automatically, price them, check stock and create invoices in QuickBooks or Xero, with a person approving each one.',
  },
  {
    slug: 'manufacturing-and-workshops',
    name: 'Manufacturers and workshops',
    short: 'Manufacturers and workshops',
    headline: 'Business systems for small manufacturers and workshops',
    lede: 'Materials, jobs and invoicing in one system, so you know what each job really costs and month-end stops taking a week.',
    timeSinks: [
      'Materials tracked in one spreadsheet, jobs in another, invoices somewhere else.',
      'Guessing what a job actually cost once it’s done.',
      'Ordering materials by hand, often too late.',
      'A week of reconciling at the end of every month.',
    ],
    builds: [
      {
        title: 'Materials, jobs and invoicing in one place',
        body: 'Stock, job costing and production in one system, with barcode scanning on the shop floor if you want it.',
        service: 'erp-development',
      },
      {
        title: 'Purchase requests drafted for you',
        body: 'When materials run low, a purchase request is drafted automatically and waits for someone to approve it.',
        service: 'erp-development',
      },
      {
        title: 'Profit per job on one screen',
        body: 'An owner’s dashboard that shows what each job made, and who still owes you money.',
        service: 'erp-development',
      },
    ],
    before:
      'At month-end, someone spends days making the materials sheet, the jobs sheet and QuickBooks agree. Nobody is sure which jobs made money.',
    after:
      'Materials are used against real jobs as the work happens. Invoices sync to QuickBooks, and month-end is a review instead of a rebuild.',
    inCharge:
      'Purchase requests and invoices are approved by a person. The system does the tracking and the arithmetic, and people make the decisions.',
    tools: ['ERPNext', 'Odoo', 'QuickBooks Online', 'Xero', 'Barcode scanners', 'Metabase', 'Power BI'],
    examples: ['cabinet-erp'],
    faqs: [
      {
        q: 'Will we have to stop production while we switch systems?',
        a: 'No. We set it up one piece at a time, usually starting with stock, so the business keeps running.',
      },
      {
        q: 'Is a system like this overkill for a shop our size?',
        a: 'Sometimes it is. If QuickBooks or Xero already covers you, we’ll say so. It starts paying off when spreadsheets can’t keep stock, jobs and invoices in agreement.',
      },
      {
        q: 'Can our bookkeeper keep using QuickBooks?',
        a: 'Yes. Invoices and bills sync to QuickBooks Online or Xero, so their routine doesn’t change.',
      },
    ],
    seoTitle: 'ERP and Automation for Small Manufacturers',
    seoDescription:
      'Materials, job costing and invoicing in one system for small Canadian manufacturers and workshops, synced to QuickBooks or Xero, with purchase requests for approval.',
  },
  {
    slug: 'clinics-and-wellness',
    name: 'Clinics and wellness practices',
    short: 'Clinics',
    headline: 'Websites, booking and reminders for clinics and wellness practices',
    lede: 'Fewer phone calls about hours and parking, fewer no-shows, and a website that helps new patients book.',
    timeSinks: [
      'The front desk answering the same questions all day.',
      'Patients who forget their appointments.',
      'Booking back-and-forth by phone and email.',
      'A website that’s hard to find on Google and hard to use on a phone.',
    ],
    builds: [
      {
        title: 'A website that books appointments',
        body: 'A fast English and French site with a page for each practitioner and treatment, connected to the booking system you already use.',
        service: 'ai-websites',
      },
      {
        title: 'An assistant for the common questions',
        body: 'Answers questions about hours, prices, parking and billing from your own information, and helps people book. It never gives medical advice.',
        service: 'ai-websites',
      },
      {
        title: 'Reminder texts before every visit',
        body: 'Patients get a reminder the day before, with an easy way to reschedule instead of not showing up.',
        service: 'ai-process-automation',
      },
    ],
    before:
      'The phone rings all morning with questions about parking and direct billing. Two patients don’t show up, and the website still lists last year’s hours.',
    after:
      'Common questions are answered on the website, patients book online, and reminders go out automatically the day before.',
    inCharge:
      'The assistant only uses your public information. It never asks for health information, never gives medical advice, and sends anything clinical to your staff.',
    tools: ['Your booking system', 'Google Business Profile', 'Twilio (texts)', 'Google Workspace', 'Microsoft 365'],
    examples: ['clinic-site'],
    faqs: [
      {
        q: 'Can the assistant see patient records?',
        a: 'No. It answers from your public information, like hours, services, prices and directions. Clinical questions go to your staff.',
      },
      {
        q: 'Do we have to change our booking software?',
        a: 'Usually not. We connect the website to the booking system you already use wherever it allows it.',
      },
      {
        q: 'Can the site be in English and French?',
        a: 'Yes. We build bilingual sites, with each language set up properly for search.',
      },
    ],
    seoTitle: 'Clinic Websites, Online Booking and Reminders',
    seoDescription:
      'Fast bilingual clinic websites with online booking, an assistant for common questions and reminder texts, for Canadian clinics and wellness practices.',
  },
  {
    slug: 'retail-and-online-stores',
    name: 'Shops and online stores',
    short: 'Shops and online stores',
    headline: 'Automation and AI video for shops and online stores',
    lede: 'Video and descriptions for every product, stock that matches online and in store, and fewer “where’s my order?” emails.',
    timeSinks: [
      'Writing descriptions and making videos for every product.',
      'Keeping stock right between the shop and the website.',
      'Answering “where’s my order?” over and over.',
      'Posting something new on social media every week.',
    ],
    builds: [
      {
        title: 'Video for your whole catalogue',
        body: 'A short video for every product, in tall, square and wide formats, built around your real product photos.',
        service: 'ai-video-generation',
      },
      {
        title: 'Stock that stays in step',
        body: 'Your online store and your point-of-sale system share one stock count, so you don’t sell what you don’t have.',
        service: 'erp-development',
      },
      {
        title: 'Order questions answered for you',
        body: 'Customers get order updates automatically, and an assistant on your site answers common questions from your own policies.',
        service: 'ai-process-automation',
      },
    ],
    before:
      'Twelve of 150 products have a video. Stock is updated by hand at the end of the day, and the inbox is full of order questions.',
    after:
      'Every product has a video and a description your team approved. Stock syncs as sales happen, and customers get updates without asking.',
    inCharge:
      'Your team approves every script, description and video before it goes live. Refunds and anything involving money stay with a person.',
    tools: ['Shopify', 'Square', 'Lightspeed', 'Stripe', 'QuickBooks Online', 'Instagram', 'TikTok'],
    examples: ['catalogue-video'],
    faqs: [
      {
        q: 'Will AI video make our products look fake?',
        a: 'Not if it’s done properly. We build scenes around your real product photos, keep the products accurate, and a person checks every frame before you see it.',
      },
      {
        q: 'Can it keep Shopify and our in-store system in sync?',
        a: 'Usually, yes. We connect your online store to point-of-sale systems like Square or Lightspeed so both share one stock count.',
      },
      {
        q: 'Can it answer “where’s my order?” emails?',
        a: 'Yes. Customers get updates automatically, and the assistant can look up an order’s status instead of a person doing it.',
      },
    ],
    seoTitle: 'Automation and AI Video for Shops and Online Stores',
    seoDescription:
      'AI product video for your whole catalogue, stock synced between Shopify and in-store, and automatic order updates for Canadian retailers and online stores.',
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
