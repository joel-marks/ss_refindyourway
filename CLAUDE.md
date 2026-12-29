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
- Forms: OpenSendForm (endpoint added later). For now the form is fully built but its submit button is disabled, with a visible notice beside it: "Form not working". *Superseded by D29.*

## Rules
1. Text must be identical to the live site: wording, punctuation, capitalisation, curly quotes, dashes, line breaks. Extract it verbatim from the rendered HTML. Never correct or paraphrase. The only permitted change is updating the footer copyright year to the current year.
2. Typos, grammar issues, broken links and odd behaviour (e.g. the phone number links to "#") are logged in ISSUES.md, not fixed.
3. Keep every existing URL slug and in-page anchor (#About, #Testimonials, #WhatIs).
4. Match the look and feel as closely as possible with Tailwind. Mobile first and fully responsive.
5. Images use the original full-size files from wp-content/uploads, stored in src/assets/images/ with their original filenames.
6. read https://opensendform.com/osf-integration.md before touching the form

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
  when the OpenSendForm endpoint arrives. *Revisited in D29*: reCAPTCHA stays omitted.

### Joel's design feedback, 2026-12-16

Recorded after the first build review. Every item below is a deliberate departure from the live
site, approved by Joel, and later visual verification should treat it as intentional rather than a
regression. None of them changes visible text except D21 and D23, which say so.

- **D12 — Sticky nav, revealing contact bar.** The primary nav is sticky at the top of the
  viewport. The top contact bar (email, phone, location) sits above it inside the same sticky
  shell and is hidden by translating that shell up by the bar's own height on scroll down; it
  returns on any scroll up and whenever the page is within the bar's height of the top. Transform
  only, so there is no layout shift and no reflow. One passive scroll listener, coalesced into a
  `requestAnimationFrame`, with a 4px dead-band so a jittery trackpad cannot flap it. The bar is
  never `display:none`d or `visibility:hidden`den while it is "away", so it stays in the tab order
  and the accessibility tree; a `focusin` inside it reveals it, so a keyboard user can never focus
  something off-screen. Under `prefers-reduced-motion: reduce` the reveal is instant.
- **D13 — Nav shadow.** `--shadow-nav` on the nav at rest and `--shadow-nav-scrolled` once the page
  has scrolled at all, so the nav separates from content passing beneath it. Both are new tokens.
- **D14 — Active nav item.** The current page's nav item is underlined from tokens
  (`--size-nav-underline`, `--space-nav-underline-offset`, accent colour) and carries
  `aria-current="page"`. This narrows the live behaviour: the live site also highlights About and
  Testimonials on `/`, because both are `/#anchor` links whose path matches. Section anchors no
  longer get the active state, so `/` highlights Home alone. Blog posts and the category archive
  are not nav destinations and highlight nothing. *Superseded on `/` by D25*, which gives the
  homepage back a moving active state, driven by scroll position rather than path; the underline's
  own thickness is thinned by D24. Every other page keeps D14 exactly as written here.
- **D15 — Anchor offsets.** Every in-page anchor target (`#WhatIs`, `#About`, `#Testimonials`,
  `#Contact`, `#main`) gets `scroll-margin-top: var(--anchor-offset)`, which is
  `calc(var(--nav-h) + 10vh)` — the sticky nav's height plus a tenth of the viewport, so the
  section lands clear of the nav with breathing room above it. `--nav-h` has a CSS fallback per
  breakpoint and is measured for real at runtime by `<rfyw-header>` (ResizeObserver), so the offset
  is right at every width without hardcoding a header height. Two existing anchors were wrong and
  are fixed: `#Testimonials` was on the section that *starts* with the Blog heading, reproducing
  the live site's own mistake, and now sits on the Testimonials heading; `#About` landed under the
  header, and now does not.
- **D16 — Homepage leaf row.** "Solution focused conversations can help" moves from below the
  Divorce / Relationship Breakdown / Bereavement row to above it, so it introduces the three
  columns instead of trailing them. The text is unchanged.
- **D17 — Hero bottom padding.** ~~One value, `--space-hero-bottom`, at every width and on every
  page, replacing the responsive ramp the heroes shared with ordinary tight sections.~~ *Superseded
  by D26*: the heroes now take the standard section bottom padding instead of a hero-only value,
  and `--space-hero-bottom` is gone.
- **D18 — Training course titles.** A short decorative rule under each course title, drawn with
  Tailwind's `after:` utilities from `--color-accent` and `--size-rule`. Decorative only, so it is
  a pseudo-element and contributes nothing to the accessibility tree. *Amended by D27*: the rule is
  now full column width and a 1px hairline, rather than a fixed 56px at 3px.
- **D19 — Training "What Healthcare Professionals Say".** The three-across grid plus the
  hand-balanced second row become one CSS multi-column masonry — `break-inside: avoid`, 1 / 2 / 3
  columns at the site's own breakpoints — so each card is exactly as tall as its text. DOM order is
  unchanged (Maeve, Diane, Seán, Cath, Katy, Lynette, Eithne) and CSS columns fill top-to-bottom
  then left-to-right, so visual order still follows reading order.
- **D20 — Book cover shadow.** `--shadow-book`, a new two-layer soft shadow, lifts the book cover
  off the gradient panel behind it. `box-shadow`, not `filter: drop-shadow`: the source file is a
  JPEG with no alpha channel, so there is no silhouette to trace.
- **D21 — Footer copyright** *(visible text change, approved)*. The trailing
  "| carbon neutral hosting" segment and its separator are removed. The rest of the line is
  verbatim, with the year still derived at build time under rule 1.
- **D22 — Back to top.** A pill button, fixed bottom-right, that appears after roughly one
  viewport of scroll. Vanilla custom element, passive scroll listener coalesced into a
  `requestAnimationFrame`. The arrow is the text glyph `↑` inside an `aria-hidden` span with the
  name carried by `aria-label`, so no icon library and no hand-drawn SVG. Smooth scroll normally,
  instant under `prefers-reduced-motion: reduce`; focus moves to the logo link so a keyboard user
  lands at the top of the page rather than on a button that has just vanished. While away it is
  `visibility: hidden`, so it leaves the tab order. The only content it can reach is the footer's
  centred copyright line, so below 981px the bottom footer band reserves the button's height
  (`--size-float`) as padding and the line clears it.
- **D23 — Training terms and conditions** *(new visible text, approved)*. The PDF Joel added at the
  project root is served from `public/docs/terms-and-conditions-training.pdf`. Under each course,
  directly below the prerequisites line, a single-item list reads "Terms and Conditions (PDF)" and
  links to it. This is the only string on the site that is neither the client's existing copy nor a
  pure accessibility affordance.

### Joel's design feedback, round 2, 2026-12-16

Recorded after the second build review. As with round one, every item is a deliberate, approved
departure from the live site; later visual verification should treat it as intentional. None
changes visible text. Items that amend an earlier decision say so there too.

- **D24 — Nav underline thickness.** `--size-nav-underline` drops from 3px to 2px (D14's cap of
  "2px at most"). `--space-nav-underline-offset` (8px) is unchanged — already a small gap, not
  touching the text.
- **D25 — Nav underline follows scroll position on the homepage.** Supersedes D14's "section
  anchors get no active state" for `/` only; every other page keeps D14 as written. `<rfyw-navspy>`
  (`src/components/chrome/NavScrollSpy.astro`, mounted once by `BaseLayout` only when
  `path === '/'`) runs an `IntersectionObserver` scroll-spy over `#About` and `#Testimonials`. The
  trigger line is `--nav-h` (read live off the document, same source `<rfyw-header>` keeps current)
  plus 10% of the viewport height — exactly D15's `--anchor-offset` formula — so clicking a nav
  link and scrolling there by hand land on the same active item. Home is active at the top of the
  page and carries `aria-current="page"`; About and Testimonials carry `aria-current="location"`
  instead, since they are a place within the page rather than the page itself. The script updates
  every copy of a link in the document (desktop bar and mobile panel both), so the two stay in
  sync. PrimaryNav's active/inactive styling now reads `aria-current` alone — the underline is
  always present at `text-decoration-line: underline`, transparent until `aria-current` is set —
  so the colour (and so the underline) cross-fades between items rather than popping, using the
  existing `--duration-chrome` / `--ease-chrome` chrome-transition tokens, which already collapse
  to instant under `prefers-reduced-motion: reduce`. *Interpretation call*: "the underline moves" is
  built as a colour cross-fade in place, not a bar sliding between differently-positioned words —
  simpler, and the existing per-link underline mechanism already shared by every other page's active
  state, rather than a second, bespoke indicator element only for the homepage.
- **D26 — Hero bottom padding.** Supersedes D17. The hero's bottom padding is now the same
  `section` token every ordinary section uses (`--space-section-sm` / `--space-section`), so the
  space below a hero matches the rhythm between any two sections instead of its own fixed value.
  `--space-hero-bottom` and `Section`'s `hero` padding variant are removed as dead tokens.
- **D27 — Training course title rule.** Amends D18. The rule is full width of its column
  (`after:w-full`, was a fixed 56px) and a 1px hairline (`--size-rule` is now 1px, was 3px).
- **D28 — Training Kidge and Susannah photos.** `ProfileCard` gives both portraits the same
  rendered height from 768px up: a shared fluid width token, `--size-profile-photo`
  (`clamp(280px, 40.7rem - 27.5vw, 440px)`, interpolating 768px → 1350px, floored at roughly half a
  611px desktop column and capped at roughly the photo's old unconstrained tablet width), a 1:1
  `aspect-square` crop and `object-fit: cover` cropped from the top (`object-top`) so a crop can
  only ever remove shoulders/clothing, never a face, regardless of the two source photos' different
  native aspect ratios (1:1 and roughly 1.07:1). Below 768px each photo is exactly as it was before
  D28: unconstrained, full width, native aspect ratio.

### Contact form, 2026-12-17

- **D29 — Homepage contact form goes through OpenSendForm** *(approved by Joel)*. Supersedes the
  "Forms" line of the locked stack. `ContactForm.astro` posts to Joel's OpenSendForm service
  (public form key, passed from `index.astro`; no secret belongs in this repo), with the fields
  `name`, `email`, `message` and the `_osf_hp` honeypot. The submit button is enabled and the
  "Form not working" notice is gone. `osf.js` v0.2.1 is loaded with `defer` from
  `app.opensendform.com`, only on pages that render the form. It submits with `fetch` (native POST
  if the script is absent), loads Cloudflare Turnstile itself when the service returns a site key,
  announces results to screen readers and blocks double submission, so the site adds no Turnstile
  script, widget or key of its own. These two third-party scripts are a scoped exception to the
  locked stack's "no runtime calls" and "no new runtime dependencies".
  - Its status, success and error messages are new visible text, supplied by `osf.js` or the
    service and accepted as they come. Change their wording in OpenSendForm, not here.
  - Its output is styled from tokens in `src/styles/osf.css`; one token added,
    `--color-error`. The Turnstile widget's insides are a cross-origin frame and cannot be styled.
  - The service only answers allowed origins, so on localhost the token request is refused, no
    Turnstile widget appears and real submissions fail. That is expected.
  - The category page's newsletter signup is not part of this and is unchanged.
  - *Amended by D34*: the loader, the `action` and the native-POST fallback are replaced by OSF's
    current embed code.

- **D30 — "Contact" in the main nav** *(new visible text, approved by Joel)*. After "Blog", linking
  to `/#Contact`, the existing contact-form section. On `/` it joins D25's moving underline, and
  the end of the page counts as Contact so tall screens can reach it. The scroll-spy now uses a
  passive scroll listener coalesced into `requestAnimationFrame` instead of D25's
  `IntersectionObserver`, which missed anchor jumps that skip past a section.

- **D32 — ArrowCircle** *(approved by Joel, branch `ui-tidy`)*. The text-glyph arrow in the
  back-to-top button sat off-centre because glyphs carry font metrics. New shared
  `src/components/chrome/ArrowCircle.astro` (`direction`: up / right / down / left) draws the arrow
  in CSS: a stem plus a 45°-rotated two-border chevron, built from pseudo-elements, centred with
  `display: grid; place-items: center`. No icon library, SVG or icon font. The chevron makes the tip
  end look heavier, so the arrow is nudged `--arrow-optical-shift` (0.5px) toward its tail along its
  own axis. Tokens: `--size-arrow-circle` (48px, `--size-float` now aliases it), `--size-arrow`,
  `--size-arrow-stroke`, `--arrow-optical-shift`. Only one arrow-in-circle existed on the site, the
  back-to-top button (D22), and it now uses ArrowCircle. The inline `←` / `→` in the post
  prev/next links are verbatim text in the source, not circles, and are unchanged. The component is
  `aria-hidden`; the button keeps its `aria-label`, hover (circle darkens to `--color-accent-strong`,
  also when an `a`/`button` parent is hovered) and the global `:focus-visible` ring. Verified by
  `scripts/verify-arrow-circle.mjs`: ink centre within 1px of the circle centre in all four
  directions at 390px and 1440px; zoom screenshots in `docs/arrow-circle/`. No visible text changes.

### Blog reading measure, 2026-12-18

- **D31 — Reading measure for blog posts** *(approved by Joel, branch `reading-measure`)*. Joel
  judged post text too wide on desktop: at 1440px the column was 916px, about 95ch. Narrowing
  the whole card was rejected in review: the measure applies to body text only. New token
  `--measure-reading: 65ch` (the low end of the 65–75ch range: Mulish's `ch` is wider than its
  average letter, so 65ch is still about 75–80 real characters a line). `PostLayout` leaves the
  header (title) and the prev/next links at the full card width, exactly as before D31, and caps
  only the post body (`Prose`) at that measure: paragraphs, lists, quotes, images and the headings
  inside the content, so those headings stay within the column, aligned with the text they
  introduce. The body column is centred (`mx-auto`) under the centred title: a left-aligned
  column under a centred heading leaves its left edge matching nothing. The measure is set on
  the body-size `Prose` element itself, so `ch` resolves against the body font. Images keep the
  global `max-width: 100%; height: auto`, so they never exceed the column or lose their ratio.
  Below the measure (390px and 768px) nothing changes: same widths. Blog index cards,
  teaser lists, Related Posts and other pages are untouched. No visible text changes.

### Footer credit, 2026-12-20

- **D33 — Footer credit link** *(Joel, 2026-12-20: footer credit, linked to Joel's LinkedIn)*.
  "Joel Marks" in the copyright line links to `https://www.linkedin.com/in/joelbmarks/`, in a new
  tab (`rel="noopener noreferrer"`). The wording is unchanged and the year is still derived at build
  time. The link uses the footer's existing link style (`--color-on-accent`, always underlined),
  9.40:1 on `--color-accent-strong`; D6's darker `--color-muted-text` would only lower contrast on a
  dark band. Its focus ring is also `--color-on-accent`, as the global accent ring barely shows there.

### Contact form embed code, 2026-12-27

- **D34 — openSendForm's inline-starter embed code** *(Joel, 2026-12-27)*. Amends D29. The
  `<script src>` for `osf.js`, the form's `action` and `method`, and the `formKey` / `serviceUrl`
  props are gone. `ContactForm.astro` now holds the embed code from the OSF admin panel: the form
  attributes, the `_osf_hp` field, the `data-osf-note` line, a `disabled` submit button and the
  inline starter script, byte for byte, with only `is:inline` added. Never edit or reformat it; to
  change it, copy new embed code from the admin panel. The form key, fields, labels and "Submit" are
  unchanged.
  - The starter fetches `osf.js` only when the form is within about a screen of view or is used, and
    sending needs JavaScript. *Changed by D35: only when it is used.*
  - "This form needs JavaScript." is new visible text, seen only without JavaScript, and is listed
    in `scripts/verify-text.mjs`. Connection-problem messages come from the starter as they are.
  - Turnstile now shares a row with the submit button, which wraps below it in a narrow form. The
    messages, panel and row are styled in `src/styles/osf.css`.

### Contact form, 2026-12-29

- **D35 — Embed code, format 3** *(new visible text, approved; Joel, 2026-12-29)*. Changes D34. The
  form uses openSendForm's embed code, format 3 (`data-osf-embed="3"`, `data-osf-turnstile`).
  - `data-osf-load="focus"`: nothing is requested from OSF or Cloudflare until someone uses the form.
    This no longer waits for a privacy page.
  - `data-osf-theme="light"` is fixed, because the site has no dark mode. The form lies on
    `--color-surface-contact`.
  - The code's notice about personal details stands under the fields, without a privacy link.
  - OSF places the Turnstile box and, at the right edge, the button.
  - Text on the band is `--color-heading-alt`: `--color-fg` is under 4.5:1 there.
- **D36 — Visible labels and one placeholder** *(new visible text, approved; Joel, 2026-12-29)*. The
  labels "Name", "Email Address" and "Message" show above the fields, and their placeholders are
  gone. Only the message field has a placeholder:
  "Please use this form to request contact, don’t disclose personal details."
  It goes away on focus and comes back if the field is left empty, with CSS only. It is
  `--color-placeholder`; typed text is `--color-heading-alt`, darker than before so that the two differ.
- **D37 — Privacy page** *(new visible text, approved; scoped exception to rule 1; Joel, 2026-12-29;
  changes D21 and D33)*. `/privacy/` (`src/pages/privacy.astro`) is a short policy in Susannah's name;
  Susannah is responsible for it, not Joel. The footer's copyright line ends " | Privacy", in the
  credit's style. It is never in the menu. Update the policy whenever the site gains an embed,
  analytics or browser storage, or the form asks for sensitive details or uses details for something else.

## Key files
- docs/inventory.md: every page URL and how it was found
- docs/media-manifest.md: every image and where it is used
- MISSING-MEDIA.md: images that could not be retrieved
- docs/design-tokens.md and docs/plan.md: written in the planning phase
- reference/: captured HTML and screenshots of the live site
- ISSUES.md: problems found in the source content

## Git workflow
- All changes are made on a descriptively named branch, never directly on main.
- When the work is done: push the branch, open a pull request with `gh` (a clear title, and a body summarising the changes and how to check them on local), and give Joel the PR link.
- Never merge without Joel's explicit approval in chat ("merge" or similar). Once approved: run `gh pr merge` with `--squash` and `--delete-branch`, check out main, pull, and confirm the deploy workflow run starts (`gh run list`), then report its result.
- If a merge conflicts, stop and report; never force-push main.
