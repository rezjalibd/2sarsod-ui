// بررسی لینک‌ها و دارایی‌های داخلی همه‌ی صفحه‌های ساخته‌شده
// اجرا: node tools/check-links.mjs
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['tools', 'screenshots', 'node_modules', '.git']);
const htmls = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) htmls.push(p);
  }
})(ROOT);

const broken = [];
let checked = 0;
for (const file of htmls) {
  const html = readFileSync(file, 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]);
  for (const ref of refs) {
    if (!ref || ref.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const clean = ref.split('#')[0].split('?')[0];
    if (!clean) continue;
    checked++;
    const target = resolve(dirname(file), decodeURIComponent(clean));
    const ok = existsSync(target) || existsSync(join(target, 'index.html'));
    if (!ok) broken.push(`${relative(ROOT, file)} -> ${ref}`);
  }
}
console.log(`pages: ${htmls.length}, internal refs checked: ${checked}, broken: ${broken.length}`);
for (const b of broken.slice(0, 60)) console.log('BROKEN', b);
process.exit(broken.length ? 1 : 0);
