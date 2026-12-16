import { chromium } from 'playwright';
import http from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = '/Users/joel/dev/vs-code/clients/Susannah Stobart RefindYourWay/dist';
const OUT = process.env.SHOT_DIR || '/tmp/shots';

const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.png':'image/png',
  '.jpg':'image/jpeg', '.webp':'image/webp', '.woff2':'font/woff2', '.json':'application/json', '.svg':'image/svg+xml' };

const server = http.createServer((req, res) => {
  let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (existsSync(p) && statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!existsSync(p)) { res.writeHead(404); res.end('nf'); return; }
  res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
  createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(4321, r));

const browser = await chromium.launch();
const pages = process.argv.slice(2);
const errors = [];
for (const route of pages) {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on('pageerror', (e) => errors.push(`${route} ${width}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`${route} ${width} console: ${m.text()}`); });
    await page.goto(`http://localhost:4321${route}`, { waitUntil: 'networkidle' });

    // Scroll the whole page so lazily-loaded images are fetched before the
    // full-page screenshot, then wait for them all to decode.
    await page.evaluate(async () => {
      const step = window.innerHeight;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
      await Promise.all(
        [...document.images].filter((i) => !i.complete).map((i) => i.decode().catch(() => {})),
      );
    });
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const name = (route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '-'));
    await page.screenshot({ path: `${OUT}/${name}-${width}.png`, fullPage: true });
    console.log(`${name}-${width}  overflow=${overflow}px`);
    await page.close();
  }
}
if (errors.length) console.log('\nERRORS:\n' + errors.join('\n'));
await browser.close();
server.close();
