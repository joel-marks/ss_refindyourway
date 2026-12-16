# ss_refindyourway: project rules

## Context
- Rebuild of https://refindyourway.co.uk/ (WordPress, Divi mid-migration 4→5, which is breaking image references) as an Astro static site.
- First of two sites for the same client. The second (her personal homepage) follows, so components and tokens must be portable to another repo.
- All content is the client's copyright. Reproduce it exactly.

## Locked stack (do not deviate without asking Joel)
- Astro, latest stable, static output only.
- Tailwind CSS, latest stable, CSS-first config. Default colour palette removed; only semantic tokens (bg, surface, fg, muted, accent, border, etc.) and font tokens defined as CSS variables. No raw hex values in components.
- Google Fonts fetched at build time and served locally (Astro's built-in fonts feature if stable, else Fontsource). No runtime calls to Google.
- Icons: minimal or none. Ask before adding any icon library. Never hand-draw SVG icons.
- Blog posts in an Astro content collection (Markdown). Pages as .astro files built from reusable section components.
- No JS framework. Any interactivity is a small vanilla custom element.
- npm. No new runtime dependencies without asking. Dev-only tooling for capture and verification (e.g. Playwright, an HTML parser) is allowed.
- Hosting: GitHub Pages via GitHub Actions, custom domain refindyourway.co.uk, no base path. Do not change repo Pages settings or DNS; Joel does that.
- Forms: OpenSendForm (endpoint added later). For now the form is fully built but its submit button is disabled, with a visible notice beside it: "Form not working".

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour (e.g. the phone number links to "#") are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor (#About, #Testimonials, #WhatIs).
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.

## Decisions

Recorded 2026-12-16, at the start of the build phase. These resolve the open questions in
docs/plan.md §4. Where a decision is a scoped exception to a rule above, it says so explicitly;
everything not carved out here still follows the Rules section.

### Decided by Joel

- **D1 — Type scale.** One consistent fluid type scale using `clamp()`, derived from the desktop
  sizes. Nothing overflows at 390px. No heading is smaller than body text. This deliberately
  replaces Divi's inconsistent mobile overrides.
- **D2 — Category archive.** Reproduce the category archive at its existing URL
  (`/category/solution-focused/`), styled as the blog index.
- **D3 — Markdown cleanliness** *(scoped exception to rule 1)*. Content is clean Markdown, not raw
  HTML. Every word, punctuation mark and quote stays identical. Blank paragraphs and other
  Gutenberg/Divi migration debris are dropped.
- **D4 — Alt text** *(scoped exception to rule 1)*. Write alt text for every meaningful image.
  Decorative images (leaves, flourishes) get empty alt. All alt text goes in
  `docs/alt-text-review.md` (file, page, proposed alt) for client sign-off. Visible text rules are
  unchanged.
- **D5 — Training page.** Normalise the Training page's buttons and links to the main site system
  (pill buttons, main link colour). Keep its card and pill layouts. Map its pale-blue pill colour to
  an existing token if one fits; otherwise add one token and note it.
- **D10 — Site name.** Visible text stays verbatim everywhere, including inconsistent spellings of
  the site name. Metadata (title suffix, `og:site_name`, schema) uses "Re-find Your Way". The
  inconsistency is logged in ISSUES.md for the client.
- **D11 — Favicon.** If the live site has a favicon (check `reference/html` and the site root), use
  it. Otherwise derive one from the logo's leaf mark, add apple-touch-icon and manifest sizes, and
  log it in ISSUES.md for client review.

### Decided by Claude under Joel's standing instruction

Joel's instruction: "Remaining decisions in docs/plan.md: apply your own recommendations, unless one
changes visible text or a URL slug." None of the four below changes visible text or a URL slug.

- **D6 — `#98aba3` on white (2.42:1).** Keep `--color-muted` at `#98aba3` for *surfaces* (top bar,
  blog-card outline), where contrast is not a text concern. For the small text that currently uses
  it on white — idle nav links, "read more", footer fine print at 14–15px — use a new
  `--color-muted-text` of `#677a70`: same hue family, 4.57:1, passes AA. This is a small visible
  change on a brand colour, so it is the one item here that Susannah may want reverted; it is called
  out in the build report and in ISSUES.md. Reverting is a one-line token change.
- **D7 — Form field tints.** Normalise to `rgba(255,255,255,0.5)`. The 0.54 textarea value is a
  one-off and not perceptible; `--color-field-alt` is not created.
- **D8 — Blog-index card title weight.** Use **700**, the nearest real weight in Alegreya Sans SC
  (which has no 600) and one already being fetched. This preserves the intended emphasis without
  relying on browser-synthesised bolding.
- **D9 — reCAPTCHA.** Omitted. The form does not submit yet, reCAPTCHA is a third-party runtime
  dependency (against the locked stack's "no runtime calls out"), and it is not content. Revisit
  when the OpenSendForm endpoint arrives.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: written in the planning phase
- reference/: captured HTML and screenshots of the live site
- ISSUES.md: problems found in the source content
