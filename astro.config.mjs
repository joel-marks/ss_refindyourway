// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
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

  vite: { plugins: [tailwindcss()] },
});
