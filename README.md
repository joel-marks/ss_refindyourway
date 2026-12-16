# Re-find Your Way

Astro static rebuild of [refindyourway.co.uk](https://refindyourway.co.uk), replacing the
WordPress/Divi site. Deployed to GitHub Pages at the apex domain.

Read **CLAUDE.md** first — it holds the project rules and the recorded design decisions, and it
wins wherever it disagrees with anything else.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the built site |
| `npm run verify-text` | Diff `dist/` against the captured live site, character for character. **Run after every build.** |
| `npm run extract-text` | Regenerate `reference/text/` from `reference/html/` |
| `node scripts/make-favicon.mjs` | Regenerate the site icon from `logo.png` |
| `node scripts/screenshot.mjs /` | Screenshot built pages at 390px and 1440px |

## How content works

- **Page copy** lives in the `.astro` page files, extracted from `reference/text/` — never retyped.
  `npm run verify-text` is what keeps it honest.
- **Blog posts** are Markdown in `src/content/blog/`. The filename is the live slug.
- **Chrome copy** (nav, top bar, footer) is in `src/data/site.ts`.
- **Images and their alt text** are in `src/data/images.ts`; the alt text awaits client sign-off in
  `docs/alt-text-review.md`.

## Styling

`src/styles/tokens.css` is the only file in the project containing a literal colour, font stack,
size or gradient. Tailwind's default palette, type scale, breakpoints, radii and shadows are reset
to nothing, so only the semantic tokens exist. Components take content via props and slots and
style via tokens alone — the set is meant to lift into the second site unchanged.

## Deployment

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. `public/CNAME` carries
the custom domain. **Repo Pages settings and DNS are Joel's — this repo does not touch them.**

## Documentation

- `docs/inventory.md` — every live URL and how it was found
- `docs/media-manifest.md` — every image and where it is used
- `docs/design-tokens.md` — every token, its source value, and the evidence
- `docs/plan.md` — page analysis, component plan, structure
- `docs/alt-text-review.md` — alt text awaiting client sign-off
- `ISSUES.md` — problems in the source content, reproduced rather than fixed
- `MISSING-MEDIA.md` — nothing missing
