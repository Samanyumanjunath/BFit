import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const dir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const existing = fs.readdirSync(dir).filter(f => f.startsWith('screenshot-')).length;
const n = existing + 1;
const filename = label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`;

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
await page.evaluate(() => new Promise(r => setTimeout(r, 1000)));

// Scroll through the page to trigger intersection observers
await page.evaluate(async () => {
  const distance = 400;
  const delay = 150;
  const scrollHeight = document.body.scrollHeight;
  for (let i = 0; i < scrollHeight; i += distance) {
    window.scrollTo(0, i);
    await new Promise(r => setTimeout(r, delay));
  }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 500));
});

// Force all reveal elements visible as fallback
await page.evaluate(() => {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
});
await page.evaluate(() => new Promise(r => setTimeout(r, 500)));

const fullHeight = await page.evaluate(() => document.body.scrollHeight);
await page.setViewport({ width: 1440, height: fullHeight });
await page.evaluate(() => new Promise(r => setTimeout(r, 500)));

await page.screenshot({ path: path.join(dir, filename), fullPage: true });
console.log(`Screenshot saved: temporary screenshots/${filename}`);
await browser.close();
