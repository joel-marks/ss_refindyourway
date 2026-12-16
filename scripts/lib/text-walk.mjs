/*
 * Shared text walker used by both scripts/extract-text.mjs (reads
 * reference/html/) and scripts/verify-text.mjs (reads dist/). Both sides must
 * walk identically or the diff is meaningless.
 *
 * What it does NOT do: change entities, quote style, dashes or non-breaking
 * spaces. Those are exactly the things CLAUDE.md rule 1 protects.
 */
import { parse } from 'node-html-parser';

/** Elements whose text is never visible copy. */
const SKIP = new Set(['script', 'style', 'noscript', 'template', 'svg', 'head', 'title']);

/**
 * Collapse only the whitespace that HTML itself collapses: runs of space,
 * tab and newline become one space. U+00A0 is deliberately left alone — it is
 * content, and the source uses it.
 */
export function normaliseNode(text) {
  return text.replace(/[ \t\r\n\f]+/g, ' ').trim();
}

const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  hellip: '…', mdash: '—', ndash: '–', rsquo: '’',
  lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·',
  copy: '©', reg: '®', trade: '™', pound: '£',
  euro: '€', deg: '°', times: '×', shy: '­',
  laquo: '«', raquo: '»', bull: '•', dagger: '†',
  larr: '←', rarr: '→', harr: '↔', prime: '′',
};

/** Decode numeric and the named entities WordPress actually emits. */
export function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z][a-z0-9]*);/gi, (m, name) => {
      const k = name.toLowerCase();
      return k in ENTITIES ? ENTITIES[k] : m;
    });
}

/**
 * Walk a parsed document and return visible text nodes in document order.
 * @returns {{tag: string, path: string, text: string}[]}
 */
export function walk(root) {
  const out = [];

  const visit = (node, path) => {
    // nodeType 3 === text
    if (node.nodeType === 3) {
      const text = normaliseNode(decode(node.rawText || ''));
      if (text) {
        const parent = node.parentNode;
        out.push({ tag: (parent?.rawTagName || 'text').toLowerCase(), path, text });
      }
      return;
    }
    if (node.nodeType !== 1) return;

    const tag = (node.rawTagName || '').toLowerCase();
    if (SKIP.has(tag)) return;
    if (node.getAttribute && node.getAttribute('aria-hidden') === 'true') return;

    const counts = new Map();
    for (const child of node.childNodes) {
      let step;
      if (child.nodeType === 1) {
        const t = (child.rawTagName || '').toLowerCase();
        const n = (counts.get(t) || 0) + 1;
        counts.set(t, n);
        step = `${t}[${n}]`;
      } else {
        step = '#text';
      }
      visit(child, path ? `${path}/${step}` : step);
    }
  };

  visit(root, '');
  return out;
}

/** Parse an HTML string into a document root suitable for walk(). */
export function load(html) {
  return parse(html, {
    comment: false,
    blockTextElements: { script: false, noscript: false, style: false, pre: true },
  });
}
