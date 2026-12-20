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
  title: 'AranTech: Software That Does the Busywork for Small Businesses',
  description:
    'AranTech builds simple software for small businesses: automation for repetitive tasks, customer tracking (CRM), business systems (ERP), websites and AI video. Explained in plain English.',
  locale: 'en_CA',
  social: {
    linkedin: '',
    instagram: '',
    x: '',
    youtube: '',
  },
} as const;

export const NAV = [
  { label: 'Start here', href: '/start/' },
  { label: 'Services', href: '/services/' },
  { label: 'Examples', href: '/examples/' },
  { label: 'About', href: '/about/' },
] as const;
