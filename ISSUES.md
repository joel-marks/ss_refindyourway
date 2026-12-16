# Issues found in the source content

Issues #1–#16 were logged during discovery/capture (2026-12-15). Issues #17–#22 were found during
the build (2026-12-16).

Per CLAUDE.md rule 2, none of these are fixed during the rebuild — they're reproduced faithfully
(or, where something simply isn't a link/doesn't render, the Astro version still contains the same
text, without inventing a working link that never existed).

## Broken links / non-functional elements

1. **Phone number links to nowhere (top bar).** On every page, the top-bar phone number "07897 246800" is `<a href="#">07897 246800</a>` — a dead link that does nothing.
2. **Phone number isn't a link at all (footer).** In the footer "How to reach us" block, "07897 246800" is plain text with no `tel:` link (contrast with `hello@refindyourway.co.uk` right above it, also plain text, and the top-bar email which correctly uses `mailto:`).
3. **Footer "Quick Links" aren't links.** The footer's "Quick Links" column (Home, Training, Supervision, Blog, Contact) is five plain `<p>` tags with no `<a>` wrapper — none of them navigate anywhere, despite looking like a nav list.
4. **"Register interest" isn't a link.** On the Training page, both "Register interest for future courses" prompts (for the refresher course, which has no booking link at all) are `<strong>` text, not a link/button.

## Broken images (Divi 4→5 migration)

5. **Wrong host baked into image URLs.** Most `<img>` tags point at `i0.wp.com/refindyourway.co.uk.joelmarks.se/wp-content/uploads/...` — note `.joelmarks.se` appended to the production domain. The site logo and the footer `logos-group.png` go even further and skip the CDN wrapper entirely, pointing straight at the broken host: `https://refindyourway.co.uk.joelmarks.se/wp-content/uploads/...`. This looks like a staging/dev hostname that leaked into production during the Divi 4→5 migration. See docs/media-manifest.md for how originals were retrieved anyway (via `/image-sitemap-1.xml`, which still has the correct host).

## Accessibility

6. **No alt text anywhere.** Every single `<img>` on all 8 captured pages has an empty or missing `alt` attribute, including the logo and content photos.
7. **No favicon.** No `<link rel="icon">` (or any variant) exists in the `<head>` of any page.

## Name inconsistency

8. The site's own name is spelled at least five different ways across the live site:
   - **"Re-find Your Way"** — the WordPress site title (`<title>`, RSS feed titles, Open Graph/JSON-LD `name`). Treat this as the canonical form unless Joel/Susannah say otherwise.
   - **"ReFind Your Way"** — footer heading (`<h5>`).
   - **"Re-Find Your Way"** — homepage hero text.
   - **"Re-find your Way"** — homepage section heading ("Re-find your Way – Practicalities and Details").
   - **"Refind Your Way"** — category archive page, newsletter blurb ("...never miss a post from Refind Your Way.").

## Typos / grammar (left as-is on the live site, per rule 1)

