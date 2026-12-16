import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/**
 * Blog posts.
 *
 * The slug comes from the filename, which is the live slug, so there is no
 * `slug` field and nothing to drift.
 *
 * Excerpts are stored rather than generated. Divi truncates them by a rule
 * that is not worth reverse-engineering, and the live site shows two different
 * lengths of the same excerpt — a short one in the homepage teasers and a long
 * one on the blog index, the category archive and the related-post cards — so
 * both are held verbatim.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    /** Divi's long excerpt: blog index, category archive, related posts. */
    excerpt: z.string(),
    /** Divi's short excerpt: homepage teasers only. */
    excerptShort: z.string(),
    /** Meta description from the live <head>; absent for one of the posts. */
    description: z.string().optional(),
  }),
});

export const collections = { blog };
