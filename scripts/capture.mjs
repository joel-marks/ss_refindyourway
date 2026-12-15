import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const pages = [
  { slug: 'home', url: 'https://refindyourway.co.uk/' },
  { slug: 'training', url: 'https://refindyourway.co.uk/training/' },
  { slug: 'supervision', url: 'https://refindyourway.co.uk/supervision/' },
  { slug: 'blog', url: 'https://refindyourway.co.uk/blog/' },
  { slug: 'n-is-for-noticing', url: 'https://refindyourway.co.uk/n-is-for-noticing/' },
  { slug: 'i-is-for-instead', url: 'https://refindyourway.co.uk/i-is-for-instead/' },
  { slug: 'b-is-for-beginning-and-h-is-for-hope', url: 'https://refindyourway.co.uk/b-is-for-beginning-and-h-is-for-hope/' },
  { slug: 'category-solution-focused', url: 'https://refindyourway.co.uk/category/solution-focused/' },
];

const root = path.resolve(import.meta.dirname, '..');
const htmlDir = path.join(root, 'reference/html');
const shotDir = path.join(root, 'reference/screenshots');
const cssDir = path.join(root, 'reference/css');

await mkdir(htmlDir, { recursive: true });
await mkdir(shotDir, { recursive: true });
await mkdir(cssDir, { recursive: true });

const browser = await chromium.launch();
const cssUrls = new Set();

for (const { slug, url } of pages) {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });

    page.on('response', async (res) => {
      const ct = res.headers()['content-type'] || '';
      if (ct.includes('text/css')) cssUrls.add(res.url());
    });

    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);

    if (width === 1440) {
      const html = await page.content();
      await writeFile(path.join(htmlDir, `${slug}.html`), html, 'utf-8');
    }

    await page.screenshot({ path: path.join(shotDir, `${slug}-${width}.png`), fullPage: true });
    await page.close();
    console.log(`captured ${slug} @ ${width}px`);
  }
}

await browser.close();

// Download discovered CSS files
for (const cssUrl of cssUrls) {
  try {
    const res = await fetch(cssUrl);
    if (!res.ok) continue;
    const text = await res.text();
    const u = new URL(cssUrl);
    let name = path.basename(u.pathname) || 'style.css';
    if (!name.endsWith('.css')) name += '.css';
    // avoid collisions
    let outPath = path.join(cssDir, name);
    let i = 1;
    while (await fileExists(outPath)) {
      outPath = path.join(cssDir, name.replace('.css', `-${i}.css`));
      i++;
    }
    await writeFile(outPath, text, 'utf-8');
    console.log(`saved css ${name} <- ${cssUrl}`);
  } catch (e) {
    console.error(`failed css ${cssUrl}: ${e.message}`);
  }
}

async function fileExists(p) {
  try {
    await (await import('node:fs/promises')).access(p);
    return true;
  } catch {
    return false;
  }
}
