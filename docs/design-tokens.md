# Design tokens

Extracted 2026-12-15 from `reference/css/` and from computed styles measured on the live site at 390 / 768 / 980 / 981 / 1440px (read-only Playwright pass, see "How these were measured" at the end).

Every value below is given as **source value → token → role**. Tokens are declared once as CSS custom properties in Tailwind's CSS-first `@theme` block. Per CLAUDE.md, no raw hex appears in any component.

---

## 1. Colour

### 1.1 Where the palette comes from

Divi stores the site palette in a `:root` block emitted inline on every page. This is the authoritative source — everything else in the CSS is a Divi default that the site never uses.

```css
:root{
  --gcid-primary-color:   #546767;
  --gcid-secondary-color: #98aba3;
  --gcid-heading-color:   #546767;
  --gcid-body-color:      #546072;
  --gcid-link-color:      #1e6666;
  --gcid-36fd78a7-…:      rgba(124,218,36,0.64);  /* defined, never used */
  --gcid-828accbb-…:      rgba(0,0,0,0.08);       /* border colour */
}
```

Divi defaults present in the CSS but **never rendered** on this site — do not carry them over: `#2ea3f2` (Divi blue), `#333`, `#666`, `#999`, `#bbb`, `#e5e5e5`, `#e8e8e8`.

### 1.2 Core semantic tokens

| Source value | Token | Role | Evidence |
|---|---|---|---|
| `#ffffff` | `--color-bg` | Page background, card surfaces | `body` computed bg on all 5 pages |
| `#546072` | `--color-fg` | Default body text | `body{color:var(--gcid-body-color)}`; every `<p>` |
| `#546767` | `--color-heading` | All headings h1–h6 | `h1,h2,h3,h4,h5,h6{color:var(--gcid-heading-color)}` |
| `#546767` | `--color-accent` | Buttons, footer, current nav item, post meta | 32 occurrences; all 4 primary buttons |
| `#3b4949` | `--color-accent-strong` | Footer bottom bar | Footer section 1 bg |
| `#98aba3` | `--color-muted` | Top-bar background, idle nav links, "read more", footer fine print, blog card border | 8 occurrences + computed nav/link colours |
| `#1e6666` | `--color-link` | Inline links in prose | `a{color:var(--gcid-link-color)}` |
| `rgba(0,0,0,0.08)` | `--color-border` | Card and form-field borders | `--gcid-828accbb-…`; blog cards, inputs |
| `#98aba3` | `--color-border-muted` | Blog-index card outline (1px) | Computed on `/blog/` articles |

Contrast note: `--color-muted` `#98aba3` on white is **2.42:1** — below WCAG AA for the 14–15px text it is used at (nav, "read more", footer fine print). Reproducing the live site means reproducing this. **D6 resolved:** `--color-muted` keeps `#98aba3` for surfaces; a new `--color-muted-text` `#677a70` (4.57:1) is used for the small text that sits on white. Logged in ISSUES.md for client review.

### 1.3 Surface tokens

| Source value | Token | Role |
|---|---|---|
| `#ffffff` | `--color-surface` | Post article card, training testimonial + facilitator cards, related-post cards |
| `#f9f9f9` | `--color-surface-subtle` | Training "Upcoming Courses" section, Supervision section 1 |
| `#e4e6e1` | `--color-surface-sage` | Training sections 1 and 3 |
| `rgba(0,0,0,0.05)` | `--color-surface-sunken` | Blog-post page background (≈ `#f2f2f2` over white) |
| `rgba(152,171,163,0.59)` | `--color-surface-contact` | Homepage `#Contact` section tint (`--color-muted` at 59%) |
| `rgba(255,255,255,0.5)` | `--color-field` | Contact form text inputs |
| `rgba(255,255,255,0.54)` | — | Contact form textarea — 0.54 vs 0.50. **D7 resolved:** normalised to `--color-field` (0.5); no separate token. |
| `rgba(255,255,255,0.76)` | `--color-surface-translucent` | Training testimonial inner panel |
| `#efefef` | `--color-header-mobile` | Mobile header / open mobile menu background (≤980px) |

### 1.4 Section gradients

Four gradients carry nearly all of the site's colour. They alternate down the homepage to separate sections; no section uses a flat colour except Contact.

