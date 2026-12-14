// عکس بررسی: node shot.mjs <outdir> <desktop|mobile> <path1> [path2...]
// path نسبت به ریشه‌ی backup؛ برای خانه بنویس home
import puppeteer from '/tmp/uitest/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/tmp/browsers/chrome-headless-shell/linux-159.0.8154.59/chrome-headless-shell-linux64/chrome-headless-shell';
const [outdir, kind, ...paths] = process.argv.slice(2);
const vp = kind === 'desktop' ? { width: 1440, height: 900, deviceScaleFactor: 1 }
  : { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
mkdirSync(join(ROOT, outdir), { recursive: true });
const browser = await puppeteer.launch({ executablePath: CHROME, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'] });
for (const p of paths) {
  const file = p === 'home' ? join(ROOT, 'index.html') : join(ROOT, p, 'index.html');
  const tab = await browser.newPage();
  await tab.evaluateOnNewDocument(() => { try { sessionStorage.setItem('ds-cookie', '1'); } catch (e) {} });
  await tab.setViewport(vp);
  await tab.goto(pathToFileURL(file).href, { waitUntil: 'networkidle0', timeout: 60000 });
  await tab.evaluate(() => document.fonts.ready);
  // اسکرول تا انتها تا عکس‌های lazy زیر صفحه هم بارگذاری شوند، بعد برگشت به بالا
  await tab.evaluate(async () => {
    const step = Math.max(400, innerHeight - 100);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y); await new Promise(r => setTimeout(r, 90));
    }
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise(r => setTimeout(r, 250));
    scrollTo(0, 0);
  });
  // عکس‌های پنهان (نسخه‌ی دیگر صفحه) ممکن است هیچ‌وقت بارگذاری نشوند؛ سقف انتظار می‌گذاریم
  await tab.evaluate(() => Promise.race([
    Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))),
    new Promise(r => setTimeout(r, 2500)),
  ]));
  await new Promise(r => setTimeout(r, 400));
  const name = (p === 'home' ? 'home' : p.replaceAll('/', '-')) + '-' + kind + '.png';
  await tab.screenshot({ path: join(ROOT, outdir, name), fullPage: true });
  // سرریز افقی
  const over = await tab.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log(name, 'overflow:', over);
  await tab.close();
}
await browser.close();
