# Missing media

**Nothing is missing. No placeholders are in use.**

Re-checked 2026-12-16 at the start of the build phase, in case files had been added or
changed by hand since the capture.

All 15 images referenced across the 7 content pages (plus the category archive) are present in
`src/assets/images/`, under their original `wp-content/uploads` filenames, and every one decodes
at its expected intrinsic size:

| File | Intrinsic size |
|---|---|
| `confidence-selfworth-hope.png` | 1536 × 1125 |
| `countryside.png` | 1536 × 1125 |
| `EJBP-Susannah2.jpg` | 854 × 1280 |
| `Hands.png` | 2048 × 1500 |
| `Kidge-photo-2024.jpg` | 737 × 687 |
| `laptop-coffee.png` | 1536 × 1125 |
| `leaf-capital.png` | 1536 × 1125 |
| `leaf-centre.png` | 512 × 512 |
| `leaf-left.png` | 512 × 512 |
| `leaf-right.png` | 512 × 512 |
| `leaf-up.png` | 512 × 512 |
| `logo.png` | 700 × 322 |
| `logos-group.png` | 500 × 150 |
| `sf-therapy-book.jpg` | 1061 × 1500 |
| `susannahsobart.jpg` | 1000 × 1000 |

See `docs/media-manifest.md` for where each one is used and how the originals were retrieved
around the Divi 4→5 migration bug.

## Deliberately not retrieved

Four files exist in the WordPress media library but are referenced by no discovered page
(`EJBP-Susannah1.jpg`, `susannah.jpg`, `susannah-in-garden_smaller.jpg`, `iasti-1-150x150-1.png`).
They are listed in `docs/media-manifest.md` in case they belong on a page the migration broke.

## Added during the rebuild

The site icon (`public/favicon-*.png`, `public/apple-touch-icon.png`) is not a retrieved asset: the
live site has no favicon, so under CLAUDE.md D11 it is derived by cropping the leaf mark out of the
client's own `logo.png`. `scripts/make-favicon.mjs` regenerates it.
