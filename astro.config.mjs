// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';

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
    // GitHub-flavoured autolinking would turn the bare URL in
    // "b-is-for-beginning-and-h-is-for-hope" into a link — and, because the
    // source is missing a space after the full stop, a broken one. The live
    // site renders it as plain text; CLAUDE.md rule 2 says reproduce, log,
    // don't fix. Nothing in the posts needs the rest of GFM.
    //
    // Smart punctuation stays off (the default): the posts already carry the
    // source's own curly quotes and dashes, and nothing should rewrite them.
    processor: satteri({ features: { gfm: false } }),
  },

  vite: { plugins: [tailwindcss()] },
});
