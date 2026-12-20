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
  stack: string[];
  scope: string;
  visual: 'flow' | 'pipeline' | 'stock' | 'chat' | 'frames';
};

export const examples: Example[] = [
  {
    slug: 'order-desk',
    kind: 'concept',
    title: 'An order desk that runs itself',
    sector: 'FMCG distribution',
    services: ['ai-process-automation', 'erp-development'],
    summary:
      'Orders arrive by email, WhatsApp and PDF. Software reads them, matches every line to the item master and raises the sales order, invoice and confirmation without anyone retyping a thing.',
    problem:
      'Orders arrive as emails, WhatsApp photos of handwritten lists, and PDFs from three retail chains. Two people spend most of the day re-typing them into the billing system, and mistakes only surface as wrong deliveries.',
    build: [
      'An intake service watches every channel and reads each order, including photographed handwritten slips.',
      'Each line item is matched to the SKU master. Low-confidence matches go to a one-screen review queue.',
      'Confirmed orders become sales orders in the ERP and invoices in Tally.',
      'The customer gets a WhatsApp confirmation with the expected delivery date.',
    ],
    stack: ['n8n', 'Python', 'Vision LLM', 'ERPNext', 'Tally Prime', 'WhatsApp Business API'],
    scope: 'Typical build: 4–6 weeks',
    visual: 'flow',
  },
  {
    slug: 'admissions-crm',
    kind: 'concept',
    title: 'One admissions pipeline for a coaching institute',
    sector: 'Education',
    services: ['crm-development', 'ai-process-automation'],
    summary:
      'Enquiries from Instagram, Google, the website and walk-ins land in one pipeline. Every lead gets a reply within a minute, and counsellors start each day with a ranked call list.',
    problem:
      'Enquiries come from Instagram ads, Google, a website form and walk-ins. They are tracked in a shared sheet, follow-ups depend on memory, and nobody can say which ad actually fills seats.',
    build: [
      'Every enquiry lands in a single pipeline with its source and campaign attached.',
      'New leads get a WhatsApp reply within a minute with batch timings, fees and a brochure.',
      'Counsellors get a daily call list ranked by likelihood to enrol, with notes from earlier calls.',
      'Fee instalments trigger reminders and receipts automatically.',
    ],
    stack: ['Zoho CRM', 'Meta Lead Ads', 'WhatsApp Business API', 'Razorpay', 'Looker Studio'],
    scope: 'Typical build: 3–5 weeks',
    visual: 'pipeline',
  },
  {
    slug: 'clinic-site',
    kind: 'concept',
    title: 'A clinic website that books its own appointments',
    sector: 'Healthcare',
    services: ['ai-websites'],
    summary:
      'A fast, bilingual site with a page for every doctor and treatment, online booking, and an assistant that answers the front desk’s most common questions.',
    problem:
      'A multi-doctor clinic’s phone rings all day with questions about timings, fees and directions. The website is a brochure that hasn’t changed in years and doesn’t show up in local search.',
    build: [
      'A fast, bilingual site with a page per doctor and treatment, structured for local search.',
      'Online booking that syncs with each doctor’s calendar and blocks leave automatically.',
      'An assistant that answers from the clinic’s own information and books slots. It never gives medical advice.',
      'WhatsApp reminders the day before each appointment.',
    ],
    stack: ['Astro', 'Sanity CMS', 'Cal.com', 'LLM with retrieval', 'WhatsApp Business API'],
    scope: 'Typical build: 3–4 weeks',
    visual: 'chat',
  },
  {
    slug: 'catalogue-video',
    kind: 'concept',
    title: 'Product videos for an entire catalogue',
    sector: 'D2C home goods',
    services: ['ai-video-generation', 'ai-process-automation'],
    summary:
      'A spreadsheet of products drives a pipeline that writes, generates, voices and exports a short video for every item, in three formats and two languages.',
    problem:
      'A brand with 150 products has proper video for twelve of them. Shoots are expensive, and Reels need fresh content every week.',
    build: [
      'A product sheet drives everything: specs, photos and the key selling points for each item.',
      'Scripts are drafted per product in a consistent brand voice and approved in the same sheet.',
      'Scenes are generated around the real product photography, with voiceover in Hindi and English.',
      'Exports in 9:16, 1:1 and 16:9, named and ready to schedule.',
    ],
    stack: ['Google Sheets', 'LLM scripting', 'Veo / Runway', 'ElevenLabs', 'DaVinci Resolve'],
    scope: 'Typical build: 2–3 weeks for the pipeline',
    visual: 'frames',
  },
  {
    slug: 'factory-erp',
    kind: 'concept',
    title: 'Month-end without a week of reconciling',
    sector: 'Light manufacturing',
    services: ['erp-development', 'ai-process-automation'],
    summary:
      'Raw material, production and billing in one system, synced to Tally, with purchase requests that raise themselves when stock runs low.',
    problem:
      'A 60-person fabrication unit tracks raw material in one sheet, production in another and billing in Tally. Every month-end is a week of reconciling the three.',
    build: [
      'ERPNext for inventory, BOMs and production orders, with barcode scanning on the shop floor.',
      'Purchase requests raised automatically when stock falls below reorder level.',
      'Sales and purchase entries synced to Tally, so accounts keeps working in the tool it knows.',
      'An owner’s dashboard showing margin per job and pending receivables.',
    ],
    stack: ['ERPNext', 'Tally Prime', 'Python', 'Metabase', 'Barcode scanners'],
    scope: 'Typical build: 8–12 weeks, phased',
    visual: 'stock',
  },
];

export const exampleBySlug = (slug: string) => examples.find((e) => e.slug === slug);