9. Blog post "I is for Instead": *"The introduction to the book resonated with the me."* — stray "the".
10. Blog post "I is for Instead": *"Less stress, less arguing, less anxiety, less pain, less guilty and so on."* — "less guilty" breaks the noun pattern of the list (the others are nouns; "guilty" is an adjective).
11. Blog post "N is for Noticing": *"Whilst I will not have been through the challenges that my client's have faced..."* — "client's" should be plural ("clients'" or "clients"), not singular possessive.
12. Training page testimonial (Seán, Senior Clinical Psychologist): *"...help me gather valuable information to relate therapy to patient's real lives..."* — same singular/plural possessive slip ("patient's" → "patients'").
13. Training page: *"Bespoke courses can be tailored to a groups' needs..."* — apostrophe on the wrong side ("groups'" → "group's", since it's one group per booking).
14. Training page testimonial (Cath, Speech and Language Therapist): opens with a straight `"` quote mark (every other testimonial opens with a curly `"`) and is never closed with a matching closing quote at all.
15. Training page testimonial (Lynette, Specialist Speech and Language Therapist): uses curly single quotes (`'...'`) where every other testimonial on the page uses curly double quotes (`"..."`).

## Leftover dev artifacts

16. **The Training page carries `data-replit-metadata` / `data-component-name` attributes throughout its markup** (77 occurrences), e.g. `data-replit-metadata="client/src/pages/Training.tsx:575:22"`. This is debug metadata from a Replit-built React/Vite app, not from Divi/WordPress — the page content was evidently drafted elsewhere (an AI app builder) and the HTML pasted into a WordPress text/code module, carrying its build metadata along with it. Invisible to visitors but confirms the Training page content didn't originate in Divi like the rest of the site. One side-effect: "Available formats: Paperback & Digital editions" is split mid-word across two `<span>`s wrapping this metadata (`...: P</span><span data-replit-metadata="...">aperback...`) — purely a markup artifact, the rendered text is unaffected.

## Not an issue — handled by CLAUDE.md rule 1

- Footer copyright reads "© 2025 S. Stobart | ..." — per rule 1 this is the one permitted edit (update to the current year during the rebuild), not something to log here.

## Found during the build (2026-12-16)

17. **The site icon is new and needs sign-off.** No favicon existed (#7). Under CLAUDE.md D11 one
    was derived by cropping the sprout from the right-hand end of the client's own `logo.png`, and
    rendered at 16/32/48/192/512px plus an apple-touch-icon and a web manifest
    (`scripts/make-favicon.mjs` regenerates it). **Susannah should confirm she is happy with it**,
    or supply her own.

18. **"Training options" is a line break, not a heading (Training page).** It sits after a `<br>`
    inside the "Personal and professional growth" paragraph:
    `…the impact this has on one's life.<br>Training options`. Reading the copy, it was clearly
    meant to introduce the three paragraphs that follow it, as an `<h4>` like the subheadings
    around it. Reproduced as the line break the source has.

19. **The blog-index cards overflow their own border.** On `/blog/` the Divi blog module gives its
    post cards a 1px outline but no padding, so the title, excerpt and "read more" sit on or
    outside the card edge. The rebuild gives the cards normal padding, which is a small visible
    difference on that page and the category archive. Reverting is a one-line change if Susannah
    prefers the original.

20. **The newsletter sign-up on `/category/solution-focused/` does nothing.** No provider is
    configured (`et_pb_signup_provider` and friends are empty) and "Subscribe" is an
    `<a href="#">`, not a submit control — so the form cannot submit even in principle.
    Reproduced as-is. If the newsletter is wanted, it needs a provider connecting.

21. **The category archive's meta description is boilerplate.** `Posts about Solution Focused
    written by admin` — WordPress's default, including the author name "admin". Reproduced
    verbatim; worth rewriting when Susannah next reviews her metadata.

22. **`#98aba3` on white fails WCAG AA, and the rebuild deviates.** The brand sage is 2.42:1 on
    white, and the live site uses it for 14–15px nav links, "read more" links, footer fine print
    and the 26px blog-index card titles — all well below the 4.5:1 (or 3:1 for large text) floor.
    Under CLAUDE.md D6 the rebuild keeps `#98aba3` for surfaces and rules but uses `#677a70`
    (4.57:1, same hue family) for that text. **This is the one place the rebuild deliberately
    changes a brand colour**; it is a one-line token change in `src/styles/tokens.css` to revert.

## Noted, not a defect

- **The Training page's second design system.** Its pale-blue pills, `#70a2b2` button, `#0089f2`
  links and 6px/11px-uppercase buttons come from the Replit-built source (#16). Under CLAUDE.md D5
  the buttons and links are normalised to the site system and the card and pill layouts kept, so
  Training now reads as part of the same site. This is a visible, deliberate change to that page.
