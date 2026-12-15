# Rebuild plan

Written 2026-12-15, after discovery/capture (`docs/inventory.md`, `docs/media-manifest.md`, `MISSING-MEDIA.md`, `reference/`) and the token extraction in `docs/design-tokens.md`. Nothing has been scaffolded or built.

Read with CLAUDE.md. Where this plan and CLAUDE.md disagree, CLAUDE.md wins.

---

## 1. Page analysis

Five distinct templates across the 8 live URLs. Section-by-section structure was taken from the live DOM at 1440px and checked against the captured screenshots at 390px and 1440px.

### Home (`/`) — 9 sections

| # | Anchor | Background | Structure |
|---|---|---|---|
| 0 | — | `--gradient-warm` | **Hero.** 2 cols. Left: eyebrow "Re-Find Your Way", h1, 3 leaf bullets, "Find out more" → `#WhatIs`. Right: `Hands.png` |
| 1 | — | `--gradient-cool` | **Leaf feature row.** Intro paragraph; 3 centred leaf items (Divorce / Relationship Breakdown / Bereavement); closing line "Solution focused conversations can help" |
| 2 | — | `--gradient-sand` | h2 + 2-col text/image, **image left** (`countryside.png`) |
| 3 | `#WhatIs` | `--gradient-grey` | h2 + 2-col text/image, **image right** (`confidence-selfworth-hope.png`) |
| 4 | — | `--gradient-warm` | h2 + 2-col text/image, **image left** (`leaf-capital.png`) |
| 5 | — | `--gradient-grey` | h2 + 2-col text/image, **image right** (`laptop-coffee.png`) |
| 6 | `#About` | `--gradient-sand` | h2 + 2-col text/image, **image left** (`EJBP-Susannah2.jpg`) |
| 7 | `#Testimonials` | `--gradient-cool` | h3 "Blog" + 3 blog teasers (outlined, full width); h3 "Testimonials" + 3 testimonial cards |
| 8 | `#Contact` | `--color-surface-contact` | h3 "Get in touch" + contact form |

All three required anchors (`#About`, `#Testimonials`, `#WhatIs`) sit on this page. Note `#Testimonials` is on section 7, which *starts* with the Blog heading — the anchor lands above the blog teasers, not above the testimonials. That is how the live site behaves; preserve it.

### Training (`/training/`) — 7 sections

Hero (`--gradient-warm`, 749/476 split, h2 above h1); "Where SFP Can Be Useful" (2-col text, `--color-surface-sage`); "Upcoming Training Courses" (`--color-surface-subtle`, two 3-col course blocks with price/date pills, bullet lists, Book Now / Get in touch buttons); "What Healthcare Professionals Say" (7 testimonial cards in 3-col rows, `--color-surface-sage`); "Who we are" (2-col, `Hands.png`); "Meet Your Facilitators" (2 profile cards); book promo (2-col, `sf-therapy-book.jpg` + "Purchase on Routledge").

This page is visually a different system — see decision **D5**.

### Supervision (`/supervision/`) — 2 sections

Hero (`--gradient-warm`, 749/476, h2 + 3 leaf bullets + paragraph + `countryside.png`); "Our Sessions Provide a Supportive Space To" (`--color-surface-subtle`, **5-column** row of heading-only items, then a "Reserve your place" button → `mailto:`).

The 5-col row is the only 5-column layout on the site. At 981px each column is 168px wide; below 981px all five stack.

### Blog index (`/blog/`) — 1 section

White, one 1080px column, 3 posts as outlined cards (1px `--color-border-muted`, `--radius-3xl`, 60px apart). No meta line, no pagination (markup present but empty — only 3 posts exist).

### Blog post (`/<slug>/`) — 3 sections

Posts live at the **site root**, not under `/blog/`. Page background `--color-surface-sunken`; a white 1080px card (`--radius`, `--shadow-card`, 60px padding) containing a centred 50px title and the post body at 16px/28px; a prev/next link row; then "Related Posts" — the same blog module in **grid** mode (white cards, `--shadow-card`, with a `Jun 25, 2025 | Solution Focused` meta line that the index and homepage teasers omit).

### Chrome (every page)

Top contact bar → header → body → footer, from Divi theme-builder templates.

---

## 2. Component plan

All components take content via props or slots and style only via tokens. None hard-codes copy, a colour, a URL, or anything specific to this client — so the set lifts into the second site unchanged. Props below are listed as `name: type`.

### 2.1 Layout primitives

