// سازنده‌ی صفحه‌های UI: قالب‌های tools/pages/*.mjs را به HTML ثابت تبدیل می‌کند.
// خروجی نهایی HTML و CSS و JS خالص است و برای انتشار نیازی به بیلد ندارد.
import { mkdirSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from './registry.mjs';
import { setRoot } from './lib.mjs';
import * as data from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv[2]; // فیلتر اختیاری: پیشوند مسیر یا نام گروه

// data.js برای جست‌وجوی زنده و فیلترها
const { CATS, BRANDS, SELLERS, PRODUCTS, POSTS } = data;
writeFileSync(join(ROOT, 'assets/js/data.js'),
  'window.DATA = ' + JSON.stringify({ cats: CATS, brands: BRANDS, sellers: SELLERS, products: PRODUCTS, posts: POSTS }) + ';\n');

// جمع کردن قالب‌های صفحه‌ها
const renderers = {};
for (const f of readdirSync(join(ROOT, 'tools/pages')).filter(f => f.endsWith('.mjs'))) {
  const mod = await import('./pages/' + f);
  Object.assign(renderers, mod.default || {});
}

let built = 0; const missing = [];
for (const page of PAGES) {
  if (only && !(page.path.startsWith(only) || page.group === only)) continue;
  const fn = renderers[page.path];
  if (!fn) { missing.push(page.path || '(home)'); continue; }
  const depth = page.path === '' || page.path === '404.html' ? 0 : page.path.split('/').filter(Boolean).length;
  setRoot('../'.repeat(depth));
  const html = fn(page);
  const out = page.path === '' ? join(ROOT, 'index.html')
    : page.path === '404.html' ? join(ROOT, '404.html')
    : join(ROOT, page.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  built++;
}

// sitemap.xml و robots.txt
const base = 'https://2sarsod.com/';
writeFileSync(join(ROOT, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  PAGES.filter(p => !p.path.startsWith('admin/') && !p.path.startsWith('seller/') && p.path !== '404.html')
    .map(p => `  <url><loc>${base}${p.path}</loc></url>`).join('\n') + '\n</urlset>\n');
writeFileSync(join(ROOT, 'robots.txt'),
  'User-agent: *\nDisallow: /admin/\nDisallow: /seller/\nDisallow: /account/\nDisallow: /cart/\nDisallow: /checkout/\n\nSitemap: ' + base + 'sitemap.xml\n');

console.log(`built ${built} pages` + (missing.length ? `\nmissing templates (${missing.length}): ${missing.join(', ')}` : ''));
