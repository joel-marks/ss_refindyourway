/*
 * Dev-only. Proves the built site says the same thing as the live site,
 * character for character (CLAUDE.md rule 1).
 *
 * It walks dist/ with the same walker scripts/extract-text.mjs used on
 * reference/html/, concatenates the visible text of each page, and compares.
 *
 * Run: npm run build && npm run verify-text
 *
 * What it normalises — and nothing else:
 *   - leading and trailing whitespace on each text node;
 *   - runs of space/tab/newline, which HTML itself collapses;
 *   - U+00A0 treated as a space. The source uses runs of up to nine of them
 *     as indentation; dropping that layout debris is sanctioned by D3, which
 *     protects every word, punctuation mark and quote but not whitespace.
 *
 * Entities, quote style, dashes and ellipses are compared exactly.
 *
 * Differences are expected only where a decision put them there. As of Joel's
 * design review (CLAUDE.md D12-D23), D30, D33, D34 and D37, that is exactly seven things:
 *
 *   1. the footer copyright year (rule 1's one permitted content change);
 *   2. the footer's dropped "| carbon neutral hosting" segment (D21);
 *   3. the two "Terms and Conditions (PDF)" links on Training (D23);
 *   4. the "Contact" item in the main nav (D30);
 *   5. the footer credit's "Joel Marks" link, its own text node (D33);
 *   6. the contact form's "This form needs JavaScript." line (D34);
 *   7. the footer's "| Privacy" link (D37).
 *
 * Plus the pre-existing one-sided strings declared in EXPECTED below, each of
 * which is an accessibility affordance or a markup artefact rather than copy.
 * Anything else is a failure.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');

/** reference slug → built page directory. */
const PAGES = [
  { slug: 'home', dist: 'index.html' },
  { slug: 'training', dist: 'training/index.html' },
  { slug: 'supervision', dist: 'supervision/index.html' },
  { slug: 'blog', dist: 'blog/index.html' },
  { slug: 'category-solution-focused', dist: 'category/solution-focused/index.html' },
  { slug: 'n-is-for-noticing', dist: 'n-is-for-noticing/index.html' },
  { slug: 'i-is-for-instead', dist: 'i-is-for-instead/index.html' },
  {
    slug: 'b-is-for-beginning-and-h-is-for-hope',
    dist: 'b-is-for-beginning-and-h-is-for-hope/index.html',
  },
];

/**
 * Strings present on exactly one side, each with the decision that put it
 * there. Anything not listed here is a real failure.
 */
const EXPECTED = {
  /** In the build, not on the live site. */
  added: [
    // An accessibility affordance, visible only on keyboard focus.
    'Skip to content',
    // The hamburger's accessible name; the live site's button has none.
    'Menu',
    // One text node here, two in the source: Divi's Replit-authored markup
    // splits it mid-word across two spans (ISSUES.md #16). Same rendered text.
    'Available formats: Paperback & Digital editions',
    // Approved new copy: once under each of the two Training courses (D23).
    'Terms and Conditions (PDF)',
    // The main nav's Contact item, in the desktop bar and mobile panel (D30).
    'Contact',
    // The footer credit's link splits the copyright line in two (D33). The
    // whole line is still pinned by COPYRIGHT_LINE below.
    'Joel Marks',
    // The footer's link to the privacy page, and the separator before it (D37).
    '|',
    'Privacy',
    // The openSendForm embed code's notice about personal details (D35).
    'We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered.',
    // Part of the openSendForm embed code; its script removes the line (D34).
    'This form needs JavaScript.',
  ],
  /** On the live site, not in the build. */
  removed: [
    // Divi renders this inside a hidden newsletter-result div.
    'Success!',
    // The two halves of the split span above.
    'Available formats: P',
    'aperback & Digital editions',
  ],
  /**
   * Strings the live site emits more times than the build does, because Divi
   * duplicates the top contact bar into a second, mobile copy. The build
   * renders it once and hides it with CSS. Allowed only when the string is
   * present in the build too.
   */
  fewer: [
    'hello@refindyourway.co.uk',
    '07897 246800',
    'South Oxfordshire, OX11 9AX, UK',
  ],
};

/**
 * The copyright line, each side. They differ in two sanctioned ways: the year
 * (rule 1) and the dropped "carbon neutral hosting" segment (D21). Matching
 * each side against its own shape, rather than allowing the line wholesale,
 * keeps the rest of it pinned character for character.
 */
const COPYRIGHT_LIVE = /^© \d{4} S\. Stobart \| web services Joel Marks \| carbon neutral hosting$/;
const COPYRIGHT_BUILT = /^© \d{4} S\. Stobart \| web services$/;
/** The built line reassembled across the links (D33, D37). */
const COPYRIGHT_LINE = /© \d{4} S\. Stobart \| web services Joel Marks \| Privacy$/;

function normalise(text) {
  return text.replace(/\u00a0/g, ' ').replace(/[ \t\r\n\f]+/g, ' ').trim();
}

async function textOf(file) {
  const html = await readFile(file, 'utf8');
  const doc = load(html);
  const body = doc.querySelector('body') ?? doc;
  return walk(body)
    .map((node) => normalise(node.text))
    .filter(Boolean);
}

/** Multiset difference: what is in `a` but not in `b`, counting repeats. */
function missing(a, b) {
  const counts = new Map();
  for (const item of b) counts.set(item, (counts.get(item) ?? 0) + 1);
  const out = [];
  for (const item of a) {
    const n = counts.get(item) ?? 0;
    if (n > 0) counts.set(item, n - 1);
    else out.push(item);
  }
  return out;
}

const distDir = path.join(root, 'dist');
try {
  await readdir(distDir);
} catch {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

let failures = 0;

for (const { slug, dist } of PAGES) {
  const expected = await textOf(path.join(root, 'reference/html', `${slug}.html`));
  const actual = await textOf(path.join(distDir, dist));

  const onlyLive = missing(expected, actual).filter(
    (t) =>
      !EXPECTED.removed.includes(t) &&
      !COPYRIGHT_LIVE.test(t) &&
      !(EXPECTED.fewer.includes(t) && actual.includes(t)),
  );
  const onlyBuilt = missing(actual, expected).filter(
    (t) => !EXPECTED.added.includes(t) && !COPYRIGHT_BUILT.test(t),
  );

  if (!COPYRIGHT_LINE.test(actual.join(' '))) onlyBuilt.push('(footer copyright line is wrong)');

  if (onlyLive.length === 0 && onlyBuilt.length === 0) {
    console.log(`✓ ${slug.padEnd(40)} ${String(actual.length).padStart(4)} text nodes`);
    continue;
  }

  failures += 1;
  console.log(`✗ ${slug}`);
  for (const t of onlyLive) console.log(`    live only : ${JSON.stringify(t)}`);
  for (const t of onlyBuilt) console.log(`    built only: ${JSON.stringify(t)}`);
}

if (failures) {
  console.error(`\n${failures} page(s) differ from the live site.`);
  process.exit(1);
}

console.log(`\nAll ${PAGES.length} pages match the live site's text.`);
