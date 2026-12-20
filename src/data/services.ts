export type Deliverable = { title: string; body: string };
export type Step = { title: string; body: string };
export type QA = { q: string; a: string };

export type Service = {
  slug: string;
  index: string;
  name: string;
  /** Keyword-led headline for the service page */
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
    headline: 'AI process automation for the work that eats your week',
    short:
      'Orders, invoices, follow-ups and reports that move by themselves, with a person checking the parts that matter.',
    outcome:
      'WhatsApp, email and PDF orders become Tally invoices without anyone retyping them, with a review screen for anything unclear.',
    intro:
      'Most operations work is a chain of small, predictable steps: read the email, find the customer, type the order, send the update. We hand those steps to software that reads documents, makes routine decisions and passes anything unusual to someone on your team.',
    seoTitle: 'AI Process Automation Services: Workflow & Document Automation',
    seoDescription:
      'We automate repetitive operations work such as order entry, invoice processing, follow-ups and reporting, using AI and integrations with the tools you already use.',
    tags: ['Document extraction', 'Workflows', 'AI agents', 'Reporting'],
    signs: [
      'Someone re-types order details from email or WhatsApp into another system.',
      'Invoices and purchase orders arrive as PDFs and get keyed in by hand.',
      'Follow-ups only happen if somebody remembers to send them.',
      'The Monday report takes most of Monday.',
    ],
    deliverables: [
      {
        title: 'Document extraction',
        body: 'Invoices, POs, KYC documents, forms and emails read into structured data. Every field carries a confidence score, and anything uncertain goes to a review queue.',
      },
      {
        title: 'Workflow automation',
        body: 'Multi-step flows across your tools: when this arrives, check that, create this, tell them. Built on n8n, Make or plain code, whichever suits the job and your budget.',
      },
      {
        title: 'AI agents with guardrails',
        body: 'Agents that sort inboxes, draft replies or answer staff questions from your documents. They can only take the actions you approve, and every action is logged.',
      },
      {
        title: 'Reports that build themselves',
        body: 'Daily and weekly reports pulled from your systems and delivered to email or WhatsApp before the working day starts.',
      },
    ],
    steps: [
      {
        title: 'Map the real process',
        body: 'We watch the work as it actually happens, workarounds included, and find the step that costs the most hours.',
      },
      {
        title: 'Automate one flow',
        body: 'We build that flow end to end and run it next to your team until its output matches theirs.',
      },
      {
        title: 'Hand over the controls',
        body: 'You get a log of every run, failures routed to a named person, and plain-English documentation of what does what.',
      },
    ],
    tools: [
      'n8n',
      'Make',
      'Zapier',
      'Python',
      'Node.js',
      'Claude',
      'GPT',
      'Gemini',
      'Open-source LLMs',
      'Google Workspace',
      'Microsoft 365',
      'WhatsApp Business API',
      'Tally',
      'Zoho',
    ],
    faqs: [
      {
        q: 'Will the AI make mistakes with our data?',
        a: 'Sometimes, so we design for it. Each extracted field has a confidence score. Anything below the threshold you set goes to a person for a quick check before it reaches your books.',
      },
      {
        q: 'Do we have to replace the software we use now?',
        a: 'Usually not. Most automation work is connecting the tools you already pay for. If something really can’t be connected, we’ll tell you before you spend anything.',
      },
      {
        q: 'What does it cost to run once it’s built?',
        a: 'Running costs are mostly AI model usage and hosting. We measure them during the pilot and give you a cost per thousand runs, so you know the number before you commit.',
      },
    ],
    example: 'order-desk',
    visual: 'flow',
  },
  {
    slug: 'crm-development',
    index: '02',
    name: 'CRM Systems',
    headline: 'CRMs your sales team will actually open',
    short:
      'Leads, follow-ups and customer history in one place, set up on Zoho, HubSpot or Salesforce, or built from scratch when nothing fits.',
    outcome:
      'Enquiries from Instagram, IndiaMART, JustDial and your website land in one pipeline, and follow-ups go out on time even when someone’s on leave.',
    intro:
      'A CRM only works if people use it. We set it up around the way your team already sells, pull in leads from every channel automatically, and take care of the follow-ups people forget.',
    seoTitle: 'Custom CRM Development & CRM Implementation',
    seoDescription:
      'Custom CRM development and CRM setup on Zoho, HubSpot and Salesforce. Lead capture, WhatsApp follow-ups, pipelines and reporting shaped around how your team sells.',
    tags: ['Lead capture', 'Pipelines', 'WhatsApp follow-ups', 'Sales reporting'],
    signs: [
      'Leads arrive from five places and end up in a spreadsheet.',
      'Nobody is sure who last spoke to a customer, or what was promised.',
      'Follow-ups stop when someone goes on leave.',
      'You bought a CRM, and the team quietly went back to WhatsApp.',
    ],
    deliverables: [
      {
        title: 'Lead capture from every channel',
        body: 'Website forms, Instagram and Facebook lead ads, IndiaMART, JustDial, calls and walk-ins, deduplicated into one pipeline with the source attached.',
      },
      {
        title: 'Follow-ups that actually happen',
        body: 'Automatic WhatsApp and email sequences, reminders for the salesperson, and an alert when a promising lead goes quiet.',
      },
      {
        title: 'AI on every record',
        body: 'Call and meeting summaries, lead scores learned from your own closed deals, and a suggested next step written straight into the CRM.',
      },
      {
        title: 'Reports the owner reads',
        body: 'Pipeline value, conversion by source and activity per salesperson, on a dashboard that keeps itself up to date.',
      },
    ],
    steps: [
      {
        title: 'Audit how you sell',
        body: 'We map every route a lead takes, from first enquiry to payment, and the points where they drop out.',
      },
      {
        title: 'Configure or build',
        body: 'If Zoho, HubSpot or Salesforce fit, we configure them properly. If your process is unusual, we build a lean CRM that you own outright.',
      },
      {
        title: 'Migrate and train',
        body: 'We move your existing contacts and history across, then train the team on the few screens they’ll use every day.',
      },
    ],
    tools: [
      'Zoho CRM',
      'HubSpot',
      'Salesforce',
      'Custom (Postgres + TypeScript)',
      'WhatsApp Business API',
      'Meta Lead Ads',
      'IndiaMART',
      'Exotel',
      'Google Sheets',
      'Looker Studio',
    ],
    faqs: [
      {
        q: 'Should we use an off-the-shelf CRM or a custom one?',
        a: 'Off-the-shelf when it fits, which is most of the time. Custom when your process would need so many workarounds that the team stops using it. We recommend one after the audit, and explain why.',
      },
      {
        q: 'Can you move our data from spreadsheets or an old CRM?',
        a: 'Yes. We clean, deduplicate and import it, and keep the original export so nothing is lost.',
      },
      {
        q: 'Will it work on phones?',
        a: 'Yes. Field sales teams live on their phones, so we design the daily screens for mobile first.',
      },
    ],
    example: 'admissions-crm',
    visual: 'pipeline',
  },
  {
    slug: 'erp-development',
    index: '03',
    name: 'ERP Systems',
    headline: 'ERP built around the business you actually run',
    short:
      'Inventory, purchasing, production, billing and accounts tied together, on Odoo or ERPNext, or built for a process nobody else has.',
    outcome:
      'Stock, purchase, production and billing in one system whose numbers agree with your accountant’s Tally at month-end.',
    intro:
      'An ERP should give everyone the same numbers: the store, the shop floor, sales and accounts. We roll it out one module at a time so the business never stops, and we keep the tools your accountant already trusts.',
    seoTitle: 'ERP Development & Implementation: Odoo, ERPNext & Custom ERP',
    seoDescription:
      'ERP implementation and custom ERP development for manufacturers, distributors and service businesses. Inventory, purchasing, GST billing and Tally integration.',
    tags: ['Inventory', 'Purchase & sales', 'GST billing', 'Tally sync'],
    signs: [
      'Stock in the system doesn’t match stock in the warehouse.',
      'Purchase, sales and accounts each keep their own version of the numbers.',
      'Month-end close means a week of reconciliation.',
      'You’ve outgrown Tally, but your accountant still needs Tally.',
    ],
    deliverables: [
      {
        title: 'The modules you need, and no others',
        body: 'Inventory, purchase, sales, manufacturing and BOMs, projects, HR and payroll. We switch on only what earns its place.',
      },
      {
        title: 'GST-ready billing',
        body: 'E-invoicing and e-way bills, GSTR-ready reports, and a sync with Tally so your accountant’s routine doesn’t change.',
      },
      {
        title: 'AI where it pays for itself',
        body: 'Demand forecasts from your sales history, reorder suggestions, and alerts when a number looks wrong before it reaches the books.',
      },
      {
        title: 'Dashboards by role',
        body: 'The owner sees margins, the store manager sees stock, the accountant sees receivables. Each person sees what they need.',
      },
    ],
    steps: [
      {
        title: 'Process mapping',
        body: 'We document how material, money and paperwork move today, including the parts held together by one person’s memory.',
      },
      {
        title: 'Phased rollout',
        body: 'We go live one module at a time, usually starting with inventory, and run alongside your existing system until the numbers agree.',
      },
      {
        title: 'Migration and training',
        body: 'Opening balances, item masters and open orders move across cleanly. Every role gets training on its own screens.',
      },
    ],
    tools: [
      'Odoo',
      'ERPNext',
      'Tally Prime',
      'Zoho Books',
      'Python',
      'PostgreSQL',
      'GST e-invoice APIs',
      'Metabase',
      'Power BI',
      'Barcode & QR',
    ],
    faqs: [
      {
        q: 'How long does an ERP rollout take?',
        a: 'It depends on the number of modules and locations. Because we phase it, the first module is usually live within weeks, not at the end of a year-long project.',
      },
      {
        q: 'Do we have to stop using Tally?',
        a: 'No. We can keep Tally as your book of accounts and sync sales and purchase entries to it automatically.',
      },
      {
        q: 'Can it handle several warehouses or branches?',
        a: 'Yes. Stock across locations, transfers between branches and branch-level reports are standard.',
      },
    ],
    example: 'factory-erp',
    visual: 'stock',
  },
  {
    slug: 'ai-websites',
    index: '04',
    name: 'AI Websites',
    headline: 'Websites that load fast, rank well and answer questions at 2 a.m.',
    short:
      'Fast, carefully designed sites built for search from day one, with AI assistants that answer from your own content.',
    outcome:
      'A fast site that shows up in local search, takes bookings and answers the questions your front desk hears all day.',
    intro:
      'Your website is often the first conversation a customer has with you. We design it from scratch, build it to load quickly on any phone, structure it so search engines understand it, and add an assistant that answers what your front desk gets asked every day.',
    seoTitle: 'AI Website Development: Fast, SEO-Ready Sites with AI Assistants',
    seoDescription:
      'We design and build fast, SEO-ready websites with AI assistants trained on your content, online booking, payments and multilingual pages.',
    tags: ['Custom design', 'SEO', 'AI assistant', 'Booking & payments'],
    signs: [
      'The site looks fine, but nobody finds it on Google.',
      'The same five questions arrive by phone every day.',
      'Changing a sentence means calling a developer.',
      'It crawls on a phone over mobile data.',
    ],
    deliverables: [
      {
        title: 'Design that is actually yours',
        body: 'Designed from a blank page around your brand and customers, not a theme with your logo dropped in.',
      },
      {
        title: 'Built for search',
        body: 'Clean markup, structured data, fast loading and pages planned around what your customers really search for.',
      },
      {
        title: 'An assistant that knows your business',
        body: 'A chat assistant that answers from your pages, policies and price lists, and hands over to a person when it should.',
      },
      {
        title: 'The useful extras',
        body: 'Bookings, Razorpay or Stripe payments, WhatsApp chat, Hindi and regional-language pages, and a CMS your team can edit.',
      },
    ],
    steps: [
      {
        title: 'Content first',
        body: 'We work out what people need to find and in what order, then write and structure the pages before any design.',
      },
      {
        title: 'Design and build',
        body: 'You see real pages in a browser early, not static mockups, and we refine them together.',
      },
      {
        title: 'Launch and measure',
        body: 'Analytics, Search Console and a check-in 30 days after launch to see what’s working and fix what isn’t.',
      },
    ],
    tools: [
      'Astro',
      'Next.js',
      'WordPress',
      'Webflow',
      'Sanity',
      'Shopify',
      'Razorpay',
      'Stripe',
      'Cloudflare',
      'Vercel',
      'Search Console',
    ],
    faqs: [
      {
        q: 'Can we update the site ourselves?',
        a: 'Yes. Every site comes with a CMS set up for the content you change most, and a short walkthrough for your team.',
      },
      {
        q: 'Will the AI assistant make things up?',
        a: 'We limit it to your own content and tell it to say it doesn’t know, and offer a person, for anything outside that. Every conversation is logged so you can see what customers ask.',
      },
      {
        q: 'Do you build online stores?',
        a: 'Yes, on Shopify for most catalogues, or custom when you need pricing, inventory or checkout rules a platform can’t handle.',
      },
    ],
    example: 'clinic-site',
    visual: 'chat',
  },
  {
    slug: 'ai-video-generation',
    index: '05',
    name: 'AI Video Generation',
    headline: 'AI video at the volume social media demands',
    short:
      'Product videos, ad variations, explainers and training content: scripted, generated and edited with AI, then finished by people.',
    outcome:
      'A short video for every product in your catalogue, in Hindi and English and in three formats, produced from one spreadsheet.',
    intro:
      'Brands need far more video than shoots can supply. We use generative video, voice and editing tools to produce it in volume while keeping your products accurate and your style consistent. Every frame is checked by a person before it’s published.',
    seoTitle: 'AI Video Generation Services: Product Videos, Ads & Explainers',
    seoDescription:
      'AI video production for brands: product videos, ad variations, explainers, AI presenters and multilingual voiceovers, delivered in every aspect ratio.',
    tags: ['Product videos', 'Ad variations', 'Voiceovers', 'Explainers'],
    signs: [
      'Every product needs a video, and the shoot budget covers five.',
      'Ads need ten variations to test, and you have one.',
      'Training videos go out of date the week they’re filmed.',
      'You need the same video in Hindi, Tamil and English.',
    ],
    deliverables: [
      {
        title: 'Product and catalogue videos',
        body: 'Videos built from your product photos and specs, consistent in style across the whole range.',
      },
      {
        title: 'Ad variations',
        body: 'One concept, many cuts: different hooks, lengths and aspect ratios for Reels, Shorts and YouTube.',
      },
      {
        title: 'Presenters and voiceovers',
        body: 'AI presenters and natural voiceovers in Indian and international languages, with consent-based cloning if you want your own voice.',
      },
      {
        title: 'Explainers and training',
        body: 'Process explainers and SOP videos that can be regenerated in an afternoon when the process changes.',
      },
    ],
    steps: [
      {
        title: 'Script and storyboard',
        body: 'We agree the message, the look and a shot list before anything is generated.',
      },
      {
        title: 'Generate and edit',
        body: 'Generated scenes, real product footage and voiceover are cut together in a proper editing suite.',
      },
      {
        title: 'Review and version',
        body: 'You review a first cut; we then produce the variations, languages and formats in one batch.',
      },
    ],
    tools: [
      'Veo',
      'Runway',
      'Kling',
      'ElevenLabs',
      'HeyGen',
      'Midjourney',
      'DaVinci Resolve',
      'After Effects',
      'CapCut',
    ],
    faqs: [
      {
        q: 'Will it look obviously AI-made?',
        a: 'Not when it’s done carefully. We use generation for what it does well, edit everything else the traditional way, and review every frame.',
      },
      {
        q: 'Will our products look accurate?',
        a: 'Yes. We work from your real photos and 3D files so the product stays exact. Generated scenes go around it, never instead of it.',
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
  {
    code: 'A.01',
    title: 'AI agents & assistants',
    body: 'Internal assistants that answer staff questions from your SOPs, contracts and manuals.',
  },
  {
    code: 'A.02',
    title: 'WhatsApp automation',
    body: 'Order updates, reminders, catalogues and support flows on the WhatsApp Business API.',
  },
  {
    code: 'A.03',
    title: 'Document intelligence',
    body: 'Invoices, contracts, KYC and handwritten forms turned into clean, searchable data.',
  },
  {
    code: 'A.04',
    title: 'Chatbots & voice agents',
    body: 'Support bots and phone agents that speak English, Hindi and regional languages.',
  },
  {
    code: 'B.01',
    title: 'Integrations & APIs',
    body: 'Tally, Zoho, Shopify, Razorpay, Google Workspace and anything else with an API.',
  },
  {
    code: 'B.02',
    title: 'Internal tools',
    body: 'Admin panels, approval flows and portals for staff, vendors or customers.',
  },
  {
    code: 'B.03',
    title: 'Web & mobile apps',
    body: 'Customer-facing products in React, Next.js, React Native or Flutter.',
  },
  {
    code: 'B.04',
    title: 'Dashboards & BI',
    body: 'Metabase, Power BI or custom dashboards fed by live data, not monthly exports.',
  },
  {
    code: 'C.01',
    title: 'Data migration & cleanup',
    body: 'Years of spreadsheets and legacy records moved into a system that can use them.',
  },
  {
    code: 'C.02',
    title: 'Legacy modernisation',
    body: 'Old codebases read, documented and rebuilt without stopping the business.',
  },
  {
    code: 'C.03',
    title: 'Code review & QA',
    body: 'Security reviews, test suites and automated testing for software you already own.',
  },
  {
    code: 'C.04',
    title: 'Cloud & DevOps',
    body: 'Hosting, deployments, backups and monitoring on AWS, Google Cloud or Azure.',
  },
  {
    code: 'D.01',
    title: 'SEO & content systems',
    body: 'Technical SEO audits, content planning and well-built programmatic pages.',
  },
  {
    code: 'D.02',
    title: 'Copy, decks & documents',
    body: 'Proposals, product copy, pitch decks and documentation, written and designed.',
  },
  {
    code: 'D.03',
    title: 'Data analysis',
    body: 'Sales, inventory or customer data analysed to answer a specific business question.',
  },
  {
    code: 'D.04',
    title: 'AI training for teams',
    body: 'Hands-on workshops so your people use AI tools well, and safely, every day.',
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
