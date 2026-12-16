/**
 * Shared post helpers for the index, the category archive, the homepage
 * teasers, the related-post cards and the prev/next nav.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_CATEGORY, CATEGORY_PATH } from '../data/site';

export type Post = CollectionEntry<'blog'>;

/**
 * Newest first. All three posts were published on the same day minutes apart,
 * so this reproduces the live order (B → I → N) with no ordering field.
 */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Posts live at the site root, not under /blog/. */
export const postHref = (post: Post) => `/${post.id}/`;

/** "Jun 25, 2025", as WordPress formats it. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function toTeaser(post: Post, options: { short?: boolean; meta?: boolean } = {}) {
  return {
    title: post.data.title,
    href: postHref(post),
    excerpt: options.short ? post.data.excerptShort : post.data.excerpt,
    meta: options.meta
      ? {
          date: formatDate(post.data.pubDate),
          category: post.data.category,
          categoryHref: CATEGORY_PATH,
        }
      : undefined,
  };
}

export { BLOG_CATEGORY, CATEGORY_PATH };
