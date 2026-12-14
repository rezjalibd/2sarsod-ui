// ممیزی نهایی موبایل همه‌ی صفحه‌ها: سرریز افقی + خطای کنسول
import puppeteer from '/tmp/uitest/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PAGES } from './registry.mjs';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/tmp/browsers/chrome-headless-shell/linux-159.0.8154.59/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
const bad = [];
for (const page of PAGES) {
  const file = page.path === '' ? join(ROOT, 'index.html') : page.path === '404.html' ? join(ROOT, '404.html') : join(ROOT, page.path, 'index.html');
  const tab = await browser.newPage();
  const errs = [];
  tab.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  await tab.evaluateOnNewDocument(() => { try { sessionStorage.setItem('ds-cookie', '1'); } catch (e) {} });
  await tab.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await tab.goto(pathToFileURL(file).href, { waitUntil: 'networkidle0', timeout: 60000 });
  const over = await tab.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (over > 0 || errs.length) bad.push(`${page.path || '(home)'} overflow=${over} ${errs.join(' | ')}`);
  await tab.close();
}
await browser.close();
console.log('pages:', PAGES.length, 'problems:', bad.length);
bad.forEach(b => console.log(b));
