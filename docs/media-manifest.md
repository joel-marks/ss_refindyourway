# Media manifest

Images were found by scanning `<img>` src/srcset and CSS `background-image: url()` across all 8 captured pages, cross-checked against Jetpack's `/image-sitemap-1.xml` (which lists every media attachment with its original, un-resized, un-CDN'd URL).

## The migration bug

Divi's 4→5 migration has left most `<img>` tags on the live site pointing at a broken host: `i0.wp.com/refindyourway.co.uk.joelmarks.se/wp-content/uploads/...` (note `.joelmarks.se` appended to the domain — a staging/dev hostname baked into production), or in the case of the logo and footer image, the broken host directly with no CDN wrapper at all: `https://refindyourway.co.uk.joelmarks.se/wp-content/uploads/...`. These broken URLs are logged in ISSUES.md. For every file below, the ORIGINAL was instead retrieved directly from `https://refindyourway.co.uk/wp-content/uploads/...` (verified against `/image-sitemap-1.xml`, which still has the correct host), stripping the CDN wrapper, the `.joelmarks.se` suffix, query strings, and any `-WIDTHxHEIGHT` resize suffix.

All retrieved. Nothing is in MISSING-MEDIA.md.

## Retrieved — `src/assets/images/`

| Filename | Original URL | Used on | Element / context |
|---|---|---|---|
| `logo.png` | https://refindyourway.co.uk/wp-content/uploads/2025/06/logo.png | All 8 pages | Site header logo (every page, via the Divi header template). No alt text in the source. |
| `logos-group.png` | https://refindyourway.co.uk/wp-content/uploads/logos-group.png | All 8 pages | Footer "logos-group" image (accreditation/membership logos), via the Divi footer template. No alt text. |
| `EJBP-Susannah2.jpg` | https://refindyourway.co.uk/wp-content/uploads/EJBP-Susannah2.jpg | Home | About section (`#About`) — portrait photo next to "About Susannah Stobart – Solution Focused Practitioner". |
| `Hands.png` | https://refindyourway.co.uk/wp-content/uploads/Hands.png | Home, Training | Home: hero/intro section under "Solution Focused Therapeutic and Coaching Conversations". Training: reused in a later section. |
| `confidence-selfworth-hope.png` | https://refindyourway.co.uk/wp-content/uploads/confidence-selfworth-hope.png | Home | "What is Solution Focused" section (`#WhatIs`), under "What can you expect from a Solution Focused conversation?". |
| `countryside.png` | https://refindyourway.co.uk/wp-content/uploads/countryside.png | Home, Supervision | Home: "What is Solution Focused Practice" section. Supervision: under "Solution Focused Supervision" heading. |
| `laptop-coffee.png` | https://refindyourway.co.uk/wp-content/uploads/laptop-coffee.png | Home, Training | Home: "Re-find your Way – Practicalities and Details" section. Training: reused. |
| `leaf-capital.png` | https://refindyourway.co.uk/wp-content/uploads/leaf-capital.png | Home | Decorative leaf graphic near "Benefits of Solution Focused Practice?" / "What can you expect..." section. |
| `leaf-centre.png` | https://refindyourway.co.uk/wp-content/uploads/leaf-centre.png | Home | Decorative leaf graphic, no alt text, no nearby heading (background/divider element). |
| `leaf-left.png` | https://refindyourway.co.uk/wp-content/uploads/leaf-left.png | Home | Decorative leaf graphic, same as above. |
| `leaf-right.png` | https://refindyourway.co.uk/wp-content/uploads/leaf-right.png | Home | Decorative leaf graphic, same as above. |
| `leaf-up.png` | https://refindyourway.co.uk/wp-content/uploads/leaf-up.png | Home, Supervision | Home: decorative. Supervision: under "Solution Focused Supervision" heading. |
| `Kidge-photo-2024.jpg` | https://refindyourway.co.uk/wp-content/uploads/Kidge-photo-2024.jpg | Training | "Meet Your Facilitators" section — portrait of Kidge Burns. |
| `sf-therapy-book.jpg` | https://refindyourway.co.uk/wp-content/uploads/sf-therapy-book.jpg | Training | Book cover image, in the Susannah Stobart facilitator-bio section (after her UKASFP conference paragraph). |
| `susannahsobart.jpg` | https://refindyourway.co.uk/wp-content/uploads/susannahsobart.jpg | Training | "Meet Your Facilitators" section — portrait of Susannah Stobart. |

**Accessibility note:** every single `<img>` found across all 8 pages has an empty/missing `alt` attribute. Logged in ISSUES.md.

## In the media library but not referenced on any discovered page

Found via `/image-sitemap-1.xml` only — not downloaded, since nothing currently uses them. Flagging in case they belong on a page that's broken/missing content due to the Divi migration:

| Filename | Attachment page | Original URL |
|---|---|---|
| `EJBP-Susannah1.jpg` | /evoto/ | https://refindyourway.co.uk/wp-content/uploads/EJBP-Susannah1.jpg |
| `susannah.jpg` | /susannah/ | https://refindyourway.co.uk/wp-content/uploads/susannah.jpg |
| `susannah-in-garden_smaller.jpg` | /susannah-in-garden_smaller/ | https://refindyourway.co.uk/wp-content/uploads/susannah-in-garden_smaller.jpg |
| `iasti-1-150x150-1.png` | /iasti-1-150x150-1/ | https://refindyourway.co.uk/wp-content/uploads/iasti-1-150x150-1.png |

## Not applicable — excluded from retrieval

- `wp-content/themes/Divi/core/admin/fonts/modules/.../modules.svg#ETmodules` — Divi's icon font, a theme asset, not client content.
- `wp-content/themes/Divi/includes/builder/styles/images/preloader.gif` — Divi loading spinner, theme asset.
- `pixel.wp.com/g.gif?...` — Jetpack Stats tracking pixel, not a real image.
- Favicon / site icon: **none found**. No `<link rel="icon">` (or any variant) exists in the `<head>` of any captured page. Logged in ISSUES.md.