| Source value | Token | Used by |
|---|---|---|
| `linear-gradient(90deg,#ffecd2 0%,#fcb7a0 100%)` | `--gradient-warm` | Home hero, Home "Benefits", Training hero, Supervision hero |
| `linear-gradient(170deg,#fcfcfb 0%,#d3dadc 100%)` | `--gradient-cool` | Home intro (leaf feature row), Home blog+testimonials |
| `linear-gradient(90deg,#fcfcfb 0%,#dcd2ca 100%)` | `--gradient-sand` | Home "What is SF Practice", Home "About" |
| `linear-gradient(90deg,#cad3d5 0%,#ecefef 100%)` | `--gradient-grey` | Home `#WhatIs`, Home "Practicalities", Training "Who we are" / "Facilitators" / book |

Note `--gradient-cool` runs at **170deg** while the other three run at 90deg. That is in the source; keep it.

### 1.5 Off-palette colours (Training page only)

The Training page was authored outside Divi (see ISSUES.md #16 — it carries Replit build metadata) and introduces colours that exist nowhere else on the site:

| Source value | Proposed token | Role |
|---|---|---|
| `#d6f0ff` / border `#6fb9f2` | `--color-pill-bg` / `--color-pill-border` | Price and date pills ("£225", "Date: 22nd and 23rd APR 2027…") |
| `#70a2b2` | `--color-accent-alt` | "Purchase on Routledge" button |
| `#3f4444` | `--color-heading-alt` | Training sub-headings (h4, 19px) |
| `#0089f2` | `--color-link-alt` | Inline links in Training body copy |
| `#bcbcb8` | `--color-border-card` | Facilitator card border |
| `linear-gradient(149deg,rgba(43,135,218,0.46) 0%,rgba(41,196,169,0.61) 100%)` | `--gradient-book` | Column behind the book cover |

These are a second, unrelated palette. **D5 resolved:** buttons and links on Training are normalised to the site system (pill shape, `--color-accent`, `--color-link`), so `--color-accent-alt` and `--color-link-alt` are **not** created. The card and pill layouts are kept, so `--color-pill-bg` / `--color-pill-border`, `--color-heading-alt`, `--color-border-card` and `--gradient-book` are kept. No existing token matches the pale blue, so `--color-pill-bg` / `--color-pill-border` are the one added pair (noted per D5).

### 1.6 Other measured values

| Source value | Token | Role |
|---|---|---|
| `#ffffff` | `--color-on-accent` | Text on `--color-accent` / `--color-muted` (buttons, top bar, footer) |
| `rgba(76,102,91,0.77)` | `--color-fg-mobile-nav` | Hamburger icon and mobile menu links (≤980px) |

---

## 2. Typography

### 2.1 Families

Both families are Google Fonts, requested on every page.

| Source | Token | Role |
|---|---|---|
| `--et_global_heading_font: 'Alegreya Sans SC'` | `--font-heading` | All headings, blog card titles, post titles |
| `--et_global_body_font: 'Mulish'` | `--font-body` | Body, nav, buttons, forms, meta |

Divi's full stack is `var(--et_global_heading_font,sans-serif),Helvetica,Arial,Lucida,sans-serif`. Use a shorter honest fallback: `'Alegreya Sans SC', ui-sans-serif, system-ui, sans-serif` and `'Mulish', ui-sans-serif, system-ui, sans-serif`.

**Alegreya Sans SC is a small-caps face** — the small-caps look in every heading comes from the font itself, not from `font-variant`. Do not add `font-variant: small-caps`.

### 2.2 Weights to fetch

The live site requests far more than it uses. Requested vs. actually rendered:

| Family | Requested by live site | Actually rendered | Fetch |
|---|---|---|---|
| Alegreya Sans SC | 100, 300, 400, 500, 700, 800, 900 + all italics, 7 subsets | **400** everywhere; **700** on two Training h3; **600** on blog-index card title links | 400, 700 |
| Mulish | variable `200..1000`, upright + italic, 7 subsets | **400** body, **500** nav, **700** buttons / "read more" | 400, 500, 700 |

Alegreya Sans SC has **no 600 weight** — the browser synthesises it on the blog-index card titles. Reproducing it needs either synthetic bolding or a substitution to 700. **D8 resolved:** use 700.

Subset to `latin` + `latin-ext` only (the live site fetches cyrillic, cyrillic-ext, greek, greek-ext, vietnamese; no page uses them). Serve locally per CLAUDE.md — no runtime call to Google.

### 2.3 Type scale (desktop ≥981px)

| Element | Size / line-height | Ratio | Token | Where |
|---|---|---|---|---|
| Post title (h1) | 50px / 60px | 1.2 | `--text-display` | Blog post pages, "Related Posts" h2 |
| Section heading (h2) | 43px / 51.6px | 1.2 | `--text-4xl` | Home + Training + Supervision section titles |
| Section heading, alt (h2) | 45px / 54px | 1.2 | — | Home only, 4 instances — a 2px inconsistency in the source |
| Page title (h1) | 36px / 41.4px | 1.15 | `--text-3xl` | Home hero, Training hero |
| Sub-section (h3) | 32px / 41.6px | 1.3 | `--text-2xl` | "Blog", "Testimonials", "Get in touch", Training section heads |
| Blog card title | 26px / 36.4px | 1.4 | `--text-xl` | Blog index + homepage teasers |
| Training h3 (bold) | 26px / 33.8px, **700** | 1.3 | — | Course card titles |
| Training h3 | 22px / 28.6px | 1.3 | — | |
| Card heading (h4) | 24px / 33.6px | 1.4 | `--text-lg` | Training |
| Footer heading (h5) | 19px / 26.6px | 1.4 | `--text-base-lg` | All four footer columns |
| Training sub-head (h4) | 19px / 26.6px | 1.4 | — | `--color-heading-alt` |
| Small heading (h4) | 18px / 25.2px | 1.4 | `--text-base` | Training, Supervision, related-post titles |
| Lead paragraph | 18px / 31.5px | 1.75 | `--text-lead` | Most body copy on Home / Training / Supervision |
| Post body | 16px / 28px | 1.75 | `--text-body` | Blog post content, footer columns, form fields |
| Base / meta | 14px / 23.8px | 1.7 | `--text-sm` | `--et_global_body_font_size:14px`, `--et_global_body_font_height:1.7em`; excerpts, meta, top bar |
| Nav link | 15px / 1, **500**, uppercase | — | `--text-nav` | Primary nav |
| Button | 14px, **700** | — | `--text-button` | Primary buttons |
| Training button | 11px, **700**, uppercase | — | — | "Book Now", "Get in touch" |

Base is 14px with `line-height: 1.7em` (`--et_global_body_font_*`), but almost no visible paragraph actually renders at 14px — the common body size is 18px on the brochure pages and 16px in posts.

### 2.4 Type scale (mobile ≤767px)

Divi applies its own mobile overrides. The result is **inconsistent in the source** — some headings scale, some do not:

| Element | Desktop | Mobile | Behaviour |
|---|---|---|---|
| Hero h1 | 36px | 36px | **does not scale** |
| Section h2 (43px) | 43px | 20px | scales hard (−53%) |
| Section h2 (45px) | 45px | **45px** | **does not scale** — overflows a 390px viewport |
| Blog card title | 26px | 14.5px | scales to below body size |
| Post h1 | 50px | 20px | scales hard |
| h3 | 32px | 17px | scales |
| h4 | 18px | 13px | scales |
| Training h3 (26/22px) | 26 / 22px | 26 / 22px | **does not scale** (authored outside Divi) |
| Footer h5 | 19px | 19px | does not scale |
| Body base | 14px | 16px | scales **up** (`@media (max-width:767px){body{font-size:16px}}`) |

The 45px-stays-45px case and the 14.5px card title are the two that look wrong on a phone. **D1 resolved: this table is not reproduced.** One consistent `clamp()` scale derived from the desktop sizes is used instead (see CLAUDE.md -> Decisions); the table stands as a record of the source.

---

## 3. Spacing rhythm

| Source value | Token | Role |
|---|---|---|
| `--section-padding: 56px` (renders 54px) | `--space-section` | Vertical padding on every section, desktop. Divi computes `4%` of a 1350px reference width → 54px |
| `30px` | `--space-section-sm` | Section padding ≤767px (`@media (max-width:767px){.et_pb_section{padding:30px 0}}`) |
| `--section-gutter: 60px` | `--space-gutter` | Between stacked sections |
| `--row-gutter-vertical: 40px` | `--space-row-y` | Between rows in a section |
| `--row-gutter-horizontal: 5.5%` | `--space-col-x` | Between columns |
| `--module-gutter: 30px` | `--space-module` | Between modules in a column |
| `60px` / `42px` | `--space-card-y` | Blog card bottom margin, desktop / mobile |
| `60px` | `--space-card-pad` | Blog post article card padding |
| `20px` | `--space-card-pad-sm` | Testimonial card padding |
| `19px 19px 25px` | — | Related-post card padding |
| `14px 24px` | — | Training facilitator / course card padding |
| `12px 24px` | `--space-button` | Button padding (all buttons, every page) |
| `18px 16px` | `--space-field` | Form field padding |
| `8px 0` | — | Top contact bar padding (→ 40px tall) |
| `0 11px` | — | Top contact bar item spacing |
| `31px 0` | — | Nav link padding (→ 94px header) |

Several sections use asymmetric padding in the source (`54px` top / `5px` bottom on Home sections 0, 4, 9; `17px` top / `100px` bottom on the Training book section; `54px` / `7px` on the footer top). These are deliberate-looking tweaks; reproduce them per-section rather than forcing symmetry.

---

## 4. Layout: content widths and breakpoints

### 4.1 Widths

| Source value | Token | Role |
|---|---|---|
| `--content-width: 80%` | — | Divi global, overridden in practice |
| `90%` capped at `1296px` | `--width-wide` | Most content rows, and the header row (measured 1296px at 1440px viewport) |
| `--content-max-width: 1080px` | `--width-default` | Homepage blog + contact rows, footer bottom bar, related posts, post card |
| `960px` | `--width-prose` | Blog post text column (1080px card − 60px padding each side) |
| `100%` | `--width-full` | Top contact bar strip |
| `204 × 94px` | `--size-logo` | Header logo, fixed at every width |

### 4.2 Breakpoints

From the Divi CSS, in order of how much they do:

| Breakpoint | Count in CSS | What changes |
|---|---|---|
| `≥981px` | 7 rules | Desktop. Top contact bar visible, horizontal nav visible, columns side by side |
| `≤980px` | 31 rules | **Primary breakpoint.** Top bar hidden, nav → hamburger, header bg `#efefef`, **all multi-column rows stack to one column** |
| `≤767px` | 32 rules | Mobile type scale, section padding 54→30px, body 14→16px |
| `768–980px` | 3 rules | Tablet nudges |
| `≤479px` | 3 rules | Small-phone nudges |
| `≥1350px` | 2 rules | Section padding 54px, row padding 27px |

Verified by measurement: at 980px every row is one column and the nav is a hamburger; at 981px the 2-col rows split 417/417 and the top bar appears.

Tailwind's defaults do not line up with these. Define custom screens: `md: 768px`, `lg: 981px`, `xl: 1350px`, plus `sm: 480px`. The one that matters is **`lg: 981px`** — it drives both the nav swap and all column stacking.

---

## 5. Border radii

| Source value | Token | Role |
|---|---|---|
| `6px` | `--radius` | Default — 49 elements: buttons on Training, form fields, post card, related-post cards, homepage blog cards |
| `4px` | `--radius-sm` | Training price / date pills |
| `10px` | `--radius-lg` | Training facilitator cards |
| `13px` | `--radius-xl` | Testimonial cards (home + training inner panel) |
| `14px` | `--radius-2xl` | Training testimonial card outer |
| `19px` | `--radius-3xl` | Blog-index post cards |
| `100px` | `--radius-pill` | "Find out more", "Submit", "Reserve your place" buttons |
| `6px 6px 0 0` | — | One Divi internal element, all pages |

Note the inconsistency in the source: pill buttons (100px) on Home and Supervision, 6px buttons on Training. Same component, two shapes — see decision D5.

---

## 6. Shadows

| Source value | Token | Role |
|---|---|---|
| `rgba(0,0,0,0.12) 0 24px 72px -12px` | `--shadow-card` | Blog post article card, related-post cards |
| `rgba(0,0,0,0.09) 0 12px 18px -6px` | `--shadow-soft` | Training testimonial cards |
| `rgba(0,0,0,0.11) 0 6px 18px -6px` | `--shadow-sm` | Training facilitator cards |
| `rgba(0,0,0,0.3) 0 12px 18px -6px` | `--shadow-strong` | One homepage element |
| `rgba(0,0,0,0.3) 0 2px 18px -6px` | — | Training |
| `rgba(0,0,0,0.3) 0 0 18px 0 inset` | `--shadow-inset` | Training |
| `rgb(128,128,128) 0 0 5px 0` | — | One homepage element — a hard grey shadow, visually out of place |

Most of the site has **no shadow at all**; shadows appear only on blog post cards and on the Training page.

---

## 7. Borders

| Source value | Token | Role |
|---|---|---|
| `2px solid rgba(0,0,0,0.08)` | `--border-card` | Homepage blog teasers, all form fields |
| `1px solid #98aba3` | `--border-muted` | Blog-index post cards |
| `1px solid #6fb9f2` | — | Training pills |
| `1px solid #bcbcb8` | — | Training facilitator cards |

---

## 8. Decorative treatments

### 8.1 Leaf graphics

Five leaf PNGs, all 512×512 source except the large one. They are the site's only iconography — hand-drawn line art matching the logo.

| File | Rendered size | Role |
|---|---|---|
| `leaf-up.png` | 50 × 50px | Bullet marker in a left-aligned icon+text row. 3× in the Home hero, 3× in the Supervision hero |
| `leaf-left.png` | 50 × 50px | Centred icon above a label — "Divorce" |
| `leaf-centre.png` | 50 × 50px | Centred icon above a label — "Relationship Breakdown" |
| `leaf-right.png` | 50 × 50px | Centred icon above a label — "Bereavement" |
| `leaf-capital.png` | 612 × 448px desktop, 351 × 257px mobile | Full illustration (a seedling growing from stacked coins) in the "Benefits of Solution Focused Practice?" section |

The first four are Divi "blurb" modules: `leaf-up` uses `blurb_position_left` (icon beside text), the other three use `blurb_position_top` (icon above centred text). Two distinct components.

CLAUDE.md forbids hand-drawn SVG icons and asks before adding an icon library — **no icon library is needed**. The leaves are the icons, and they are already in `src/assets/images/`.

### 8.2 Line-art illustrations

The same hand-drawn style carries the section imagery. All render at 612px wide on desktop (half of a 1296px row), full width on mobile:

| File | Intrinsic | Used on |
|---|---|---|
| `Hands.png` | 2048 × 1500 | Home hero, Training "Who we are" |
| `countryside.png` | 1536 × 1125 | Home "What is SF Practice", Supervision hero |
| `confidence-selfworth-hope.png` | 1536 × 1125 | Home `#WhatIs` |
| `laptop-coffee.png` | 1536 × 1125 | Home "Practicalities", Training hero |

Photographs (different treatment — no line art): `EJBP-Susannah2.jpg` 854×1280, `Kidge-photo-2024.jpg` 737×687, `susannahsobart.jpg` 1000×1000, `sf-therapy-book.jpg` 1061×1500.

Chrome: `logo.png` 700×322 (rendered 204×94), `logos-group.png` 500×150 (rendered 295px wide in the footer).

### 8.3 Other treatments

- **Top contact bar**: full-bleed `#98aba3` strip, 40px tall, white 14px text, right-aligned, three items. Hidden below 981px.
- **Header**: white, 94px tall, logo left / nav right. Idle nav links `#98aba3`, current page `#546767`, 15px / 500 / uppercase.
- **Footer**: two stacked bands — `#546767` with four columns (54px top / 7px bottom padding), then `#3b4949` with a single centred copyright line. All footer text white except the copyright, which is `#98aba3` at 14px.
- **No favicon exists** on the live site (ISSUES.md #7). **D11 resolved:** one is derived from the logo's leaf mark, with apple-touch-icon and manifest sizes.
- **No hover or focus styling** was found on any button or card beyond Divi's defaults.

---

## 9. Proposed `@theme` block

Sketch only — not written to the repo during this planning phase.

```css
@theme {
  /* families */
  --font-heading: 'Alegreya Sans SC', ui-sans-serif, system-ui, sans-serif;
  --font-body:    'Mulish', ui-sans-serif, system-ui, sans-serif;

  /* core colour */
  --color-bg:            #ffffff;
  --color-fg:            #546072;
  --color-heading:       #546767;
  --color-accent:        #546767;
  --color-accent-strong: #3b4949;
  --color-muted:         #98aba3;
  --color-link:          #1e6666;
  --color-on-accent:     #ffffff;
  --color-border:        rgb(0 0 0 / 0.08);
  --color-border-muted:  #98aba3;

  /* surfaces */
  --color-surface:         #ffffff;
  --color-surface-subtle:  #f9f9f9;
  --color-surface-sage:    #e4e6e1;
  --color-surface-sunken:  rgb(0 0 0 / 0.05);
  --color-surface-contact: rgb(152 171 163 / 0.59);
  --color-field:           rgb(255 255 255 / 0.5);

  /* gradients */
  --gradient-warm: linear-gradient(90deg,  #ffecd2 0%, #fcb7a0 100%);
  --gradient-cool: linear-gradient(170deg, #fcfcfb 0%, #d3dadc 100%);
  --gradient-sand: linear-gradient(90deg,  #fcfcfb 0%, #dcd2ca 100%);
  --gradient-grey: linear-gradient(90deg,  #cad3d5 0%, #ecefef 100%);

  /* type */
  --text-display: 50px;  --text-display--line-height: 1.2;
  --text-4xl:     43px;  --text-4xl--line-height:     1.2;
  --text-3xl:     36px;  --text-3xl--line-height:     1.15;
  --text-2xl:     32px;  --text-2xl--line-height:     1.3;
  --text-xl:      26px;  --text-xl--line-height:      1.4;
  --text-lg:      24px;  --text-lg--line-height:      1.4;
  --text-base-lg: 19px;  --text-base-lg--line-height: 1.4;
  --text-base:    18px;  --text-base--line-height:    1.4;
  --text-lead:    18px;  --text-lead--line-height:    1.75;
  --text-body:    16px;  --text-body--line-height:    1.75;
  --text-sm:      14px;  --text-sm--line-height:      1.7;
  --text-nav:     15px;

  /* spacing */
  --space-section:    54px;
  --space-section-sm: 30px;
  --space-gutter:     60px;
  --space-row-y:      40px;
  --space-module:     30px;

  /* widths */
  --width-wide:    1296px;
  --width-default: 1080px;
  --width-prose:    960px;

  /* radii */
  --radius-sm:   4px;
  --radius:      6px;
  --radius-lg:  10px;
  --radius-xl:  13px;
  --radius-2xl: 14px;
  --radius-3xl: 19px;
  --radius-pill: 100px;

  /* shadows */
  --shadow-card: 0 24px 72px -12px rgb(0 0 0 / 0.12);
  --shadow-soft: 0 12px 18px -6px  rgb(0 0 0 / 0.09);
  --shadow-sm:   0 6px 18px -6px   rgb(0 0 0 / 0.11);

  /* breakpoints */
  --breakpoint-sm:  480px;
  --breakpoint-md:  768px;
  --breakpoint-lg:  981px;
  --breakpoint-xl: 1350px;
}
```

Tailwind's default colour palette is removed per CLAUDE.md (`--color-*: initial;` before the block above).

---

## How these were measured

Divi's CSS is minified, split across 20 generated files, and full of defaults the site never renders — reading it alone cannot tell you which values are live. So values were taken two ways and cross-checked:

1. **Static**: `reference/css/*.css` for the `:root` palette, the Divi customizer block, the layout variables and the media-query list.
2. **Computed**: a read-only Playwright pass over the five distinct page templates (home, training, supervision, blog index, blog post) at 390 / 768 / 980 / 981 / 1440px, recording `getComputedStyle` for every visible heading, paragraph, list item, link, section, row, column, button, card and form field.

Where the two disagreed, the computed value wins and is what appears above. The scripts were run from the session scratchpad and are not committed — no project files were created or modified by the measurement.
