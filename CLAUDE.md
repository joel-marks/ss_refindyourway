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

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: written in the planning phase
- reference/: captured HTML and screenshots of the live site
- ISSUES.md: problems found in the source content
