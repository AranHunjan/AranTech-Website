/**
 * Short explainers, one per service.
 * Each one is short on purpose: a heading and a few lines per chunk.
 */
export type Guide = {
  slug: string;
  service: string; // service slug
  question: string; // page title, phrased the way people ask it
  answer: string; // the answer in one sentence
  plain: string; // a few lines in everyday language
  signs: string[]; // you might need this if…
  notYet: string[]; // you probably don't need it yet if…
  before: string;
  after: string;
  words: { term: string; meaning: string }[];
  effort: string;
  seoTitle: string;
  seoDescription: string;
};

export const guides: Guide[] = [
  {
    slug: 'what-is-automation',
    service: 'ai-process-automation',
    question: 'What is business automation?',
    answer:
      'It’s software doing the repetitive steps that you or your staff do by hand, the same way, every time.',
    plain:
      'Think of a task you do over and over: copying an order from an email into your accounting software, sending a reminder, updating a spreadsheet. If you could write the steps on a sticky note, software can usually do them. AI helps with the messy parts, like reading an email written in everyday language.',
    signs: [
      'You copy the same details from one place to another.',
      'Reminders and follow-ups depend on someone remembering.',
      'The same report gets put together by hand every week.',
      'Small typing mistakes cause bigger problems later.',
    ],
    notYet: [
      'The task only comes up a few times a month.',
      'The steps change every time and need real judgment.',
      'You’re still working out how the process should go.',
    ],
    before:
      'An order arrives by email. Someone reads it, types it into QuickBooks, checks the prices and writes back to confirm. Several minutes, every single order.',
    after:
      'The order is read, priced and drafted in seconds. Someone approves it with one click before it goes into your books, and anything unusual is flagged first.',
    words: [
      { term: 'Workflow', meaning: 'The list of steps a task follows, from start to finish.' },
      {
        term: 'Integration',
        meaning: 'A connection that lets two programs share information, like your online store and your accounting software.',
      },
      {
        term: 'AI',
        meaning: 'Software that can read and write everyday language. Useful for messages that don’t follow a fixed format.',
      },
    ],
    effort:
      'Most first automations take a few weeks to build. Your part is showing us how the task is done today and checking the results.',
    seoTitle: 'What Is Business Automation? A Small Business Guide',
    seoDescription:
      'What business automation is, signs you need it, when you don’t, and what it looks like day to day for a small business.',
  },
  {
    slug: 'what-is-a-crm',
    service: 'crm-development',
    question: 'What is a CRM, and do I need one?',
    answer:
      'A CRM is a shared address book for your customers that remembers every conversation and reminds you what to do next.',
    plain:
      'CRM stands for customer relationship management. Instead of contacts living in phones, inboxes and sticky notes, everyone on your team sees the same list: who got in touch, what they asked for, what you quoted and when to follow up.',
    signs: [
      'Enquiries come from your website, phone, email and social media, and some get missed.',
      'You’re not sure who last spoke to a customer, or what was promised.',
      'Follow-ups stop when someone is busy or away.',
      'You can’t tell which ads or referrals bring in paying customers.',
    ],
    notYet: [
      'You have a handful of customers and remember them all.',
      'One person handles every enquiry and nothing slips.',
      'A simple spreadsheet is working and nobody complains about it.',
    ],
    before:
      'A customer fills in your website form. It lands in one person’s inbox, gets buried, and the quote goes out a week late, if at all.',
    after:
      'The enquiry appears in a shared list, a friendly reply goes out right away, and the right person gets a reminder to call.',
    words: [
      { term: 'Lead', meaning: 'Someone who has shown interest but hasn’t bought yet.' },
      { term: 'Pipeline', meaning: 'The stages a customer moves through, like enquiry, quote, booked and paid.' },
      { term: 'Follow-up', meaning: 'A planned next call or email that the CRM reminds you about.' },
    ],
    effort:
      'Setting up a ready-made CRM like HubSpot or Zoho usually takes a couple of weeks, including moving your existing contacts. A custom one takes longer.',
    seoTitle: 'What Is a CRM, and Does My Small Business Need One?',
    seoDescription:
      'What a CRM does, signs you need one, when a spreadsheet is still fine, and what changes day to day for a small business.',
  },
  {
    slug: 'what-is-an-erp',
    service: 'erp-development',
    question: 'What is an ERP system?',
    answer:
      'An ERP is one system that keeps your stock, orders, purchasing and invoices together, so everyone works from the same numbers.',
    plain:
      'ERP stands for enterprise resource planning, which is a big name for a simple idea. Instead of stock in one spreadsheet, orders in another and invoices in your accounting software, it’s all in one place, and it updates itself when something changes.',
    signs: [
      'The stock count on screen doesn’t match what’s on the shelf.',
      'Sales, purchasing and accounts each have their own version of the numbers.',
      'Month-end means days of checking one spreadsheet against another.',
      'You’re about to open a second location or warehouse.',
    ],
    notYet: [
      'You sell a few products and QuickBooks or Xero already covers it.',
      'You don’t hold stock or manage purchasing.',
      'A small team shares one spreadsheet without any trouble.',
    ],
    before:
      'A big order comes in. Someone checks the stock sheet, but it’s two days out of date. The order is promised, then delayed.',
    after:
      'Stock updates the moment an order is placed or a delivery arrives, and the system suggests what to reorder before you run out.',
    words: [
      { term: 'Inventory', meaning: 'The products and materials you have on hand.' },
      { term: 'Purchase order', meaning: 'A formal request you send to a supplier for goods.' },
      { term: 'Module', meaning: 'One part of the system, like stock or invoicing, that you switch on when you need it.' },
    ],
    effort:
      'We set it up one piece at a time, usually starting with stock, so the business keeps running. Your bookkeeper can keep using QuickBooks or Xero.',
    seoTitle: 'What Is an ERP System? Explained for Small Businesses',
    seoDescription:
      'What an ERP system is, signs you’ve outgrown spreadsheets, when you don’t need one yet, and how it’s set up without stopping the business.',
  },
  {
    slug: 'do-i-need-a-new-website',
    service: 'ai-websites',
    question: 'Do I need a new website?',
    answer:
      'If your site is slow, hard to update or not bringing in enquiries, a rebuild usually pays for itself. If it’s doing its job, it may only need a tune-up.',
    plain:
      'A website has three jobs: be found on Google, explain clearly what you do, and make it easy to get in touch or buy. Today it can also answer common questions on its own, at any hour, using only your information.',
    signs: [
      'People can’t find you when they search for what you do.',
      'It takes more than a few seconds to load on a phone.',
      'You need a developer to change a sentence.',
      'The same questions arrive by phone or email every day.',
    ],
    notYet: [
      'It loads quickly, shows up in searches and brings in enquiries.',
      'You can update it yourself without trouble.',
      'A few small fixes would solve the problems you have.',
    ],
    before:
      'The site looks fine on a laptop, crawls on a phone, and the contact form sends messages to an email address nobody checks.',
    after:
      'A fast site that shows up in local searches, takes bookings or payments, and answers common questions with an assistant that only uses your own information.',
    words: [
      {
        term: 'SEO',
        meaning: 'Search engine optimization: making your site easy for Google to understand and show to the right people.',
      },
      { term: 'CMS', meaning: 'Content management system: the screen you use to edit your own pages.' },
      {
        term: 'Accessibility',
        meaning: 'Making sure people with disabilities can use your site. In Ontario, many organizations are required to meet AODA rules.',
      },
    ],
    effort:
      'Most small-business sites take three to five weeks. Your part is telling us about your customers and reviewing pages as we build them.',
    seoTitle: 'Do I Need a New Website? A Small Business Checklist',
    seoDescription:
      'How to tell whether your small-business website needs a rebuild or just a tune-up, explained without jargon.',
  },
  {
    slug: 'what-is-ai-video',
    service: 'ai-video-generation',
    question: 'What is AI video, and is it any good?',
    answer:
      'AI video tools turn photos, scripts and product details into short videos without a camera crew. Done carefully, the results look professional.',
    plain:
      'We write a script, create scenes and voiceovers with AI tools, and edit everything together the traditional way. Your real products stay accurate because we build around your own photos.',
    signs: [
      'Every product needs a video and you can’t film them all.',
      'Your ads need several versions to test.',
      'You need the same video in English and French.',
      'Training or how-to videos go out of date quickly.',
    ],
    notYet: [
      'You need one brand film with real people and real places.',
      'Your audience expects filmed, behind-the-scenes footage.',
      'You only need one or two videos a year.',
    ],
    before:
      'A shoot for five product videos takes weeks to plan and uses most of the marketing budget.',
    after:
      'A short video for every product, in three shapes for Instagram, YouTube and your website, in English and French.',
    words: [
      { term: 'Voiceover', meaning: 'The narration you hear over the video.' },
      { term: 'Aspect ratio', meaning: 'The shape of the video: tall for phones, square, or wide for YouTube.' },
      { term: 'AI presenter', meaning: 'A computer-made person who reads your script on camera.' },
    ],
    effort:
      'Once the style is agreed, new videos can be made in days instead of weeks. Your part is approving the script and the first cut.',
    seoTitle: 'Is AI Video Any Good for a Small Business?',
    seoDescription:
      'What AI video can and can’t do, when it’s a good fit for a small business, and what the process looks like.',
  },
  {
    slug: 'what-is-an-ai-agent',
    service: 'ai-process-automation',
    question: 'What is an AI agent, and can a small business use one?',
    answer:
      'It’s software that reads a request, works out the steps and does them in your other programs, within limits you set.',
    plain:
      'A regular automation follows the same fixed steps every time. An AI agent handles a bit more variety: it reads an email written in everyday language, works out what’s being asked, looks things up and prepares the next step, like a reply, an order change or a booking. The useful kind for a small business is narrow: one job, clear limits, and a person approving anything that matters.',
    signs: [
      'Your team answers the same kinds of emails or messages all day.',
      'Requests arrive in everyday language, not on a fixed form.',
      'Someone looks things up in two or three programs before replying.',
      'The steps are mostly the same, with a little judgment each time.',
    ],
    notYet: [
      'A simple automation with fixed steps would do the job.',
      'Every request needs real expertise or a careful decision.',
      'You’d want it to make decisions about money with nobody checking. We don’t build that.',
    ],
    before:
      'A customer emails to move a delivery. Someone finds the order, checks the delivery schedule, writes back and updates two systems.',
    after:
      'The agent reads the email, finds the order, checks the schedule and prepares the change and the reply. A person approves both with one click.',
    words: [
      { term: 'AI agent', meaning: 'Software that decides which steps to take to finish a task, using the tools you give it.' },
      { term: 'Guardrails', meaning: 'The limits you set: what it can read, what it can change, and what always needs a person.' },
      { term: 'Human in the loop', meaning: 'A person reviews and approves the agent’s work before it counts.' },
    ],
    effort:
      'A focused agent for one job usually takes a few weeks, built as a small first project. Your part is showing us the requests it should handle and checking its work while we tune it.',
    seoTitle: 'What Is an AI Agent? A Small Business Guide',
    seoDescription:
      'What AI agents are, what they can safely do for a small business, when a simple automation is better, and why a person should approve anything that matters.',
  },
];

/** Things owners say, mapped to the guides that answer them. */
export const symptoms: { id: string; text: string; guides: string[] }[] = [
  { id: 'retype', text: 'I type the same information into more than one place', guides: ['what-is-automation'] },
  { id: 'forget', text: 'Follow-ups and reminders slip through the cracks', guides: ['what-is-a-crm', 'what-is-automation'] },
  { id: 'leads', text: 'I lose track of enquiries and quotes', guides: ['what-is-a-crm'] },
  { id: 'stock', text: 'I’m never sure what’s in stock', guides: ['what-is-an-erp'] },
  { id: 'monthend', text: 'Month-end paperwork takes days', guides: ['what-is-an-erp', 'what-is-automation'] },
  { id: 'found', text: 'Customers can’t find us online', guides: ['do-i-need-a-new-website'] },
  { id: 'questions', text: 'We answer the same questions all day', guides: ['do-i-need-a-new-website', 'what-is-an-ai-agent'] },
  { id: 'emails', text: 'Our inbox is full of requests that need looking up', guides: ['what-is-an-ai-agent', 'what-is-automation'] },
  { id: 'video', text: 'We need more video than we can film', guides: ['what-is-ai-video'] },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
