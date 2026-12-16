// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { unwrapKnownBadAutolink } from './src/lib/markdown-fixes.mjs';

// Static site on GitHub Pages at the apex domain — no `base`.
// `trailingSlash: 'always'` + `build.format: 'directory'` reproduce the live
// WordPress URLs exactly (see docs/plan.md §3.2).
export default defineConfig({
  site: 'https://refindyourway.co.uk',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,

  // Fonts are downloaded and served from this origin at build time — no runtime
  // request to Google (CLAUDE.md, locked stack). Weights are only those the live
  // site actually renders (docs/design-tokens.md §2.2).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Alegreya Sans SC',
      cssVariable: '--font-heading-face',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Mulish',
      cssVariable: '--font-body-face',
      weights: [400, 500, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      display: 'swap',
    },
  ],

  markdown: {
    // GFM (tables, footnotes, task lists) stays on — the default, and needed
    // by the client's second site and the shared template. The one casualty
    // is GitHub-flavoured autolinking, which turns the bare URL in
    // "b-is-for-beginning-and-h-is-for-hope" into a link and, because the
    // source is missing a space after the full stop, a broken one (swallows
    // ").The" into the href). The live site renders all of it as plain text;
    // CLAUDE.md rule 2 says reproduce, log, don't fix. `unwrapKnownBadAutolink`
    // (src/lib/markdown-fixes.mjs) undoes just that one link after parsing,
    // rather than disabling autolinking — or GFM — site-wide.
    processor: satteri({ hastPlugins: [unwrapKnownBadAutolink()] }),
  },

  vite: { plugins: [tailwindcss()] },
});
