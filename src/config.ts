/**
 * Site-wide settings.
 *
 * - `url` is used for canonical links, the sitemap and social cards.
 * - `email` is shown on the site and used by the contact form.
 * - Leave a social link empty to hide it.
 */
export const SITE = {
  name: 'AranTech',
  url: 'https://arantech.ca',
  email: 'info@arantech.ca',
  title: 'AranTech: AI Automation for Small Businesses in Canada',
  description:
    'AI automation for small businesses in Canada. We take repetitive work off your plate with automation, AI agents, CRMs, business systems, websites and AI video.',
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
  { label: 'Industries', href: '/industries/' },
  { label: 'Our work', href: '/examples/' },
  { label: 'About', href: '/about/' },
] as const;
