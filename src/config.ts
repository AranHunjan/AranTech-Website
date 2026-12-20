/**
 * Site-wide settings. Change these before you deploy.
 *
 * - `url` is used for canonical links, the sitemap and social cards.
 * - `email` is shown on the site and used by the contact form.
 * - Leave a social link empty to hide it.
 */
export const SITE = {
  name: 'AranTech',
  url: 'https://arantech.example', // TODO: your real domain, e.g. https://arantech.in
  email: 'hello@arantech.example', // TODO: your real inbox
  title: 'AranTech: AI Automation, CRM, ERP, Websites & Video',
  description:
    'AranTech designs and builds AI process automation, CRMs, ERPs, websites and AI video for growing businesses: software shaped around how you already work.',
  locale: 'en_IN',
  social: {
    linkedin: '',
    instagram: '',
    x: '',
    youtube: '',
  },
} as const;

export const NAV = [
  { label: 'Services', href: '/services/' },
  { label: 'Examples', href: '/examples/' },
  { label: 'About', href: '/about/' },
] as const;
