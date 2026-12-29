/**
 * Site-wide content: the chrome's copy, links and contact details.
 *
 * Every string here is verbatim from reference/text/ (CLAUDE.md rule 1). The
 * single exception is the copyright year, which rule 1 allows to be updated.
 *
 * Note the deliberate inconsistencies kept from the source:
 *  - the footer heading reads "ReFind Your Way" while metadata uses
 *    "Re-find Your Way" (CLAUDE.md D10, ISSUES.md #8);
 *  - the top-bar phone number links to "#" (ISSUES.md #1);
 *  - the footer phone and address are not links (ISSUES.md #2);
 *  - the footer "Quick Links" are not links (ISSUES.md #3).
 */
import type { FooterColumn } from '../components/chrome/SiteFooter.astro';
import type { NavItem } from '../components/chrome/PrimaryNav.astro';

/** Canonical name for metadata only; visible copy keeps the source spellings. */
export const SITE_NAME = 'Re-find Your Way';
export const SITE_URL = 'https://refindyourway.co.uk';
export const SITE_LOCALE = 'en-GB';

export const EMAIL = 'hello@refindyourway.co.uk';
export const PHONE = '07897 246800';
export const MAPS_URL = 'https://maps.app.goo.gl/uNKirJ2qkBAXkY3V9';

export const topBarItems = [
  { label: EMAIL, href: `mailto:${EMAIL}` },
  // href="#" is what the live site has. Reproduced, not fixed (ISSUES.md #1).
  { label: PHONE, href: '#' },
  { label: 'South Oxfordshire, OX11 9AX, UK', href: MAPS_URL },
];

/** Linked only in the footer (CLAUDE.md D37). */
export const PRIVACY_PATH = '/privacy/';

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#About' },
  { label: 'Testimonials', href: '/#Testimonials' },
  { label: 'Training', href: '/training/' },
  { label: 'Supervision', href: '/supervision/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/#Contact' },
];

export const MENU_LABEL = 'Menu';
/** Accessible name for the back-to-top button (CLAUDE.md D22). */
export const TOP_LABEL = 'Back to top';

export const footerColumns: FooterColumn[] = [
  {
    heading: 'ReFind Your Way',
    items: [
      {
        text: 'Solution Focused Therapeutic and Coaching Conversations helping you discover your path forward.',
      },
    ],
  },
  {
    heading: 'How to reach us',
    items: [
      { text: EMAIL },
      { text: PHONE },
      { text: 'South Oxfordshire, OX11 9AX' },
    ],
  },
  {
    heading: 'Quick Links',
    items: [
      { text: 'Home' },
      { text: 'Training' },
      { text: 'Supervision' },
      { text: 'Blog' },
      { text: 'Contact' },
    ],
  },
];

/**
 * The live footer reads "© 2025 S. Stobart | web services Joel Marks | carbon
 * neutral hosting". Two changes, both sanctioned: the year is derived at build
 * time so it does not go stale (rule 1's one permitted content change), and
 * the trailing "carbon neutral hosting" segment and its separator are dropped
 * (CLAUDE.md D21). The rest is verbatim; "Joel Marks" is a link (D33). The line
 * ends with a link to the privacy page, which is new (D37).
 */
export const copyright = {
  lead: `© ${new Date().getFullYear()} S. Stobart | web services `,
  link: { text: 'Joel Marks', href: 'https://www.linkedin.com/in/joelbmarks/' },
  privacy: { text: 'Privacy', href: PRIVACY_PATH },
};

export const READ_MORE = 'read more';
export const BLOG_CATEGORY = 'Solution Focused';
export const CATEGORY_PATH = '/category/solution-focused/';
