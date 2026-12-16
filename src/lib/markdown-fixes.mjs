/**
 * Satteri hast plugin: undoes one specific autolink.
 *
 * GFM autolink-literal spots the bare URL in
 * b-is-for-beginning-and-h-is-for-hope — but the source is missing a space
 * after the closing parenthesis and full stop, so Satteri's autolinker
 * swallows the following ").The" into the href and link text too. The live
 * site (plain WordPress, no autolinking) renders all of it as plain text
 * (CLAUDE.md rule 2: log, don't fix the source typo).
 *
 * Rather than turn GFM off for the whole site, unwrap just this one link
 * back into a plain text node with the same characters, so the rendered
 * page is byte-identical to the live site.
 */
/** @import { HastPluginDefinition } from 'satteri' */

const BAD_HREF = 'https://ukasfp.site-ym.com/page/reviewhmoon).The';

/** @returns {HastPluginDefinition} */
export function unwrapKnownBadAutolink() {
  return {
    name: 'unwrap-known-bad-autolink',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        if (node.properties?.href !== BAD_HREF) return undefined;
        return { type: 'text', value: ctx.textContent(node) };
      },
    },
  };
}
