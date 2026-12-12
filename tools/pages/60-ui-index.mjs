// صفحه‌ی فهرست همه‌ی صفحه‌های طراحی‌شده (برای بررسی طراحی)
import { shell, crumbs, url, eyebrow } from '../lib.mjs';
import { fa } from '../data.mjs';
import { PAGES, GROUPS } from '../registry.mjs';

function uiIndex() {
  const order = ['buyer', 'account', 'content', 'states', 'seller', 'admin', 'app', 'system'];
  const cards = order.map(g => {
    const pages = PAGES.filter(p => p.group === g);
    return `<section class="card">
      <h2>${GROUPS[g]}</h2>
      <p class="count">${fa(pages.length)} صفحه</p>
      <ul>${pages.map(p => `<li><a href="${url(p.path || './')}">
        <span class="n">${fa(p.shot.split('-')[0])}</span>${p.title}
        <span class="path">${p.path || '/'}</span></a></li>`).join('')}
      </ul>
    </section>`;
  }).join('');
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه', ''], ['فهرست همه‌ی صفحه‌ها']])}
    <div class="page__head">
      ${eyebrow('بررسی طراحی')}
      <h1>فهرست همه‌ی صفحه‌ها</h1>
      <p class="page__sub">همه‌ی ${fa(PAGES.length)} صفحه‌ی طراحی‌شده‌ی دوسر سود این‌جا گروه‌بندی شده‌اند. روی نام هر صفحه بزنید تا همان صفحه را ببینید.</p>
    </div>
    <div class="ui-index">${cards}</div>
  </div></section>`;
  return shell({ title: 'فهرست همه‌ی صفحه‌ها', body });
}

export default { 'ui-index/': uiIndex };
