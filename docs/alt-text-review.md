# Alt text for client sign-off

Written 2026-12-16 under **CLAUDE.md → Decisions → D4**, a scoped exception to rule 1.

Every `<img>` on the live site has an empty or missing `alt` attribute (ISSUES.md #6). Carrying
that into a brand-new site would ship a known accessibility defect, so alt text has been written
for each meaningful image and left empty on the purely decorative ones.

**Nothing visible on the page changed.** Alt text is only read by screen readers, by search
engines, and when an image fails to load.

**Susannah: please read the "Proposed alt text" column and tell Joel about anything you would word
differently** — particularly the two portrait descriptions, which describe you, and the three
facilitator/author names.

The strings live in one file, `src/data/images.ts`, so changes are a single edit each.

## Meaningful images

| File | Where it appears | Proposed alt text |
|---|---|---|
| `logo.png` | Site header, every page | Re-find Your Way |
| `logos-group.png` | Footer, every page | UKASFP Practice Accredited Member and International Alliance of Solution-Focused Teaching Institutes logos |
| `Hands.png` | Home hero; Training "Who we are" | Single-line drawing of two open hands held side by side, palms up. |
| `countryside.png` | Home "What is Solution Focused Practice"; Supervision hero | Single-line drawing of a winding path leading through hills, trees and wildflowers. |
| `confidence-selfworth-hope.png` | Home `#WhatIs` | Single-line drawing in which a tangled knot unwinds into the handwritten words hope, self worth and confidence, ending in a sunburst. |
| `laptop-coffee.png` | Home "Practicalities and Details"; Training hero | Single-line drawing of an open laptop, keyboard and mug of coffee on a desk. |
| `leaf-capital.png` | Home "Benefits of Solution Focused Practice?" | Single-line drawing of a seedling growing beside rising stacks of coins. |
| `EJBP-Susannah2.jpg` | Home `#About` | Susannah Stobart, seated, wearing glasses and a blue floral shirt. |
| `susannahsobart.jpg` | Training "Meet Your Facilitators" | Susannah Stobart, smiling, wearing glasses and a dark red cardigan. |
| `Kidge-photo-2024.jpg` | Training "Meet Your Facilitators" | Kidge Burns, smiling, wearing a dark top. |
| `sf-therapy-book.jpg` | Training book promo | Cover of Working with Solution Focused Brief Therapy in Healthcare Settings: A Practical Guide by Kidge Burns and Sarah Northcott. |

## Decorative images — deliberately empty `alt=""`

These leaf marks sit beside or above text that already says everything they convey. Giving them
alt text would make a screen reader announce the same thing twice.

| File | Where it appears |
|---|---|
| `leaf-up.png` | Bullet marker, Home hero (3×) and Supervision hero (3×) |
| `leaf-left.png` | Above the label "Divorce", Home |
| `leaf-centre.png` | Above the label "Relationship Breakdown", Home |
| `leaf-right.png` | Above the label "Bereavement", Home |

## Notes

- The logo's alt is the site name rather than "logo": it is a link to the homepage, so a screen
  reader reads it as the destination.
- The favicon derived from the logo's leaf mark (D11) is also awaiting review — see ISSUES.md #17.