**`Section.astro`** — the workhorse. Every page section is one of these.
- Props: `id?: string` (anchor), `background: 'warm'|'cool'|'sand'|'grey'|'white'|'subtle'|'sage'|'sunken'|'contact'`, `paddingTop?`, `paddingBottom?` (token keys, default `section`), `width?: 'wide'|'default'|'prose'` (default `wide`).
- Slot: content.
- Responsive: `--space-section` → `--space-section-sm` at ≤767px. Background gradients are full-bleed; the inner container is capped.
- Used by: every page.

**`Container.astro`** — max-width + horizontal gutter. `width: 'wide'|'default'|'prose'|'full'` → 1296 / 1080 / 960 / 100%. Mostly used inside `Section`, exposed separately for the header and top bar.

**`Row.astro` / `Col.astro`** — a thin grid. `Row` takes `cols: number[]` (fractional weights, e.g. `[1,1]` or `[749,476]`) and `gap?`. **All rows collapse to one column at ≤980px** — that single rule covers every multi-column layout on the site, including the Supervision 5-col. Avoids reaching for bespoke grid classes in each page.

### 2.2 Chrome

**`TopContactBar.astro`**
- Props: `items: { label: string; href?: string }[]`, `align?: 'start'|'end'` (default `end`).
- An item with no `href` renders as text. The live phone item has `href="#"` (ISSUES.md #1) — pass it through verbatim rather than dropping or fixing it.
- Responsive: hidden below 981px.
- Used by: all pages.

**`SiteHeader.astro`**
- Props: `logo: ImageMetadata`, `logoAlt: string`, `logoHref: string`, `logoWidth`, `logoHeight`, `nav: NavItem[]`, `currentPath: string`.
- Slots: none.
- Composes `Logo` + `PrimaryNav`. 94px tall, white.
- Responsive: ≥981px logo left / horizontal nav right. ≤980px background `--color-header-mobile`, nav replaced by the hamburger.

**`PrimaryNav.astro`**
- Props: `items: { label, href }[]`, `currentPath: string`.
- Active state: exact match on path, plus "a `#anchor` link on the current page is active" — which is why Home, About and Testimonials are all highlighted on `/`.
- Responsive: flex row ≥981px; below that it is the panel inside `MobileNav`.

**`MobileNav.astro`** — the site's only interactive element.
- A vanilla custom element `<rfyw-nav>` wrapping a `<button aria-expanded>` and the panel. Toggles a class; no framework, per CLAUDE.md.
- Behaviour to match: hamburger at ≤980px, panel opens below the header on a white/`#efefef` ground with stacked links. Add Escape-to-close and focus return — the live site has neither, but neither is a content change.
- Needs no icon library: a 3-bar hamburger is CSS (three `<span>`s or a single element with `::before`/`::after`), not a drawn SVG.

**`SiteFooter.astro`**
- Props: `columns: FooterColumn[]`, `badges?: { src, alt, width }`, `copyright: string`.
- `FooterColumn = { heading: string; items: ({ text: string } | { text: string; href: string })[] }` — the union matters: the live "Quick Links" column is five plain paragraphs with no links (ISSUES.md #3), and the footer phone number is plain text (#2). The type lets the data say so instead of the component inventing links.
- Two bands: `--color-accent` (4 cols) then `--color-accent-strong` (centred copyright, 1080px).
- Copyright year updated to the current year — the single permitted content change (CLAUDE.md rule 1).
- Responsive: 4 cols ≥981px → stacked.

### 2.3 Content sections

**`Hero.astro`**
- Props: `eyebrow?: string`, `title: string`, `titleLevel?: 1|2`, `image: ImageMetadata`, `imageAlt: string`, `split?: [number, number]` (default `[1,1]`; Training and Supervision use `[749,476]`), `background?`.
- Slots: default (body), `bullets`, `cta`.
- `titleLevel` exists because Home leads with h1 while Training and Supervision lead with h2 and put h1 (Training) or nothing (Supervision) after.
- Responsive: text then image stacked ≤980px.

**`IconBulletList.astro`** — the `leaf-up` rows.
- Props: `items: { icon: ImageMetadata; iconAlt: string; text: string }[]`, `iconSize?: number` (default 50).
- Icon left, text right, left-aligned. Used in the Home hero and the Supervision hero.

**`IconFeatureRow.astro`** — the leaf feature row.
- Props: `items: { icon, iconAlt, label }[]`, `columns?: number` (default = `items.length`).
- Slots: `intro`, `outro`.
- Icon above centred label. Home section 1 only, but it is a distinct, reusable shape.

**`TextImageSection.astro`** — the single most-used section (6× on Home, 2× on Training).
- Props: `heading?: string`, `headingLevel?: 2|3`, `image: ImageMetadata`, `imageAlt: string`, `imageSide: 'left'|'right'`, `background`, `id?`.
- Slot: default (prose body).
- Responsive: ≤980px always image **below** text regardless of `imageSide`, matching the live stacking order.

**`SectionHeading.astro`** — `level: 1-6`, `align?: 'start'|'center'`, `size?` token key, `color?: 'heading'|'alt'`. Decouples heading level from size, which this site needs: the same visual 32px treatment appears as h3 on Home and h3 on Training, and the 50px treatment is h1 on a post but h2 on "Related Posts".

**`Prose.astro`** — wraps rich body copy and applies `--text-lead` / `--text-body`, paragraph spacing, and link colour, so page files stay plain HTML. `size?: 'lead'|'body'|'sm'`.

**`Button.astro`**
- Props: `href?: string`, `variant: 'primary'|'alt'`, `shape: 'pill'|'rounded'`, `size: 'md'|'sm'`, `disabled?: boolean`.
- `shape` is needed because the source genuinely has both (100px on Home/Supervision, 6px on Training) — see D5. `disabled` is for the contact form submit.

### 2.4 Cards and collections

**`TestimonialCard.astro`** — `quote: string`, `attribution?: string`, `variant: 'plain'|'panel'`. `plain` = Home (transparent, `--radius-xl`, 20px padding); `panel` = Training (white outer card with `--shadow-soft`, translucent inner). Quote text is passed verbatim, including the unbalanced and straight quote marks logged in ISSUES.md #14/#15.

**`TestimonialGrid.astro`** — `items`, `columns?: number` (3), `variant`. Stacks ≤980px.

**`PostTeaser.astro`** — one blog card. Props: `title`, `href`, `excerpt`, `meta?: string`, `moreLabel: string` ("read more"), `variant: 'outlined'|'card'`.
- `outlined` = blog index (1px `--color-border-muted`, `--radius-3xl`) and homepage (2px `--color-border`, `--radius`) — two outline flavours, so `variant` may need to be `'outline-muted' | 'outline-soft' | 'card'`.
- `card` = related posts (white, `--shadow-card`, shows `meta`).

**`PostTeaserList.astro`** — `posts`, `variant`, `columns?: number`, `gap?`. 1 column on index/home, grid for related posts.

**`CourseCard.astro`** (Training) — `title`, `price`, `prerequisite`, `dates: string[]`, `actions: ButtonProps[]`, and slots for the "What will be covered?" / "What will be included?" columns. Props-only; no Training copy inside.

**`Pill.astro`** — `text`, `tone: 'info'|'muted'`. The price/date/prerequisite pills.

**`ProfileCard.astro`** — `name`, `role`, `image`, `imageAlt`; slot for the bio. Facilitators.

**`MediaPromo.astro`** — `image`, `imageAlt`, `title`, `actions`, `imageSide`, `imageBackground?`; slot for body. The book promo. Generic enough to reuse.

### 2.5 Blog post

**`PostLayout.astro`** (in `src/layouts/`) — `title`, `pubDate`, `category`, `prev?`, `next?`. Sunken page background, white `--shadow-card` article card, centred title, `<slot />` for rendered Markdown, then `PostNav` and `RelatedPosts`.

**`PostNav.astro`** — `prev?: {title,href}`, `next?: {title,href}`. Renders "← Title" / "Title →".

**`RelatedPosts.astro`** — `heading`, `posts`. Wraps `PostTeaserList` in `card` variant.

### 2.6 Form

**`ContactForm.astro`**
- Props: `action?: string`, `fields: Field[]`, `submitLabel: string`, `disabled: boolean`, `notice?: string`.
- Fields: Name (text), Email Address (email), Message (textarea) — placeholders only, no visible labels on the live site. Add visually-hidden `<label>`s: an accessibility addition, not a content change.
- Per CLAUDE.md: built fully, submit **disabled**, with a visible "Form not working" notice beside it. `action` stays empty until the OpenSendForm endpoint arrives.
- The live form has a reCAPTCHA widget. Do **not** port it — it is a third-party runtime dependency and the form does not submit yet. Noted as D9.
- Responsive: Name/Email side by side ≥981px, Message full width; all stacked below.

### 2.7 Component → page matrix

| Component | Home | Training | Supervision | Blog | Post |
|---|:--:|:--:|:--:|:--:|:--:|
| TopContactBar / SiteHeader / PrimaryNav / MobileNav / SiteFooter | ● | ● | ● | ● | ● |
| Section / Container / Row / Col | ● | ● | ● | ● | ● |
| Hero | ● | ● | ● | | |
| IconBulletList | ● | | ● | | |
| IconFeatureRow | ● | | | | |
| TextImageSection | ● | ● | | | |
| SectionHeading / Prose / Button | ● | ● | ● | ● | ● |
| TestimonialCard / TestimonialGrid | ● | ● | | | |
| PostTeaser / PostTeaserList | ● | | | ● | ● |
| CourseCard / Pill | | ● | | | |
| ProfileCard / MediaPromo | | ● | | | |
| ContactForm | ● | | | | |
| PostLayout / PostNav / RelatedPosts | | | | | ● |

### 2.8 Portability to the second site

Nothing in the list above names Susannah, Re-find Your Way, or a leaf. The leaf graphics enter as `ImageMetadata` props on `IconBulletList` / `IconFeatureRow`, so the second site passes its own marks or none. Copy lives in the page files; tokens live in one CSS file. Moving the set means copying `src/components/`, `src/styles/tokens.css`, and swapping the token values.

---

## 3. Structure

### 3.1 `src/` layout

```
src/
  assets/images/            # already populated, original filenames (CLAUDE.md rule 5)
  components/
    layout/   Section.astro Container.astro Row.astro Col.astro
    chrome/   TopContactBar.astro SiteHeader.astro PrimaryNav.astro
              MobileNav.astro SiteFooter.astro Logo.astro
    content/  Hero.astro TextImageSection.astro SectionHeading.astro
              Prose.astro Button.astro IconBulletList.astro IconFeatureRow.astro
    cards/    TestimonialCard.astro TestimonialGrid.astro PostTeaser.astro
              PostTeaserList.astro CourseCard.astro Pill.astro
              ProfileCard.astro MediaPromo.astro
    blog/     PostNav.astro RelatedPosts.astro
    form/     ContactForm.astro FormField.astro
  content/
    blog/     n-is-for-noticing.md
              i-is-for-instead.md
              b-is-for-beginning-and-h-is-for-hope.md
    config.ts
  data/
    site.ts                 # nav items, contact details, footer columns
  layouts/
    BaseLayout.astro        # <head>, fonts, chrome, <slot/>
    PostLayout.astro
  pages/
    index.astro
    training.astro
    supervision.astro
    blog/index.astro
    [post].astro
  styles/
    tokens.css              # @theme — the only file with literal colour values
    global.css
```

### 3.2 URL → file mapping

Every live slug is preserved exactly. Astro config: `output: 'static'`, `site: 'https://refindyourway.co.uk'`, **no `base`**, `trailingSlash: 'always'`, `build.format: 'directory'` — so each page emits `<slug>/index.html` and resolves at the trailing-slash URL the live site uses.

| Live URL | File | Emitted |
|---|---|---|
| `/` | `src/pages/index.astro` | `index.html` |
| `/training/` | `src/pages/training.astro` | `training/index.html` |
| `/supervision/` | `src/pages/supervision.astro` | `supervision/index.html` |
| `/blog/` | `src/pages/blog/index.astro` | `blog/index.html` |
| `/n-is-for-noticing/` | `src/pages/[post].astro` | `n-is-for-noticing/index.html` |
| `/i-is-for-instead/` | `src/pages/[post].astro` | `i-is-for-instead/index.html` |
| `/b-is-for-beginning-and-h-is-for-hope/` | `src/pages/[post].astro` | `b-is-for-beginning-and-h-is-for-hope/index.html` |
| `/category/solution-focused/` | — | **not planned** — see D2 |

Posts sit at the root, so `[post].astro` is a root-level dynamic route whose `getStaticPaths` returns exactly the three collection slugs. Astro resolves static routes before dynamic ones, so `/training/` and `/blog/` are never captured by it. The three in-page anchors (`#About`, `#Testimonials`, `#WhatIs`) are `id` props on the relevant `Section`s in `index.astro`.

Also to carry over: a `public/CNAME` containing `refindyourway.co.uk`, and `.nojekyll`. Per CLAUDE.md, Pages settings and DNS stay untouched — Joel does those.

### 3.3 Blog content collection

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title:       z.string(),   // verbatim, e.g. "B is for Beginning and H is for Hope"
    pubDate:     z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category:    z.string(),   // "Solution Focused" — all three
    excerpt:     z.string(),   // verbatim Divi excerpt, trailing "…" included
    description: z.string().optional(), // meta description from the live <head>
  }),
});

