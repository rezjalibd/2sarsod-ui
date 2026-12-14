// گرفتن عکس تمام‌صفحه از همه‌ی صفحه‌ها (دسکتاپ ۱۴۴۰ و موبایل ۳۹۰)
// اجرا: node tools/shots.mjs [all|buyer|account|content|states|seller|admin|app|system|مسیر]
import puppeteer from '/tmp/uitest/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PAGES } from './registry.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME_PATH ||
  '/tmp/browsers/chrome-headless-shell/linux-159.0.8154.59/chrome-headless-shell-linux64/chrome-headless-shell';
const FOLDERS = {
  buyer: 'خریدار', account: 'حساب کاربری', content: 'محتوایی', states: 'حالت‌ها و خطاها',
  seller: 'فروشنده', admin: 'مدیریت', app: 'اپ موبایل', system: 'سیستمی',
};
const filter = process.argv[2] || 'all';
const pages = PAGES.filter(p => filter === 'all' || p.group === filter || p.shot.startsWith(filter) || (filter.length > 2 && p.path.startsWith(filter)));

const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
let done = 0;
for (const page of pages) {
  const file = page.path === '' ? join(ROOT, 'index.html')
    : page.path === '404.html' ? join(ROOT, '404.html')
    : join(ROOT, page.path, 'index.html');
  const dir = join(ROOT, 'screenshots', FOLDERS[page.group]);
  mkdirSync(dir, { recursive: true });
  for (const [kind, width, dsf] of [['desktop', 1440, 1], ['mobile', 390, 2]]) {
    const tab = await browser.newPage();
    await tab.evaluateOnNewDocument(() => { try { sessionStorage.setItem('ds-cookie', '1'); } catch (e) {} });
    await tab.setViewport({ width, height: 900, deviceScaleFactor: dsf });
    await tab.goto(pathToFileURL(file).href, { waitUntil: 'networkidle0', timeout: 60000 });
    await tab.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 350));
    await tab.screenshot({ path: join(dir, `${page.shot}-${kind}.png`), fullPage: true });
    await tab.close();
  }
  done++;
  console.log(`${done}/${pages.length} ${page.shot}`);
}
await browser.close();
console.log('done:', done, 'pages,', done * 2, 'screenshots');
