# Visual verification notes

Written 2026-12-16 after the round-2 design feedback (CLAUDE.md D24–D28). Method: `npm run build`,
`npm run preview`, then Playwright screenshots of all 8 pages at 390px, 768px and 1440px, compared
against `reference/screenshots/` (the live site, captured at 390px and 1440px only — there is no
768px baseline, so that width was checked for breakage rather than diffed against a reference).

## Result

No unexplained visual differences. Every difference found is accounted for by a CLAUDE.md decision
(D1–D28) or the blog/category card padding fix (docs/client-signoff.md #6, formerly ISSUES.md #19).
Specifically checked and confirmed:

- **Horizontal overflow**: zero at every page × width combination (24/24). No `scrollWidth` exceeds
  `clientWidth` at 390px — confirms D1's fluid type scale claim.
- **Console/page errors**: none, at any page or width.
- **Home**: nav underline present and thin (D24); hero-to-next-section spacing matches ordinary
  section rhythm (D26); the "Solution focused conversations can help" line leads the leaf row, not
  trails it (D16); About/Testimonials sections match reference aside from the anchor-offset and
  contrast-colour changes already logged.
- **Training**: course-title rule now full column width and hairline (D27); Kidge's and Susannah's
  "Meet Your Facilitators" photos render at identical height at 768px and 1440px (equal
  width/aspect-ratio/object-fit, per D28) and remain their original, unconstrained, differently-
  proportioned selves at 390px, exactly as D28 specifies; buttons/links/pills recoloured to the
  site system (D5) with card and pill layouts intact; masonry testimonials (D19); book-cover shadow
  (D20); Terms and Conditions links present under both courses (D23). 768px stacks to one column
  cleanly with no overlap.
- **Supervision**: matches reference aside from the logged chrome/token changes.
- **Blog / category archive**: card padding visible and correct (the fix), category archive styled
  as the blog index (D2).
- **Blog posts** (`n-is-for-noticing`, `i-is-for-instead`, `b-is-for-beginning-and-h-is-for-hope`):
  all three match reference; the bare URL in `b-is-for-beginning-and-h-is-for-hope` renders as
  plain text, confirming the GFM autolink fix (astro.config.mjs, `src/lib/markdown-fixes.mjs`)
  visually, not just in verify-text's text-only comparison.

## Scroll-spy (D25)

Checked with Playwright at 1440px: scrolling to `#About` and `#Testimonials` moves the nav's
active underline and `aria-current` to the matching link (`location`), and scrolling back to the
top returns it to Home (`page`). Clicking a nav link and scrolling there by hand land the section
at the same offset from the viewport top (confirmed `#About`'s `getBoundingClientRect().top` is
identical, ~184px at 1440×900, whichever way you arrive), satisfying D25's consistency requirement.
Desktop-bar and mobile-panel copies of each link stay in sync with each other. Non-homepage pages
are unaffected — `<rfyw-navspy>` is only mounted on `/`.

## Unresolved

Nothing. No mismatch required a fix beyond what round 2 (D24–D28) already made.