export const collections = { blog };
```

Notes:
- **Slug comes from the filename**, which is the live slug — no `slug` field, nothing to drift.
- `excerpt` is stored rather than generated. Divi's auto-excerpt truncation is not reproducible by rule, and the index, homepage teasers and related-post cards all show the *same* string, so storing the rendered text verbatim is both simpler and exact.
- **Sort the index by `pubDate` descending** — that reproduces the live order exactly. All three posts were published on 2025-06-25 minutes apart (N 12:52:41, I 12:54:18, B 12:56:03), so newest-first gives B → I → N, which is what the live index shows. No explicit ordering field is needed.
- Frontmatter dates confirmed from each post's JSON-LD; `b-is-for-beginning…` was modified 2026-11-21.
- Meta `description` exists for two posts and is **absent** for `b-is-for-beginning-and-h-is-for-hope` on the live site — hence optional.

### 3.4 Text extraction — guaranteeing verbatim content

CLAUDE.md rule 1 is the hardest constraint here, and eyeballing it will not hold across 8 pages. Three steps, dev-only tooling:

**Step 1 — extract.** `scripts/extract-text.mjs` parses `reference/html/*.html` (already captured and immutable) with an HTML parser (dev dependency; `node-html-parser` or `cheerio`), strips Divi chrome, and writes `reference/text/<slug>.json` — an ordered list of `{ path, tag, text }` for every text node in document order, with character entities decoded and nothing else altered. Curly quotes, en dashes, non-breaking spaces and double spaces survive as-is.

**Step 2 — author.** Page copy is written into the `.astro` files by **copy-paste from that extraction**, never retyped. Blog post bodies become Markdown in `src/content/blog/`.

**Step 3 — verify.** `scripts/verify-text.mjs` builds the site, extracts text from `dist/` with the same walker, and diffs it against `reference/text/`. The diff is **exact on characters**, normalising only: leading/trailing whitespace per node, and runs of whitespace *introduced by HTML indentation* — never entities, quote style, or `&nbsp;`. It is wired as an npm script and must pass before any deploy.

Two things the verifier must be told to expect, so they do not read as failures:
- the footer copyright year (the one permitted change), and
- whatever D3 decides about the empty paragraphs described next.

**A problem found while planning.** `b-is-for-beginning-and-h-is-for-hope` contains leftover Gutenberg artefacts that Divi renders:
- ~10 `<p>` elements whose only content is an HTML comment (`<p><!-- /wp:paragraph --></p>`), each taking up a line of vertical space on the live page;
- runs of up to 9 consecutive `&nbsp;` used to indent quoted lines;
- `<strong><span style="text-decoration: underline;">do not</span></strong>` — bold **and** underlined inline;
- a bare parenthesised URL, `(https://ukasfp.site-ym.com/page/reviewhmoon).The book is…`, with no space after the full stop.

Plain Markdown will not round-trip the empty paragraphs or the nbsp indentation. This needs a decision (**D3**) and a new ISSUES.md entry; I have not edited ISSUES.md during this planning session.

### 3.5 Images

Per CLAUDE.md rule 5, originals from `src/assets/images/` with original filenames, through Astro's `<Image>` for responsive `srcset` and modern formats. Intrinsic sizes and display sizes are in `docs/design-tokens.md` §8. Every live `<img>` has empty or missing `alt` (ISSUES.md #6) — decision **D4** covers what to write instead, since leaving them all empty would carry a real accessibility defect into a brand-new site.

### 3.6 Fonts

Astro's built-in `experimental.fonts` is still experimental as of the current stable release, so **Fontsource** (`@fontsource/mulish`, `@fontsource/alegreya-sans-sc`) is the safer pick under "latest stable only" — self-hosted, build-time, no runtime call to Google. Weights per `docs/design-tokens.md` §2.2: Alegreya Sans SC 400/700, Mulish 400/500/700, `latin` + `latin-ext`. Worth re-checking the Astro fonts API's status at build time; if it has gone stable, prefer it.

### 3.7 Build order

1. Astro + Tailwind scaffold, `tokens.css`, fonts, `BaseLayout`.
2. Chrome: top bar, header, nav, mobile nav, footer — visible on every page, so it validates the tokens early.
3. Layout primitives (`Section`, `Container`, `Row`, `Col`).
4. `scripts/extract-text.mjs`, then `reference/text/*.json`.
5. Home — exercises the most components.
6. Blog collection + index + post layout.
7. Supervision (small), then Training (largest, most bespoke).
8. Contact form, disabled with its notice.
9. `scripts/verify-text.mjs` green across all 7 pages.
10. Responsive QA against `reference/screenshots/` at 390 and 1440.
11. GitHub Actions workflow, `CNAME`, `.nojekyll`.

---

## 4. Decisions I need from you

Ordered by how much they change the work.

**D1 — Mobile type scale.** Divi's mobile overrides are inconsistent in the source: one homepage h2 scales 43→20px while another stays at **45px on a 390px screen** (it overflows), and blog card titles shrink to **14.5px**, smaller than body text. Reproduce the source exactly, or apply one consistent `clamp()` scale so the phone layout holds together? *My recommendation: consistent scale, with the exceptions logged in ISSUES.md.* This is a look-and-feel change, so it is yours to make, not mine.

**D2 — `/category/solution-focused/`.** A live, reachable URL (every post links to it) but auto-generated by WordPress and absent from the sitemap. Rebuild it as a static archive, drop it (the links then 404), or keep the links and redirect the URL to `/blog/`?

**D3 — The Gutenberg artefacts in `b-is-for-beginning-and-h-is-for-hope`.** Empty comment-only paragraphs, 9-nbsp indentation, and a bold-underlined phrase (§3.4). Reproduce the rendered result exactly — which means raw HTML in the Markdown and keeping blank paragraphs that exist only because of a migration artefact — or render the post as clean Markdown, keeping every word identical but losing the stray vertical gaps? *My recommendation: clean Markdown, preserving the underline and the indentation, dropping the empty paragraphs, logged in ISSUES.md.* Rule 1 is about text, and no text changes either way — but it is close enough to the line that I want your call.

**D4 — Alt text.** Every image on the live site has empty or missing `alt`. Options: (a) carry the defect over; (b) I write descriptive alt text and you review it; (c) Susannah writes it. Decorative leaves should stay `alt=""` under any option. *My recommendation: (b).*

**D5 — The Training page's second design system.** It was built outside Divi and brings its own palette (pale-blue pills `#d6f0ff`/`#6fb9f2`, a `#70a2b2` button, `#0089f2` links), its own button shape (6px, 11px uppercase text — against 100px pills with 14px text everywhere else), and its own card treatments. Reproduce it faithfully, or normalise it to the site palette and button style? Normalising is a visible change to that page, but it is the single biggest thing stopping the site from looking like one site. *My recommendation: normalise buttons and links to the site tokens; keep the card and pill layouts, since those carry real structure.*

**D6 — `#98aba3` on white.** 2.42:1 contrast, used for nav links, "read more" and footer fine print at 14–15px — well below WCAG AA. Reproduce, or darken within the same hue? (`#677a70` reaches 4.57:1; the existing `--color-accent` `#546767` is 5.98:1 and is already used for the current nav item.) This is a brand-colour change, so it is Susannah's call as much as yours.

**D7 — Two near-identical form field tints.** Inputs use `rgba(255,255,255,0.5)`, the textarea `rgba(255,255,255,0.54)`. Almost certainly an accident. Normalise to 0.5, or keep both?

**D8 — Blog-index card titles at weight 600.** Alegreya Sans SC has no 600 weight, so the live site is showing browser-synthesised bold. Round to 400 (matching every other heading), round to 700, or reproduce the synthesis?

**D9 — reCAPTCHA.** The live contact form carries a reCAPTCHA widget. I am planning to omit it: the form does not submit yet, it is a third-party runtime dependency, and it is not content. Confirm — and when the OpenSendForm endpoint arrives, say whether spam protection should come back and in what form.

**D10 — Site name.** ISSUES.md #8 records five spellings across the live site ("Re-find Your Way", "ReFind Your Way", "Re-Find Your Way", "Re-find your Way", "Refind Your Way"). Rule 1 says reproduce each occurrence as-is, which I will do in body copy. But `<title>`, Open Graph and any JSON-LD need **one** canonical form. Confirm "Re-find Your Way" (the current WordPress site title), or give me the preferred spelling.

**D11 — Favicon.** None exists on the live site. Supply one, or ship without?
