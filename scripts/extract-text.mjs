/*
 * Dev-only. Extracts every visible text node from the captured reference HTML
 * in document order and writes it to reference/text/.
 *
 * This exists so page copy is never retyped (CLAUDE.md rule 1). Author pages by
 * copying out of reference/text/<slug>.txt, then run scripts/verify-text.mjs to
 * prove the built site says the same thing, character for character.
 *
 * Run: npm run extract-text
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { load, walk } from './lib/text-walk.mjs';

const root = path.resolve(import.meta.dirname, '..');
const htmlDir = path.join(root, 'reference/html');
const outDir = path.join(root, 'reference/text');

await mkdir(outDir, { recursive: true });

const files = (await readdir(htmlDir)).filter((f) => f.endsWith('.html')).sort();

for (const file of files) {
  const slug = file.replace(/\.html$/, '');
  const html = await readFile(path.join(htmlDir, file), 'utf8');
  const doc = load(html);
  const body = doc.querySelector('body') ?? doc;
  const nodes = walk(body);

  await writeFile(
    path.join(outDir, `${slug}.json`),
    JSON.stringify(nodes, null, 1) + '\n',
  );

  // A plain-text companion, one node per line, for authoring by copy-paste.
  await writeFile(
    path.join(outDir, `${slug}.txt`),
    nodes.map((n) => `${String(n.tag).padEnd(10)}\t${n.text}`).join('\n') + '\n',
  );

  console.log(`${slug.padEnd(40)} ${String(nodes.length).padStart(4)} text nodes`);
}

console.log(`\nwrote ${files.length * 2} files to reference/text/`);
