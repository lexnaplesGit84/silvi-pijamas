// Build: downloads product photos, writes the website and renders the PDF catalog.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { renderSite } from './site.mjs';
import { renderCatalog } from './catalog.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(root, 'public');
const data = JSON.parse(await fs.readFile(path.join(root, 'products.json'), 'utf8'));

await fs.rm(out, { recursive: true, force: true });
await fs.mkdir(path.join(out, 'img'), { recursive: true });
await fs.mkdir(path.join(out, 'fonts'), { recursive: true });

// fonts
const fontFiles = {
  'great-vibes': ['great-vibes-latin-400-normal.woff2'],
  'playfair-display': ['playfair-display-latin-400-normal.woff2', 'playfair-display-latin-700-normal.woff2', 'playfair-display-latin-400-italic.woff2'],
  poppins: ['300', '400', '500', '600', '700'].map((w) => `poppins-latin-${w}-normal.woff2`),
};
for (const [pkg, files] of Object.entries(fontFiles))
  for (const f of files) await fs.copyFile(path.join(root, 'node_modules/@fontsource', pkg, 'files', f), path.join(out, 'fonts', f));

// images
async function getImage(url) {
  const tries = url.includes('fotoscatalogo') ? [url, 'https://catalogo.org.pe/api/foto.php?f=' + encodeURIComponent(new URL(url).pathname)] : [url];
  for (const u of tries) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://catalogo.org.pe/' } });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      console.log('  HTTP', r.status, u);
    } catch (e) { console.log('  fail', u, e.message); }
  }
  return null;
}
let missing = 0;
await Promise.all(data.products.flatMap((p) => p.img.map(async (u, i) => {
  const dest = path.join(out, 'img', `${p.id}-${i}.jpg`);
  const buf = await getImage(u);
  if (buf) {
    await sharp(buf).resize({ width: 1000, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
  } else {
    missing++;
    await sharp({ create: { width: 800, height: 1000, channels: 3, background: '#f6d3dc' } }).jpeg().toFile(dest);
  }
})));
console.log(`images ok, missing=${missing}`);
await sharp(path.join(out, 'img', 'jingle-bell-pink-0.jpg')).resize(1200, 630, { fit: 'cover', position: 'top' }).toFile(path.join(out, 'img', 'og.jpg'));

// website
await fs.writeFile(path.join(out, 'index.html'), renderSite(data));
console.log('index.html written');

// PDF catalog
const catHtml = renderCatalog(data, pathToFileURL(path.join(out, 'img')).href + '/', pathToFileURL(path.join(out, 'fonts')).href + '/');
const catPath = path.join(root, 'catalog.print.html');
await fs.writeFile(catPath, catHtml);
try {
  const puppeteer = (await import('puppeteer-core')).default;
  const { PDFDocument } = await import('pdf-lib');
  let executablePath = process.env.CHROME_PATH, args = ['--no-sandbox', '--allow-file-access-from-files'];
  if (!executablePath) {
    const chromium = (await import('@sparticuz/chromium')).default;
    executablePath = await chromium.executablePath();
    args = [...chromium.args, '--allow-file-access-from-files'];
  }
  const browser = await puppeteer.launch({ executablePath, args, headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
  await page.goto(pathToFileURL(catPath).href, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.evaluateHandle('document.fonts.ready');
  const pdf = await PDFDocument.create();
  pdf.setTitle('Silvi - Coleccion Navidena (Pre-venta)');
  for (const el of await page.$$('.page')) {
    const jpg = await el.screenshot({ type: 'jpeg', quality: 82 });
    const img = await pdf.embedJpg(jpg);
    const p = pdf.addPage([595.28, 841.89]);
    p.drawImage(img, { x: 0, y: 0, width: 595.28, height: 841.89 });
  }
  await fs.writeFile(path.join(out, 'catalogo-silvi.pdf'), await pdf.save());
  await browser.close();
  console.log('catalogo-silvi.pdf written');
} catch (e) {
  console.log('PDF step failed:', e.message);
}
