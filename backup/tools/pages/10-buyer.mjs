// صفحه‌های خریدار دوسر سود: آرشیوها، آریس، جهیزیه، سبد و تسویه، ورود، مجله و لندینگ‌ها
import { shell, url, img, icon, eyebrow, crumbs, productCard, productGrid,
  shopCard, brandCard, postCard, recGrid, pager, filters, sortBar, emptyState, statCard, badge, stars, sheet } from '../lib.mjs';
import { CATS, BRANDS, SELLERS, PRODUCTS, POSTS, ORDERS, fa, toman, sellerById, productById, catBySlug } from '../data.mjs';
/* خانه، دسته‌بندی و کالا در 00-reference.mjs هستند و آن فایل مال این گروه نیست؛
   نسخه‌ی موبایل آن سه صفحه پایین همین فایل، روی خروجی همان قالب‌ها سوار می‌شود
   (نشانه‌گذاری فقط‌موبایل با کلاس b-m که در دسکتاپ پنهان است). */
import refPages from './00-reference.mjs';

const STYLE = `<style>
.arch-grid{grid-template-columns:repeat(3,1fr)}
p svg,.small svg{width:18px;height:18px;vertical-align:-4px;flex:none}
.field label.check{display:flex}
.stepper .dot-n svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.b-hero{background:var(--navy);color:#fff;border-radius:var(--r-l);padding:40px 44px;position:relative;overflow:hidden;margin-bottom:32px}
.b-hero::after{content:"";position:absolute;left:-56px;top:-56px;width:200px;height:200px;border:24px solid var(--orange);border-radius:50%}
.b-hero h1{color:#fff;font-size:36px;position:relative;z-index:1}
.b-hero p{color:#C9D6E8;margin-top:12px;max-width:38em;position:relative;z-index:1}
.b-hero .countdown .cd{background:#fff;color:var(--navy)}
.b-hero .countdown .cd span{color:var(--muted)}
.b-split{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:center}
.b-img{border-radius:var(--r-l);overflow:hidden;position:relative}
.b-img img{width:100%;height:100%;object-fit:cover;aspect-ratio:1.35/1}
.b-sticky{position:sticky;top:150px}
.b-trust{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:36px}
.b-trust li{background:#fff;border:1px solid var(--line);border-radius:var(--r-m);padding:20px}
.b-trust svg{width:28px;height:28px;fill:none;stroke:var(--navy);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-bottom:8px}
.b-trust strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block;font-size:15.5px}
.b-trust span{font-size:13px;color:var(--muted);line-height:1.85}
.b-mini{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.b-mini:last-child{border-bottom:0}
.b-mini img{width:56px;height:50px;border-radius:9px;object-fit:cover;background:var(--canvas);flex:none}
.b-room{margin-bottom:22px}
.b-room__item{border-top:1px solid var(--line);padding:12px 0}
.b-room__item:first-of-type{border-top:0}
.b-suggest{display:flex;gap:14px;align-items:center;margin:4px 34px 6px;background:var(--canvas);border-radius:12px;padding:10px 14px}
.b-suggest img{width:64px;height:56px;border-radius:9px;object-fit:cover;flex:none}
.b-swatches{display:flex;gap:10px}
.b-swatches button{width:48px;height:48px;border-radius:11px;border:2px solid transparent;cursor:pointer;padding:0}
.b-swatches button.on{border-color:var(--navy);box-shadow:0 0 0 2px #fff inset}
.b-auth{display:grid;grid-template-columns:.92fr 1.08fr;gap:0;background:#fff;border:1px solid var(--line);border-radius:var(--r-l);overflow:hidden;max-width:980px;margin:0 auto}
.b-auth__side{background:var(--navy);color:#fff;padding:44px 40px;position:relative;overflow:hidden}
.b-auth__side::after{content:"";position:absolute;left:-70px;bottom:-70px;width:210px;height:210px;border:24px solid var(--orange);border-radius:50%}
.b-auth__side h2{color:#fff;font-size:27px;line-height:1.5;position:relative;z-index:1}
.b-auth__side ul{margin-top:26px;display:grid;gap:14px;color:#DCE4EF;font-size:14.5px;position:relative;z-index:1}
.b-auth__form{padding:40px}
.b-result{max-width:760px;margin:0 auto;text-align:center}
.b-result__icon{width:92px;height:92px;border-radius:50%;display:grid;place-items:center;margin:0 auto 22px}
.b-result__icon svg{width:44px;height:44px;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.b-gift{border-radius:var(--r-l);padding:34px;color:#fff;background:linear-gradient(135deg,var(--navy),var(--steel));position:relative;overflow:hidden;min-height:250px;display:flex;flex-direction:column}
.b-gift::after{content:"";position:absolute;left:-50px;top:-50px;width:180px;height:180px;border:20px solid var(--orange);border-radius:50%}
.b-gift strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:34px;position:relative;z-index:1}
.b-plan{position:relative;display:flex;flex-direction:column;gap:10px}
.b-plan .price{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;font-size:30px;color:var(--navy)}
.b-plan ul{display:grid;gap:8px;color:var(--muted);font-size:14px;margin:6px 0 14px}
.b-plan--hot{border:2px solid var(--navy);box-shadow:var(--shadow-m)}
.b-land{padding:64px 0 72px;overflow:hidden}
.b-land h1{font-size:48px;line-height:1.35}
.b-faq{max-width:820px;margin:0 auto}
.b-tagcloud{display:flex;gap:8px;flex-wrap:wrap}
@media (max-width:760px){
  .arch-grid{grid-template-columns:1fr 1fr}
  .b-hero{padding:28px 22px}.b-hero h1{font-size:27px}
  .b-split{grid-template-columns:1fr;gap:24px}
  .b-sticky{position:static}
  .b-trust{grid-template-columns:1fr 1fr;gap:10px}
  .b-auth{grid-template-columns:1fr}
  .b-auth__side{padding:26px 24px}.b-auth__side ul{display:none}.b-auth__side h2{font-size:22px}.b-auth__form{padding:28px 22px}
  .b-suggest{margin-right:6px;flex-wrap:wrap}
  .b-land{padding:36px 0 48px}.b-land h1{font-size:32px}
  .b-gift{padding:26px 22px;min-height:210px}.b-gift strong{font-size:27px}
}
</style>`;

const discounted = PRODUCTS.filter(p => p.off);
const byReviews = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews);
const fresh = [...PRODUCTS].reverse();

/* ---------- ابزارهای موبایل فهرست کالا (فقط موبایل، کلاس b-m) ---------- */
const SORTS = [['pop', 'پربازدیدترین'], ['cheap', 'ارزان‌ترین'], ['exp', 'گران‌ترین'], ['rate', 'بیشترین امتیاز']];
const sortSheet = sheet({
  id: 'b-sort-sheet', title: 'مرتب‌سازی',
  body: `<div class="b-sort-opts">${SORTS.map(([k, t], i) =>
    `<button type="button" class="b-sort-opt${i === 0 ? ' on' : ''}" data-sort="${k}" data-close-sheet><span>${t}</span>${icon('check')}</button>`).join('')}</div>`,
});
/* فیلتر سریع برای فهرست‌هایی که سایدبار فیلتر ندارند (فروشگاه، پیشنهادها، کمپین) */
const quickFilterSheet = sheet({
  id: 'b-filter-sheet', title: 'فیلترها',
  body: `<div class="b-qfilter">
    ${[['discount', 'فقط کالاهای تخفیف‌دار'], ['instalment', 'قابل خرید اقساطی'], ['aris', 'قابل دیدن با آریس']]
      .map(([k, t]) => `<label class="check"><input type="checkbox" data-qfilter="${k}"><span class="box"></span>${t}</label>`).join('')}
  </div>`,
  foot: `<div class="b-filter-foot"><button type="button" class="btn btn--line" data-clear-filters>حذف همه</button>
    <button type="button" class="btn btn--primary" data-close-sheet data-filter-apply>مشاهده‌ی کالاها</button></div>`,
});
/* نوار چسبان فیلتر و مرتب‌سازی زیر هدر فشرده؛ filterMode: aside یعنی سایدبار فیلتر، sheet یعنی فیلتر سریع */
const listBar = (count, filterMode = 'aside') => `<div class="b-m b-listbar">
  <button type="button" class="b-listbar__btn" ${filterMode === 'aside' ? 'data-open-filters' : 'data-open-sheet="b-filter-sheet"'}>${icon('filter')} فیلتر</button>
  <span class="b-listbar__sep" aria-hidden="true"></span>
  <button type="button" class="b-listbar__btn" data-open-sheet="b-sort-sheet">${icon('layers')} مرتب‌سازی: <strong data-sort-label>پربازدیدترین</strong></button>
  <span class="b-listbar__count" data-list-count>${fa(count)} کالا</span>
</div>`;
const loadMore = `<div class="b-m b-loadmore"><button type="button" class="btn btn--line btn--block" data-load-more>بارگذاری کالاهای بیشتر</button></div>`;
/* دکمه‌های ثابت پایین باتم‌شیت فیلتر سایدباری */
const filterFoot = n => `<div class="b-m b-filter-foot">
  <button type="button" class="btn btn--line" data-clear-filters>حذف همه</button>
  <button type="button" class="btn btn--primary" data-filter-apply>مشاهده‌ی ${fa(n)} کالا</button>
</div>`;
const filtersWithFoot = (activeCat, n) => filters(activeCat).replace('</aside>', filterFoot(n) + '</aside>');

/* رفتار مشترک فهرست‌ها: شمارنده‌ی فیلتر، حذف همه، فیلتر سریع، برچسب مرتب‌سازی، بارگذاری بیشتر */
const ARCHIVE_JS = `<script>
(function () {
  var grid = document.querySelector('[data-archive-grid]');
  if (!grid) return;
  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
  function shown() { return [...grid.querySelectorAll('.pc')].filter(function (c) { return !c.hidden; }).length; }
  function upd() {
    document.querySelectorAll('[data-filter-apply]').forEach(function (b) {
      b.textContent = 'مشاهده‌ی ' + fa(shown()) + ' کالا';
    });
    var lc = document.querySelector('[data-list-count]');
    if (lc) lc.textContent = fa(shown()) + ' کالا';
  }
  function revealAll() {
    grid.classList.add('b-show-all');
    var lm = document.querySelector('[data-load-more]');
    if (lm) lm.closest('.b-loadmore').hidden = true;
  }
  /* فیلتر سریع (صفحه‌های بدون سایدبار) */
  function applyQuick() {
    var flags = [...document.querySelectorAll('[data-qfilter]:checked')].map(function (i) { return i.dataset.qfilter; });
    grid.querySelectorAll('.pc').forEach(function (c) {
      var p = (window.DATA && window.DATA.products.find(function (x) { return x.name === c.dataset.name; })) || {};
      var ok = true;
      if (flags.includes('instalment') && p.tag !== 'خرید اقساطی') ok = false;
      if (flags.includes('discount') && !p.off) ok = false;
      if (flags.includes('aris') && p.tag !== 'آریس') ok = false;
      c.hidden = !ok;
    });
    var empty = document.querySelector('[data-archive-empty]');
    if (empty) empty.hidden = shown() > 0;
  }
  document.querySelectorAll('[data-qfilter]').forEach(function (i) {
    i.addEventListener('change', function () { applyQuick(); revealAll(); upd(); });
  });
  document.querySelectorAll('[data-filter-cat],[data-filter-flag],input[name=fr]').forEach(function (i) {
    i.addEventListener('change', function () { setTimeout(function () { revealAll(); upd(); }, 0); });
  });
  var priceBtn = document.querySelector('[data-apply-price]');
  if (priceBtn) priceBtn.addEventListener('click', function () { setTimeout(function () { revealAll(); upd(); }, 0); });
  document.querySelectorAll('[data-clear-filters]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-filter-cat],[data-filter-flag],[data-qfilter]').forEach(function (i) { i.checked = false; });
      document.querySelectorAll('[data-price-min],[data-price-max]').forEach(function (i) { i.value = ''; });
      var all = document.querySelector('input[name=fr][value="0"]');
      if (all) all.checked = true;
      var any = document.querySelector('[data-filter-cat]');
      if (any) any.dispatchEvent(new Event('change'));
      applyQuick(); revealAll(); upd();
      if (window.toast) toast('همه‌ی فیلترها برداشته شد.', 'ok');
    });
  });
  document.querySelectorAll('[data-filter-apply]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.getElementById('filters');
      if (f) f.classList.remove('on');
      if (window.closeSheet) window.closeSheet();
    });
  });
  var SORT_LABELS = { pop: 'پربازدیدترین', cheap: 'ارزان‌ترین', exp: 'گران‌ترین', rate: 'بیشترین امتیاز' };
  document.querySelectorAll('[data-sort]').forEach(function (a) {
    a.addEventListener('click', function () {
      var lbl = document.querySelector('[data-sort-label]');
      if (lbl && SORT_LABELS[a.dataset.sort]) lbl.textContent = SORT_LABELS[a.dataset.sort];
    });
  });
  var lm = document.querySelector('[data-load-more]');
  if (lm) lm.addEventListener('click', function () {
    revealAll();
    if (window.toast) toast('کالاهای بیشتری بارگذاری شد.', 'ok');
  });
  upd();
})();
</script>`;

const trustRow = `<ul class="b-trust">
  <li>${icon('refresh')}<strong>۷ روز مهلت بازگشت</strong><span>تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید.</span></li>
  <li>${icon('truck')}<strong>ارسال بالای ۵ میلیون رایگان</strong><span>زیر این مبلغ، هزینه‌ی ارسال پس‌کرایه است.</span></li>
  <li>${icon('card')}<strong>خرید اقساطی</strong><span>با بانک تجارت، بانک مهر، دیجی‌پی و تارا.</span></li>
  <li>${icon('phone')}<strong>پشتیبانی ۲۴ ساعته</strong><span>تلفن ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴، هر روز هفته.</span></li>
</ul>`;

const acc = (items, openFirst = true) => `<div class="acc">${items.map(([q, a], i) => `
  <div class="acc__item${openFirst && i === 0 ? ' open' : ''}">
    <button class="acc__btn" type="button" aria-expanded="${openFirst && i === 0}">${q}${icon('chev', 'chev')}</button>
    <div class="acc__body">${a}</div>
  </div>`).join('')}</div>`;

const chips = (list, href) => `<div class="row mb b-chips" style="gap:8px">${list.map((t, i) =>
  `<a class="chip${i === 0 ? ' on' : ''}" href="${url(href)}">${t}</a>`).join('')}</div>`;

function archive({ title, crumbTrail, head, list, count, chipList, chipHref, note, activeCat = '', pageClass = 'b-archive', extraScripts = '' }) {
  const body = `${STYLE}<section class="page b-page ${pageClass}"><div class="wrap">
    ${crumbs(crumbTrail)}
    ${head}
    ${chipList ? chips(chipList, chipHref) : ''}
    ${listBar(count)}
    <div class="archive">
      ${filtersWithFoot(activeCat, list.length)}
      <div>
        ${sortBar(count)}
        <div class="products arch-grid b-grid" data-archive-grid>${list.map(productCard).join('')}</div>
        <div data-archive-empty hidden class="mt">${emptyState('با این فیلترها کالایی پیدا نشد', 'یک یا دو فیلتر را بردارید تا کالاهای بیشتری ببینید.', 'دیدن همه‌ی کالاها', 'category/')}</div>
        ${pager(1, 6)}
        ${loadMore}
        ${note ? `<div class="alert alert--info mt"><span>${note}</span></div>` : ''}
      </div>
    </div>
    ${trustRow}
  </div>${sortSheet}</section>`;
  return shell({ title, body, extraScripts: ARCHIVE_JS + extraScripts });
}

const pageHead = (h1, sub) => `<div class="page__head"><h1>${h1}</h1><p class="page__sub">${sub}</p></div>`;

/* ---------- برند و فروشگاه ---------- */
function brand() {
  const list = PRODUCTS.filter(p => p.brand === 'چوبینه');
  const head = `<div class="card mb b-brand-head" style="padding:0;overflow:hidden"><div class="b-split" style="gap:0">
    <div class="b-brand-head__tx" style="padding:36px 40px">
      ${eyebrow('برند مبلمان و کالای خواب')}
      <h1 style="font-size:36px">چوبینه</h1>
      <p class="muted mt-s" style="line-height:1.95">مبل، میز ناهارخوری، تخت و کمد چوبینه با کلاف چوب راش و ضمانت ساخت. هر کالا را از فروشنده‌های مختلف ببینید و قیمت و زمان تحویلشان را کنار هم مقایسه کنید.</p>
      <div class="row mt" style="gap:10px">${badge('ضمانت ساخت تا ۳۶ ماه', 'ok')}${badge('قابل خرید اقساطی')}${badge('مونتاژ در محل')}</div>
      <p class="small muted mt">${fa(list.length)} کالا از این برند در این فهرست می‌بینید.</p>
    </div>
    <div class="b-img" style="border-radius:0;height:100%"><img src="${img('sofa.webp')}" alt="مبل راحتی چوبینه در یک پذیرایی روشن" style="aspect-ratio:auto;height:100%;min-height:300px;max-height:420px"></div>
  </div></div>`;
  return archive({
    title: 'کالاهای چوبینه', crumbTrail: [['خانه', ''], ['برندها', 'brands/'], ['چوبینه']],
    head, list: list.concat(PRODUCTS.filter(p => p.cat === 'furniture' && p.brand !== 'چوبینه')),
    count: 84, chipList: ['همه‌ی کالاهای چوبینه', 'مبل راحتی', 'میز ناهارخوری', 'تخت و سرویس خواب', 'کمد و دراور'],
    chipHref: 'brand/',
    note: 'کالاهای چوبینه را می‌توانید قسطی هم بخرید. شرایط هر تأمین‌کننده پیش از پرداخت و در صفحه‌ی تسویه روشن نشان داده می‌شود. <a class="link" href="' + url('landing-instalments/') + '">خرید اقساطی چطور است؟</a>',
  });
}

function brands() {
  const cats = ['همه‌ی برندها', ...new Set(BRANDS.map(b => b.cat))];
  const body = `${STYLE}<section class="page b-page b-brands"><div class="wrap">
    ${crumbs([['خانه', ''], ['برندها']])}
    ${pageHead('همه‌ی برندها', 'برند موردنظرتان را پیدا کنید و کالاهایش را از چند فروشنده کنار هم ببینید. قیمت، گارانتی و زمان تحویل هر فروشنده شفاف نوشته شده است.')}
    <div class="card mb">
      <form class="row" style="flex-wrap:nowrap" data-demo-form data-toast="جست‌وجوی برند در نسخه‌ی بررسی طراحی نمونه است.">
        <div class="input-wrap" style="flex:1">${icon('search')}<input class="input" type="search" placeholder="نام برند را بنویسید، مثلاً اسنوا یا چوبینه" aria-label="جست‌وجوی برند" style="padding-right:44px"></div>
        <button class="btn btn--navy" type="submit">جست‌وجو</button>
      </form>
      <div class="b-tagcloud mt">${cats.map((c, i) => `<a class="chip${i === 0 ? ' on' : ''}" href="${url('brands/')}">${c}</a>`).join('')}</div>
    </div>
    <div class="grid grid--4 b-brand-grid">${BRANDS.map(brandCard).join('')}</div>
    <section class="sec b-rail-sec" style="padding-bottom:0">
      <div class="sec__head"><div><h2 style="font-size:26px">از برندهای پرطرفدار</h2>
      <p class="sec__note">چند کالا که این روزها بیشتر دیده می‌شوند.</p></div>
      <a class="link" href="${url('bestsellers/')}">پرفروش‌ها</a></div>
      ${productGrid([PRODUCTS[0], PRODUCTS[3], PRODUCTS[8], PRODUCTS[12]])}
    </section>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'همه‌ی برندها', body });
}

function shops() {
  const body = `${STYLE}<section class="page b-page b-shops"><div class="wrap">
    ${crumbs([['خانه', ''], ['فروشگاه‌ها']])}
    ${pageHead('همه‌ی فروشگاه‌ها', 'فروشنده‌های دوسر سود در تهران و اصفهان هستند. امتیاز هر فروشگاه از نظر خریداران خودش می‌آید و پیش از خرید، شرایط ارسال و گارانتی هر پیشنهاد را می‌بینید.')}
    ${chips(['همه‌ی شهرها', 'تهران', 'اصفهان'], 'shops/')}
    <div class="grid grid--3 b-shop-grid">${SELLERS.map(shopCard).join('')}</div>
    <div class="card mt"><div class="b-split">
      <div>
        <h2 style="font-size:24px">فروشنده‌ی کالای خانه هستید؟</h2>
        <p class="muted mt-s" style="line-height:1.95">کالایتان را در دوسر سود ثبت کنید و به خانواده‌های تهران و اصفهان بفروشید. مدارک فروشگاه پیش از فعال شدن بررسی می‌شود تا خریدار با خیال راحت بخرد.</p>
        <div class="row mt"><a class="btn btn--navy" href="${url('sell/')}">فروشنده شوید</a>
        <a class="link" href="${url('terms-seller/')}">قوانین فروشندگان</a></div>
      </div>
      <div class="b-img"><img src="${img('shop.webp')}" alt="نمای یک فروشگاه کالای خانه" loading="lazy"></div>
    </div></div>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'همه‌ی فروشگاه‌ها', body });
}

function shop() {
  const s = sellerById('s1');
  const list = PRODUCTS.filter(p => p.offers.some(o => o.seller === 's1')).slice(0, 8);
  const body = `${STYLE}<section class="page b-page b-shop"><div class="wrap">
    ${crumbs([['خانه', ''], ['فروشگاه‌ها', 'shops/'], [s.name]])}
    <div class="card mb b-shop-head" style="padding:0;overflow:hidden">
      <div class="b-img b-shop-cover" style="border-radius:0"><img src="${img('shop.webp')}" alt="فروشگاه خانه‌ی سبز" style="aspect-ratio:4.4/1;min-height:170px"></div>
      <div class="b-shop-head__tx" style="padding:28px 36px">
        <div class="row row--between" style="align-items:flex-start">
          <div class="row" style="align-items:flex-start">
            <span class="avatar" style="width:64px;height:64px;font-size:26px">${s.initial}</span>
            <div>
              <h1 style="font-size:28px">${s.name}</h1>
              <p class="pc__rate" style="margin:4px 0 0">${stars(s.rating)}<span>${fa(s.rating)} از ${fa(s.reviews)} نظر خریداران · ${s.city} · از سال ${s.since}</span></p>
              <div class="row mt-s" style="gap:8px">${badge('فروشنده‌ی تأییدشده', 'ok')}${badge(s.ship)}${badge('پاسخ‌گویی سریع')}</div>
            </div>
          </div>
          <button class="btn btn--line b-shop-msg" type="button" data-demo-toast="پیام شما برای فروشگاه ثبت شد. پاسخش برایتان پیامک می‌شود.">${icon('msg')} پیام به فروشگاه</button>
        </div>
        <div class="grid grid--4 mt b-shop-stats">
          ${statCard('امتیاز خریداران', fa(s.rating) + ' از ۵', fa(s.reviews) + ' نظر ثبت‌شده')}
          ${statCard('شهر فروشگاه', s.city, s.ship)}
          ${statCard('زمان آماده‌سازی', '۱ تا ۳ روز کاری', 'برای بیشتر کالاها')}
          ${statCard('مرجوعی', '۷ روز', 'بعد از تحویل کالا')}
        </div>
      </div>
    </div>
    <div class="tabs" role="tablist" aria-label="بخش‌های فروشگاه">
      <button type="button" role="tab" class="tab on" data-panel="shop-products">کالاها</button>
      <button type="button" role="tab" class="tab" data-panel="shop-about">درباره‌ی فروشگاه</button>
      <button type="button" role="tab" class="tab" data-panel="shop-reviews">نظر خریداران (${fa(s.reviews)})</button>
    </div>
    <div data-tab-panel="shop-products" class="mt">
      ${listBar(list.length, 'sheet')}
      ${sortBar(list.length)}
      <div class="products b-grid" data-archive-grid>${list.map(productCard).join('')}</div>
      <div data-archive-empty hidden class="mt">${emptyState('با این فیلترها کالایی پیدا نشد', 'یک یا دو فیلتر را بردارید تا کالاهای بیشتری ببینید.', 'دیدن همه‌ی کالاها', 'category/')}</div>
      ${pager(1, 4)}
      ${loadMore}
    </div>
    <div data-tab-panel="shop-about" class="card mt" hidden>
      <h2 style="font-size:21px;margin-bottom:12px">درباره‌ی خانه‌ی سبز</h2>
      <p class="muted" style="line-height:2">خانه‌ی سبز از سال ${s.since} در تهران کالای خانه و جهیزیه می‌فروشد؛ از لوازم خانگی بزرگ تا سرویس غذاخوری و کالای خواب. کالاها پیش از ارسال بررسی و با بسته‌بندی مطمئن فرستاده می‌شوند.</p>
      <div class="grid grid--3 mt">
        <div class="alert alert--info"><span><strong>ارسال:</strong> خرید بالای ۵ میلیون تومان رایگان و زیر آن پس‌کرایه است.</span></div>
        <div class="alert alert--info"><span><strong>مرجوعی:</strong> تا ۷ روز بعد از تحویل، فروشنده تا ۴۸ ساعت پاسخ می‌دهد.</span></div>
        <div class="alert alert--info"><span><strong>گارانتی:</strong> گارانتی هر کالا روی همان پیشنهاد نوشته شده است.</span></div>
      </div>
      <p class="small muted mt">برای پرسش درباره‌ی یک کالا، از صفحه‌ی همان کالا به فروشگاه پیام بدهید تا پاسخ دقیق‌تری بگیرید.</p>
    </div>
    <div data-tab-panel="shop-reviews" class="card mt" hidden>
      ${[['مریم از تهران', 5, 'سرویس غذاخوری را سالم و زود تحویل دادند. بسته‌بندی‌اش خیلی خوب بود.', '۲ هفته پیش'],
         ['رضا از تهران', 5, 'برای جهیزیه چند قلم از این فروشگاه گرفتیم. قیمت‌ها روشن بود و پشتیبانی سریع جواب داد.', '۱ ماه پیش'],
         ['زهرا از اصفهان', 4, 'کالا دقیقاً همان چیزی بود که در عکس دیدم. ارسال چهار روز طول کشید.', '۱ ماه پیش']]
        .map(([n, r, t, d]) => `<div class="review">
          <div class="review__head"><span class="avatar" style="width:42px;height:42px;font-size:16px">${n[0]}</span>
            <div><strong style="color:var(--navy)">${n}</strong><div class="small muted">${d} · خرید تأییدشده</div></div>
            <span style="margin-right:auto">${stars(r)}</span></div>
          <p class="muted" style="line-height:1.95">${t}</p></div>`).join('')}
    </div>
    ${trustRow}
  </div>${sortSheet}${quickFilterSheet}</section>`;
  return shell({ title: s.name, body, extraScripts: ARCHIVE_JS });
}

/* ---------- جست‌وجو و آرشیوهای ویژه ---------- */
/* صفحه‌ی نتایج، واژه‌ی جست‌وجو را از پارامتر q نشانی می‌خواند و نشان می‌دهد؛
   اگر کالایی با آن واژه در داده‌ی نمونه باشد، همان‌ها در فهرست می‌نشینند. */
const SEARCH_JS = `<script>
(function () {
  var q = (new URLSearchParams(location.search).get('q') || '').trim();
  if (!q) return;
  var h1 = document.querySelector('.b-search .page__head h1');
  if (h1) h1.textContent = 'نتایج جست‌وجو برای «' + q + '»';
  document.title = 'نتایج جست‌وجوی ' + q + ' | دوسر سود';
  var grid = document.querySelector('[data-archive-grid]');
  if (!grid || !window.DATA) return;
  var norm = function (s) { return String(s).replace(/ي/g, 'ی').replace(/ك/g, 'ک').toLowerCase(); };
  var hits = window.DATA.products.filter(function (p) {
    return norm(p.name + ' ' + p.brand).includes(norm(q));
  });
  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
  if (!hits.length) {
    grid.innerHTML = '';
    var empty = document.querySelector('[data-archive-empty]');
    if (empty) {
      empty.hidden = false;
      var h = empty.querySelector('h3'); if (h) h.textContent = 'برای «' + q + '» کالایی پیدا نشد';
      var t = empty.querySelector('p'); if (t) t.textContent = 'واژه‌ی دیگری را امتحان کنید یا از دسته‌بندی‌ها کالای موردنظرتان را پیدا کنید.';
    }
  } else {
    grid.innerHTML = hits.map(function (p) {
      var n = p.offers.length;
      return '<article class="pc" data-cat="' + p.cat + '" data-price="' + p.price + '" data-rating="' + p.rating + '" data-name="' + p.name + '">'
        + '<div class="pc__img"><a href="../product/" aria-label="' + p.name + '"><img src=../assets/img/' + p.img + ' alt="" loading="lazy"></a>'
        + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '')
        + (p.off ? '<span class="pc__off">٪' + fa(p.off) + ' تخفیف</span>' : '')
        + '<button class="pc__fav" type="button" data-fav aria-label="افزودن به علاقه‌مندی‌ها"></button></div>'
        + '<h3><a href="../product/">' + p.name + '</a></h3>'
        + '<p class="pc__rate"><span class="stars" aria-hidden="true">★★★★★</span><span>' + fa(p.rating) + ' (' + fa(p.reviews) + ' نظر)</span></p>'
        + '<p class="pc__sellers">' + fa(n) + ' فروشنده این کالا را ' + (n === 1 ? 'دارد' : 'دارند') + '</p>'
        + (p.old ? '<p class="pc__old">' + fa(p.old) + '</p>' : '')
        + '<p class="pc__price"><small>' + (n > 1 ? 'از ' : '') + '</small>' + fa(p.price) + ' <small>تومان</small></p>'
        + '<a class="pc__btn" href="../product/">' + (n > 1 ? 'مقایسه‌ی فروشنده‌ها' : 'دیدن کالا') + '</a></article>';
    }).join('');
    grid.classList.add('b-show-all');
    var lm = document.querySelector('[data-load-more]');
    if (lm) lm.closest('.b-loadmore').hidden = true;
  }
  var lc = document.querySelector('[data-list-count]');
  if (lc) lc.textContent = fa(hits.length) + ' کالا';
  var bar = document.querySelector('.archive__bar .muted');
  if (bar) bar.textContent = fa(hits.length) + ' کالا';
  /* مرتب‌سازی و فیلتر روی کارت‌های تازه‌ی نتیجه‌ها هم کار کند */
  var origOrder = [...grid.querySelectorAll('.pc')];
  document.querySelectorAll('[data-sort]').forEach(function (a) {
    a.addEventListener('click', function () {
      var key = a.dataset.sort;
      [...origOrder].sort(function (x, y) {
        return key === 'cheap' ? x.dataset.price - y.dataset.price
          : key === 'exp' ? y.dataset.price - x.dataset.price
          : key === 'rate' ? y.dataset.rating - x.dataset.rating : 0;
      }).forEach(function (c) { grid.appendChild(c); });
    });
  });
  function applyFilters() {
    var cats = [...document.querySelectorAll('[data-filter-cat]:checked')].map(function (i) { return i.dataset.filterCat; });
    var flags = [...document.querySelectorAll('[data-filter-flag]:checked')].map(function (i) { return i.dataset.filterFlag; });
    var min = Number((document.querySelector('[data-price-min]') || {}).value?.replace(/[^0-9]/g, '')) || 0;
    var max = Number((document.querySelector('[data-price-max]') || {}).value?.replace(/[^0-9]/g, '')) || Infinity;
    var rate = Number((document.querySelector('input[name=fr]:checked') || {}).value) || 0;
    var shown = 0;
    grid.querySelectorAll('.pc').forEach(function (c) {
      var p = window.DATA.products.find(function (x) { return x.name === c.dataset.name; }) || {};
      var ok = true;
      if (cats.length && !cats.includes(c.dataset.cat)) ok = false;
      if (Number(c.dataset.price) < min || Number(c.dataset.price) > max) ok = false;
      if (Number(c.dataset.rating) < rate) ok = false;
      if (flags.includes('instalment') && p.tag !== 'خرید اقساطی') ok = false;
      if (flags.includes('discount') && !p.off) ok = false;
      if (flags.includes('aris') && p.tag !== 'آریس') ok = false;
      c.hidden = !ok; if (ok) shown++;
    });
    var empty = document.querySelector('[data-archive-empty]');
    if (empty && hits.length) empty.hidden = shown > 0;
    if (lc) lc.textContent = fa(shown) + ' کالا';
    document.querySelectorAll('[data-filter-apply]').forEach(function (b) {
      b.textContent = 'مشاهده‌ی ' + fa(shown) + ' کالا';
    });
  }
  document.querySelectorAll('[data-filter-cat],[data-filter-flag],input[name=fr]').forEach(function (i) {
    i.addEventListener('change', applyFilters);
  });
  var pb = document.querySelector('[data-apply-price]');
  if (pb) pb.addEventListener('click', applyFilters);
})();
</script>`;

function search() {
  const list = [PRODUCTS[0], PRODUCTS[18], PRODUCTS[1], PRODUCTS[14], PRODUCTS[2], PRODUCTS[12]];
  return archive({
    title: 'نتایج جست‌وجوی یخچال',
    crumbTrail: [['خانه', ''], ['جست‌وجو']],
    head: `${pageHead('نتایج جست‌وجو برای «یخچال»', 'یخچال و فریزرهای چند فروشنده را کنار هم ببینید. اگر دنبال مدل یا برند خاصی هستید، از فیلترها کمک بگیرید.')}
      <div class="row mb b-chips" style="gap:8px"><span class="small muted b-chips__lbl">جست‌وجوهای مرتبط:</span>
      ${['یخچال دوقلو', 'یخچال اسنوا', 'فریزر', 'یخچال ساید بای ساید'].map(t =>
        `<a class="chip" href="${url('search/')}?q=${encodeURIComponent(t)}">${t}</a>`).join('')}</div>`,
    list, count: 46, pageClass: 'b-archive b-search', extraScripts: SEARCH_JS,
    note: 'کالای موردنظرتان را پیدا نکردید؟ با پشتیبانی ۲۴ ساعته در میان بگذارید تا راهنمایی‌تان کنیم: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴.',
  });
}

function offers() {
  const body = `${STYLE}<section class="page b-page b-offers"><div class="wrap">
    ${crumbs([['خانه', ''], ['پیشنهادهای شگفت‌انگیز']])}
    <div class="b-hero">
      ${eyebrow('تخفیف‌های زمان‌دار', true)}
      <h1>پیشنهادهای شگفت‌انگیز امروز</h1>
      <p>این تخفیف‌ها تا پایان شمارش معکوس برقرارند. قیمت قبلی و درصد تخفیف روی هر کالا نوشته شده تا با خیال راحت انتخاب کنید.</p>
      <div class="row mt" style="position:relative;z-index:1">
        <div class="countdown" data-countdown="14" aria-label="زمان باقی‌مانده‌ی پیشنهادها"></div>
        <span class="small" style="color:#C9D6E8">تا پایان پیشنهادهای امروز</span>
      </div>
    </div>
    ${chips(['همه‌ی پیشنهادها', 'لوازم خانگی بزرگ', 'مبلمان', 'فرش', 'آشپزخانه', 'کالای خواب'], 'offers/')}
    ${listBar(discounted.length, 'sheet')}
    ${sortBar(discounted.length)}
    <div class="products b-grid" data-archive-grid>${discounted.slice(0, 8).map(productCard).join('')}</div>
    <div data-archive-empty hidden class="mt">${emptyState('با این فیلترها کالایی پیدا نشد', 'یک یا دو فیلتر را بردارید تا کالاهای بیشتری ببینید.', 'دیدن همه‌ی کالاها', 'category/')}</div>
    ${pager(1, 3)}
    ${loadMore}
    <div class="alert alert--info mt"><span>تخفیف هر کالا از قیمت همان فروشنده کم شده است. خرید قسطی و ارسال رایگان بالای ۵ میلیون تومان برای این کالاها هم برقرار است.</span></div>
    ${trustRow}
  </div>${sortSheet}${quickFilterSheet}</section>`;
  return shell({ title: 'پیشنهادهای شگفت‌انگیز', body, extraScripts: ARCHIVE_JS });
}

const discounts = () => archive({
  title: 'کالاهای تخفیف‌دار', crumbTrail: [['خانه', ''], ['تخفیف‌دارها']],
  head: pageHead('کالاهای تخفیف‌دار', 'همه‌ی کالاهایی که فروشنده‌هایشان برایشان تخفیف گذاشته‌اند، یک‌جا این‌جاست. قیمت قبلی کنار قیمت تازه نوشته شده است.'),
  list: discounted, count: 132,
  chipList: ['همه‌ی تخفیف‌ها', 'بیشترین تخفیف', 'لوازم خانگی', 'مبلمان', 'فرش و گلیم'], chipHref: 'discounts/',
  note: 'برای دیدن تخفیف‌های زمان‌دار امروز، سری به <a class="link" href="' + url('offers/') + '">پیشنهادهای شگفت‌انگیز</a> بزنید.',
});

const bestsellers = () => archive({
  title: 'پرفروش‌ترین کالاها', crumbTrail: [['خانه', ''], ['پرفروش‌ها']],
  head: pageHead('پرفروش‌ترین کالاها', 'کالاهایی که خانواده‌های تهران و اصفهان بیشتر از بقیه برای خانه و جهیزیه‌شان انتخاب کرده‌اند، با امتیاز و نظر خریدارانشان.'),
  list: byReviews.slice(0, 12), count: 210,
  chipList: ['همه‌ی پرفروش‌ها', 'آشپزخانه', 'پذیرایی', 'اتاق خواب', 'جهیزیه'], chipHref: 'bestsellers/',
  note: 'پرفروش بودن یک کالا یعنی خانواده‌های زیادی آن را انتخاب کرده‌اند. نظر خریداران هر کالا روی صفحه‌ی همان کالا خواندنی است.',
});

const freshPage = () => archive({
  title: 'تازه‌ترین کالاها', crumbTrail: [['خانه', ''], ['تازه‌ها']],
  head: pageHead('تازه‌ترین کالاها', 'کالاهای تازه‌ای که فروشنده‌ها به دوسر سود اضافه کرده‌اند. اگر برای جهیزیه‌تان دنبال مدل‌های تازه هستید، از این‌جا شروع کنید.'),
  list: fresh.slice(0, 12), count: 96,
  chipList: ['همه‌ی تازه‌ها', 'لوازم خانگی بزرگ', 'مبلمان', 'روشنایی', 'صوتی و تصویری'], chipHref: 'new/',
  note: 'کالای تازه هم همان ۷ روز مهلت بازگشت و پشتیبانی ۲۴ ساعته را دارد.',
});

/* ---------- آریس ---------- */
function aris() {
  const carpets = [PRODUCTS[8], PRODUCTS[9], PRODUCTS[3], PRODUCTS[15]];
  const body = `${STYLE}<section class="page b-page b-aris"><div class="wrap">
    ${crumbs([['خانه', ''], ['آریس']])}
    ${pageHead('آریس؛ فرش را در اتاق خودتان ببینید', 'از کف اتاقتان یک عکس بگیرید و فرش را با اندازه‌ی واقعی روی همان عکس ببینید. رنگ و اندازه را همان‌جا عوض کنید و وقتی مطمئن شدید، به سبد اضافه‌اش کنید.')}
    <div class="b-split" style="align-items:start">
      <div>
        <div class="aris__media" style="aspect-ratio:1.45/1">
          <img src="${img('aris-room.webp')}" alt="فرش روی کف یک اتاق، در نمای آریس">
          <div class="aris__ui" aria-hidden="true">
            <span class="aris__chip">اتاق شما</span><span class="aris__size">۲ × ۳ متر</span>
            <div class="aris__swatches"><i class="s1"></i><i class="s2 on"></i><i class="s3"></i></div>
          </div>
        </div>
        <div class="row mt">
          <button class="btn btn--navy" type="button" data-demo-toast="در نسخه‌ی کامل، عکس اتاقتان را از همین‌جا بارگذاری می‌کنید.">${icon('upload')} بارگذاری عکس اتاق</button>
          <button class="btn btn--line" type="button" data-demo-toast="تصویر چیدمان ذخیره شد تا برای خانواده بفرستید.">${icon('download')} ذخیره‌ی تصویر چیدمان</button>
          <span class="small muted">عکس اتاق فقط در حساب خودتان می‌ماند و هر وقت خواستید حذفش می‌کنید.</span>
        </div>
      </div>
      <div class="card">
        <h2 style="font-size:20px;margin-bottom:16px">فرش و اندازه‌اش را انتخاب کنید</h2>
        <div class="field"><label>فرش</label>
          <div class="grid grid--2" style="gap:10px">
            ${[[PRODUCTS[8], true], [PRODUCTS[9], false]].map(([p, on]) => `
            <button type="button" class="chip${on ? ' on' : ''}" data-demo-toast="فرش «${p.name}» روی اتاقتان نشست." style="justify-content:flex-start;height:auto;padding:10px 12px;border-radius:12px">
              <img src="${img(p.img)}" alt="" width="46" height="40" style="border-radius:8px;object-fit:cover">
              <span style="text-align:right;line-height:1.6">${p.brand}<br><small>${toman(p.price)}</small></span>
            </button>`).join('')}
          </div>
        </div>
        <div class="field"><label>اندازه</label>
          <div class="row" style="gap:8px">${['۱٫۵ × ۲٫۲۵ متر', '۲ × ۳ متر', '۳ × ۴ متر'].map((t, i) =>
            `<button type="button" class="chip${i === 1 ? ' on' : ''}" data-demo-toast="اندازه‌ی ${t} روی اتاقتان نشان داده شد.">${t}</button>`).join('')}</div>
          <p class="hint">اندازه‌ی انتخاب‌شده روی تصویر نوشته می‌شود تا نسبت فرش و اتاق را دقیق ببینید.</p>
        </div>
        <div class="field"><label>رنگ و طرح</label>
          <div class="b-swatches">
            <button type="button" style="background:linear-gradient(135deg,#7A2B22,#B8563A)" aria-label="زمینه‌ی لاکی" data-demo-toast="طرح زمینه‌ی لاکی روی اتاقتان نشست."></button>
            <button type="button" class="on" style="background:radial-gradient(circle,#E56A3A 22%,#1B2A6B 24%)" aria-label="زمینه‌ی سرمه‌ای" data-demo-toast="طرح زمینه‌ی سرمه‌ای روی اتاقتان نشست."></button>
            <button type="button" style="background:linear-gradient(135deg,#C9B79A,#E8DCC6)" aria-label="زمینه‌ی کرم" data-demo-toast="طرح زمینه‌ی کرم روی اتاقتان نشست."></button>
          </div>
        </div>
        <hr class="divider">
        <div class="price-line"><span>فرش ماشینی فرش مشهد ۶ متری</span><strong class="num">${toman(PRODUCTS[8].price)}</strong></div>
        <p class="small muted mb">ارسال رایگان است و ۷ روز مهلت بازگشت دارید.</p>
        <button class="btn btn--primary btn--block" type="button" data-add-cart>افزودن همین فرش به سبد</button>
        <a class="btn btn--line btn--block mt-s" href="${url('product/')}">دیدن صفحه‌ی این فرش</a>
      </div>
    </div>

    <section class="sec b-steps-sec" style="padding-bottom:24px">
      <div class="sec__head"><h2 style="font-size:26px">آریس در سه قدم</h2></div>
      <div class="grid grid--3 b-steps-grid">
        ${[['۱', 'عکس اتاق را بگیرید', 'از کف اتاق یک عکس بگیرید یا از گالری گوشی‌تان انتخاب کنید. مهمان هم می‌تواند آریس را امتحان کند.'],
           ['۲', 'فرش را انتخاب کنید', 'فرش، اندازه و رنگش را عوض کنید و چند فرش را روی یک عکس با هم مقایسه کنید.'],
           ['۳', 'با خیال راحت بخرید', 'تصویر چیدمان را برای خانواده بفرستید و فرش را با همان اندازه به سبد اضافه کنید.']]
          .map(([n, t, d]) => `<div class="card"><span class="avatar avatar--steel" style="margin-bottom:14px">${n}</span>
            <h3 style="font-size:17px;margin-bottom:8px">${t}</h3><p class="muted" style="line-height:1.95">${d}</p></div>`).join('')}
      </div>
    </section>

    <section class="sec sec--white b-rail-sec b-aris-carpets" style="border-radius:var(--r-l);padding:44px 36px">
      <div class="sec__head"><div><h2 style="font-size:26px">فرش‌هایی که با آریس دیده می‌شوند</h2>
      <p class="sec__note">روی کارت هر فرش، نشان آریس را می‌بینید.</p></div>
      <a class="link" href="${url('category/')}">همه‌ی فرش‌ها</a></div>
      ${productGrid(carpets)}
    </section>

    <section class="sec" style="padding-bottom:24px"><div class="b-split">
      <div class="b-img"><img src="${img('room-sofa-wall.webp')}" alt="مبل در پذیرایی یک خانه" loading="lazy"></div>
      <div>
        ${eyebrow('واقعیت افزوده‌ی مبلمان')}
        <h2 style="font-size:28px;line-height:1.5">مبل را هم قبل از خرید<br>در پذیرایی‌تان جا بیندازید.</h2>
        <p class="muted mt" style="line-height:2">کالاهایی که مدل سه‌بعدی دارند، با نشان «دارای مدل سه‌بعدی» مشخص‌اند. روی گوشی‌تان مدل مبل را بچرخانید و با واقعیت افزوده، با اندازه‌ی واقعی روی کف پذیرایی ببینیدش. نام، ابعاد و قیمت همان‌جا کنار مدل نوشته شده است.</p>
        <div class="row mt"><a class="btn btn--navy" href="${url('category/')}">دیدن مبلمان</a>
        <a class="link" href="${url('landing-aris/')}">آشنایی بیشتر با آریس</a></div>
      </div>
    </div></section>

    <section class="sec" style="padding-top:24px">
      <div class="sec__head" style="justify-content:center;text-align:center"><h2 style="font-size:26px">پرسش‌های پرتکرار آریس</h2></div>
      <div class="b-faq">${acc([
        ['عکس اتاقم کجا نگه داشته می‌شود؟', 'عکس اتاق فقط در حساب خودتان می‌ماند و هر وقت خواستید می‌توانید حذفش کنید. اگر مهمان باشید و بعد وارد شوید، عکستان به حسابتان منتقل می‌شود.'],
        ['اندازه‌ی فرش روی عکس دقیق است؟', 'فرش با ابعاد واقعی خودش روی کف می‌نشیند و اندازه‌ی انتخاب‌شده روی تصویر نوشته می‌شود. برای نتیجه‌ی بهتر، از کف اتاق با نور خوب و از فاصله‌ی چند متری عکس بگیرید.'],
        ['اگر فرش به اتاقم نیامد چه می‌شود؟', 'تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید. فروشنده تا ۴۸ ساعت پاسخ می‌دهد و بررسی کالا تا ۷۲ ساعت انجام می‌شود.'],
        ['مبلمان هم با آریس دیده می‌شود؟', 'مبلمانی که مدل سه‌بعدی تأییدشده دارد، با واقعیت افزوده در خانه‌تان دیده می‌شود. نشان مدل سه‌بعدی روی کارت همان کالا هست.'],
      ])}</div>
    </section>
  </div></section>`;
  return shell({ title: 'آریس؛ دیدن فرش در اتاق شما', body });
}

/* ---------- چک‌لیست جهیزیه ---------- */
function jahizieh() {
  const rooms = [
    ['آشپزخانه', 'kitchen.webp', [
      ['یخچال و فریزر', PRODUCTS[0], true], ['اجاق گاز', PRODUCTS[2], true],
      ['ماشین لباسشویی', PRODUCTS[1], false], ['سرویس غذاخوری', PRODUCTS[10], false]]],
    ['پذیرایی', 'room-living.webp', [
      ['فرش پذیرایی', PRODUCTS[8], false], ['مبل راحتی', PRODUCTS[3], false],
      ['میز ناهارخوری', PRODUCTS[4], false], ['لوستر', PRODUCTS[11], false]]],
    ['اتاق خواب', 'cat-bedroom.webp', [
      ['تخت دونفره', PRODUCTS[5], false], ['کمد', PRODUCTS[6], false],
      ['سرویس روتختی', PRODUCTS[13], true]]],
  ];
  const total = rooms.flatMap(r => r[2]).reduce((s, [, p]) => s + p.price, 0);
  const body = `${STYLE}<section class="page b-page b-jahizieh"><div class="wrap">
    ${crumbs([['خانه', ''], ['چک‌لیست جهیزیه']])}
    ${pageHead('چک‌لیست جهیزیه، اتاق به اتاق', 'هر قلم را که خریدید تیک بزنید تا پیشرفت فهرستتان را ببینید. برای هر قلم یک کالای پیشنهادی گذاشته‌ایم؛ می‌توانید همان را به سبد اضافه کنید یا از میان فروشنده‌ها انتخاب دیگری داشته باشید.')}
    <div class="cart-layout">
      <div>
        ${rooms.map(([name, image, items]) => `
        <div class="card b-room" data-checklist>
          <div class="row row--between">
            <div class="row"><img src="${img(image)}" alt="" width="64" height="52" style="border-radius:10px;object-fit:cover">
              <h2 style="font-size:21px">${name}</h2></div>
            <span class="small muted" data-ck-count></span>
          </div>
          <div class="bar"><i data-ck-bar style="width:0%"></i></div>
          ${items.map(([label, p, done]) => `
          <div class="b-room__item">
            <button type="button" class="ck${done ? ' on' : ''}" aria-pressed="${done}" style="font-weight:700;color:var(--navy)">${label}</button>
            <div class="b-suggest">
              <img src="${img(p.img)}" alt="">
              <div style="flex:1;min-width:180px">
                <a href="${url('product/')}" style="font-weight:700;color:var(--navy);font-size:14px">${p.name}</a>
                <div class="small muted">${stars(p.rating)} ${fa(p.rating)} از ${fa(p.reviews)} نظر · از ${fa(p.offers.length)} فروشنده</div>
              </div>
              <strong class="num">${toman(p.price)}</strong>
              <button class="btn btn--line" type="button" data-add-cart>افزودن به سبد</button>
            </div>
          </div>`).join('')}
        </div>`).join('')}
        <div class="alert alert--info"><span>فهرستتان را می‌توانید مرحله‌ای کامل کنید؛ سبد مهمان ۷ روز و سبد حساب کاربری ۳۰ روز می‌ماند. برای خرید در شهرهای دیگر، فعلاً در تهران و اصفهان ارسال داریم.</span></div>
      </div>
      <aside class="card b-sticky" aria-label="خلاصه‌ی فهرست جهیزیه">
        <h2 style="font-size:20px;margin-bottom:14px">خلاصه‌ی فهرست شما</h2>
        <div class="price-line"><span>جمع کالاهای پیشنهادی فهرست</span><strong class="num">${toman(total)}</strong></div>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
        <p class="small muted">چون جمع فهرست بالای ۵ میلیون تومان است، ارسالش رایگان می‌شود. کالای حجیم پس‌کرایه ارسال می‌شود و پیش از ثبت سفارش روشن گفته می‌شود.</p>
        <hr class="divider">
        <p class="small muted mb">همه‌ی فهرست را می‌توانید یک‌جا و قسطی بخرید؛ با بانک تجارت، بانک مهر، دیجی‌پی یا تارا. شرایط هر کدام پیش از پرداخت نشان داده می‌شود.</p>
        <a class="btn btn--primary btn--block" href="${url('cart/')}">دیدن سبد و ادامه‌ی خرید</a>
        <a class="btn btn--line btn--block mt-s" href="${url('landing-instalments/')}">خرید قسطی فهرست چطور است؟</a>
        <hr class="divider">
        <ul class="small muted" style="display:grid;gap:8px">
          <li>${icon('refresh')} ۷ روز مهلت بازگشت هر قلم بعد از تحویل</li>
          <li>${icon('star')} با هر ۱۰۰ هزار تومان خرید، ۱ امتیاز باشگاه</li>
          <li>${icon('phone')} پشتیبانی ۲۴ ساعته: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</li>
        </ul>
      </aside>
    </div>
    ${trustRow}
  </div>
  <div class="b-m m-actionbar">
    <div class="m-actionbar__price"><small>جمع فهرست پیشنهادی</small><strong>${toman(total)}</strong></div>
    <a class="btn btn--primary" href="${url('cart/')}">دیدن سبد و ادامه</a>
  </div></section>`;
  return shell({ title: 'چک‌لیست جهیزیه', body });
}

/* ---------- سبد خرید ---------- */
const cartGroups = [
  ['s1', [[PRODUCTS[10], 1], [PRODUCTS[13], 2]]],
  ['s5', [[PRODUCTS[19], 1]]],
];
const cartTotal = cartGroups.flatMap(([, items]) => items).reduce((s, [p, n]) => s + p.price * n, 0);
const cartOld = cartGroups.flatMap(([, items]) => items).reduce((s, [p, n]) => s + (p.old || p.price) * n, 0);

function cartItem(p, n, sellerId) {
  const o = p.offers.find(x => x.seller === sellerId) || p.offers[0];
  return `<div class="cart-item" data-price="${p.price}" data-old="${p.old || p.price}">
    <img src="${img(p.img)}" alt="${p.name}">
    <div style="flex:1;min-width:200px">
      <a href="${url('product/')}" style="font-weight:700;color:var(--navy)">${p.name}</a>
      <p class="small muted mt-s">${icon('truck')} ${o.ship} · ${o.warranty}</p>
      <div class="row mt" style="gap:8px">
        <span class="qty"><button type="button" data-qty="-1" aria-label="کم کردن تعداد">−</button><output>${fa(n)}</output><button type="button" data-qty="1" aria-label="زیاد کردن تعداد">+</button></span>
        <button class="btn btn--line" type="button" data-demo-toast="این قلم برای خرید بعدی نگه داشته شد.">خرید بعدی</button>
        <button class="btn btn--line" type="button" data-demo-toast="این قلم از سبدتان برداشته شد.">${icon('trash')} حذف</button>
      </div>
    </div>
    <div style="text-align:left">
      ${p.old ? `<div class="pc__old" style="margin:0" data-cart-item-old>${fa(p.old * n)}</div>` : ''}
      <strong class="num" style="font-size:19px" data-cart-item-total>${toman(p.price * n)}</strong>
      ${n > 1 ? `<div class="small muted">هر عدد ${toman(p.price)}</div>` : ''}
    </div>
  </div>`;
}

/* تغییر تعداد در سبد: مبلغ هر قلم، خلاصه و نوار ثابت پایین با هم به‌روز می‌شوند */
const CART_JS = `<script>
(function () {
  var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
  var toman = function (n) { return fa(n) + ' <small>تومان</small>'; };
  function qtyOf(item) {
    var out = item.querySelector('.qty output');
    return parseInt((out ? out.textContent : '1').replace(/[۰-۹]/g, function (d) {
      return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);
    }), 10) || 1;
  }
  function recalc() {
    var total = 0, oldTotal = 0;
    document.querySelectorAll('.cart-item').forEach(function (item) {
      var n = qtyOf(item), price = Number(item.dataset.price) || 0, old = Number(item.dataset.old) || price;
      total += price * n; oldTotal += old * n;
      var t = item.querySelector('[data-cart-item-total]');
      if (t) t.innerHTML = toman(price * n);
      var o = item.querySelector('[data-cart-item-old]');
      if (o) o.textContent = fa(old * n);
    });
    var set = function (sel, html) {
      var el = document.querySelector(sel); if (el) el.innerHTML = html;
    };
    set('[data-cart-old-total]', toman(oldTotal));
    set('[data-cart-discount]', toman(oldTotal - total));
    set('[data-cart-total]', toman(total));
    set('[data-cart-bar-total]', toman(total));
    set('[data-cart-ship]', total >= 5000000 ? 'رایگان' : 'پس‌کرایه');
    var rewards = document.querySelector('[data-cart-rewards]');
    if (rewards) rewards.innerHTML = 'با این خرید ' + fa(Math.floor(total / 100000)) +
      ' امتیاز باشگاه می‌گیرید و ' + toman(Math.min(Math.round(total * 0.02), 500000)) +
      ' بازگشت نقدی به کیف پولتان می‌نشیند.';
  }
  document.querySelectorAll('.cart-item .qty button').forEach(function (b) {
    b.addEventListener('click', recalc);
  });
})();
</script>`;

function cart() {
  const points = Math.floor(cartTotal / 100000);
  const cashback = Math.min(Math.round(cartTotal * 0.02), 500000);
  const body = `${STYLE}<section class="page b-page b-cart"><div class="wrap">
    ${crumbs([['خانه', ''], ['سبد خرید']])}
    ${pageHead('سبد خرید شما', 'کالاهای چند فروشنده در یک سبد کنار هم‌اند و با یک تسویه خریده می‌شوند. هر فروشنده مرسوله‌ی خودش را جدا می‌فرستد و زمان تحویل هر مرسوله را پیش از پرداخت می‌بینید.')}
    <div class="cart-layout">
      <div>
        ${cartGroups.map(([sid, items]) => { const s = sellerById(sid); return `
        <h2 style="font-size:18px;margin:6px 0 14px" class="row"><span class="avatar" style="width:40px;height:40px;font-size:16px">${s.initial}</span>
          <a href="${url('shop/')}">${s.name}</a> <span class="small muted" style="font-family:IRANSansX,Tahoma,sans-serif;font-weight:400">${s.city} · ${s.ship}</span></h2>
        ${items.map(([p, n]) => cartItem(p, n, sid)).join('')}`; }).join('')}
        <div class="alert alert--ok"><span>سبد شما به سقف ارسال رایگان رسیده است؛ ارسال این سفارش رایگان است. کالای حجیم پس‌کرایه ارسال می‌شود.</span></div>
        <section class="sec b-rail-sec b-cart-complement" style="padding-bottom:0">
          <div class="sec__head"><h2 style="font-size:24px">مکمل این خرید</h2></div>
          <div class="products arch-grid">${[PRODUCTS[7], PRODUCTS[11], PRODUCTS[8], PRODUCTS[2]].slice(0, 3).map(productCard).join('')}</div>
        </section>
      </div>
      <aside class="card b-sticky b-cart-summary" aria-label="خلاصه‌ی سبد">
        <h2 style="font-size:20px;margin-bottom:12px">خلاصه‌ی سبد</h2>
        <div class="price-line"><span>جمع قیمت کالاها</span><span data-cart-old-total>${toman(cartOld)}</span></div>
        <div class="price-line"><span>تخفیف کالاها</span><span class="free-ship" data-cart-discount>${toman(cartOld - cartTotal)}</span></div>
        <form class="mt-s" data-demo-form data-toast="کد تخفیف بررسی شد و در خلاصه‌ی سبد نشست.">
          <div class="field" style="margin-bottom:10px"><label for="coupon">کد تخفیف</label>
            <div class="row" style="flex-wrap:nowrap"><input class="input" id="coupon" placeholder="کدتان را بنویسید">
            <button class="btn btn--navy" type="submit" style="flex:none">اعمال</button></div>
            <p class="hint">اگر کد شرطی داشته باشد، همان‌جا روشن گفته می‌شود.</p></div>
        </form>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship" data-cart-ship>رایگان</span></div>
        <div class="price-line total"><span>مبلغ قابل پرداخت</span><span data-cart-total>${toman(cartTotal)}</span></div>
        <p class="small muted" data-cart-rewards>با این خرید ${fa(points)} امتیاز باشگاه می‌گیرید و ${toman(cashback)} بازگشت نقدی به کیف پولتان می‌نشیند.</p>
        <a class="btn btn--primary btn--block mt b-cart-cta" href="${url('checkout/')}">ادامه و تسویه</a>
        <a class="btn btn--line btn--block mt-s" href="${url('checkout/')}">خرید قسطی همین سبد</a>
        <hr class="divider">
        <ul class="small muted" style="display:grid;gap:8px">
          <li>${icon('refresh')} ۷ روز مهلت بازگشت بعد از تحویل</li>
          <li>${icon('shield')} پرداخت امن از درگاه بانکی</li>
          <li>${icon('phone')} پشتیبانی ۲۴ ساعته: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</li>
        </ul>
      </aside>
    </div>
  </div>
  <div class="b-m m-actionbar">
    <div class="m-actionbar__price"><small>مبلغ قابل پرداخت</small><strong data-cart-bar-total>${toman(cartTotal)}</strong></div>
    <a class="btn btn--primary" href="${url('checkout/')}">ادامه‌ی خرید</a>
  </div></section>`;
  return shell({ title: 'سبد خرید', body, extraScripts: CART_JS });
}

/* ---------- تسویه ---------- */
/* رفتار موبایل تسویه: بخش‌های جمع‌شونده و انتخاب نشانی، شهر و بازه‌ی تحویل با باتم‌شیت.
   فقط در عرض موبایل اجرا می‌شود تا فرم دسکتاپ دست‌نخورده بماند. */
const CHECKOUT_JS = `<script>
(function () {
  if (window.innerWidth > 760) return;
  /* بخش‌ها جمع‌شونده شوند: تیتر هر کارت دکمه‌ی باز و بسته شدن است */
  document.querySelectorAll('.b-co-sec').forEach(function (card) {
    var head = card.querySelector('h2');
    if (!head) return;
    var body = document.createElement('div');
    body.className = 'b-co-body';
    while (head.nextSibling) body.appendChild(head.nextSibling);
    card.appendChild(body);
    head.classList.add('b-co-head');
    head.setAttribute('role', 'button');
    head.setAttribute('tabindex', '0');
    head.setAttribute('aria-expanded', 'true');
    var toggle = function () {
      var closed = card.classList.toggle('b-co-closed');
      head.setAttribute('aria-expanded', String(!closed));
    };
    head.addEventListener('click', toggle);
    head.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  });
  function pickRow(rowSel, valSel, text) {
    var v = document.querySelector(valSel);
    if (v && text) v.textContent = text;
  }
  /* نشانی: گزینه‌های شیت، کارت نشانی متناظر را فعال می‌کنند */
  document.querySelectorAll('[data-pick-addr]').forEach(function (b) {
    b.addEventListener('click', function () {
      var idx = Number(b.dataset.pickAddr);
      document.querySelectorAll('.b-checkout .addr').forEach(function (a, i) {
        a.classList.toggle('on', i === idx);
      });
      pickRow(null, '[data-addr-label]', b.dataset.addrLabel);
      var sub = document.querySelector('[data-addr-sub]');
      if (sub) sub.textContent = b.dataset.addrSub || '';
      document.querySelectorAll('[data-pick-addr]').forEach(function (x) {
        x.classList.toggle('on', x === b);
      });
      if (window.closeSheet) window.closeSheet();
    });
  });
  var newAddrBtn = document.querySelector('[data-new-addr]');
  if (newAddrBtn) newAddrBtn.addEventListener('click', function () {
    var box = document.querySelector('.b-co-newaddr');
    if (box) box.classList.add('open');
    if (window.closeSheet) window.closeSheet();
    var city = document.getElementById('co-addr');
    if (city) setTimeout(function () { city.focus(); }, 350);
  });
  /* شهر */
  document.querySelectorAll('[data-pick-city]').forEach(function (b) {
    b.addEventListener('click', function () {
      var sel = document.getElementById('co-city');
      if (sel) sel.value = b.dataset.pickCity;
      pickRow(null, '[data-city-label]', b.dataset.pickCity);
      document.querySelectorAll('[data-pick-city]').forEach(function (x) {
        x.classList.toggle('on', x === b);
      });
      if (window.closeSheet) window.closeSheet();
    });
  });
  /* بازه‌ی تحویل: چیپ متناظر در فرم هم انتخاب می‌شود */
  document.querySelectorAll('[data-pick-slot]').forEach(function (b) {
    b.addEventListener('click', function () {
      pickRow(null, '[data-slot-label]', b.dataset.pickSlot);
      document.querySelectorAll('[data-pick-slot]').forEach(function (x) {
        x.classList.toggle('on', x === b);
      });
      document.querySelectorAll('.b-slot-chips .chip').forEach(function (c) {
        c.classList.toggle('on', c.textContent.trim() === b.dataset.pickSlot);
      });
      if (window.closeSheet) window.closeSheet();
    });
  });
})();
</script>`;

function checkout() {
  const points = Math.floor(cartTotal / 100000);
  const body = `${STYLE}<section class="page b-page b-checkout"><div class="wrap">
    ${crumbs([['خانه', ''], ['سبد خرید', 'cart/'], ['تسویه و پرداخت']])}
    ${pageHead('تسویه و پرداخت', 'نشانی، شیوه‌ی ارسال و روش پرداخت را همین‌جا کامل کنید. اگر مهمان هستید، ورودتان هم در همین صفحه انجام می‌شود و سبدتان به حسابتان منتقل می‌شود.')}
    <ol class="stepper" aria-label="گام‌های تسویه">
      <li class="done"><b class="dot-n">${icon('check')}</b><span>سبد خرید</span></li><li class="bar-l" aria-hidden="true"></li>
      <li class="on"><b class="dot-n">۱</b><span>نشانی و ارسال</span></li><li class="bar-l" aria-hidden="true"></li>
      <li><b class="dot-n">۲</b><span>پرداخت</span></li><li class="bar-l" aria-hidden="true"></li>
      <li><b class="dot-n">۳</b><span>بررسی و ثبت سفارش</span></li>
    </ol>
    <form data-demo-form data-toast="سفارشتان ثبت شد و در حال رفتن به درگاه پرداخت هستید." data-goto="${url('payment-success/')}">
    <div class="cart-layout">
      <div>
        <div class="card mb b-co-sec">
          <h2 style="font-size:20px;margin-bottom:8px">۱. مشخصات و ورود</h2>
          <p class="muted mb">برای دیدن کالا و افزودن به سبد ورود لازم نیست. این‌جا با شماره‌ی موبایلتان وارد می‌شوید یا همان لحظه حسابتان ساخته می‌شود.</p>
          <div class="grid grid--2">
            <div class="field"><label for="co-name">نام و نام خانوادگی گیرنده</label><input class="input" id="co-name" placeholder="مثلاً سارا محمدی"></div>
            <div class="field"><label for="co-mobile">شماره‌ی موبایل</label><input class="input" id="co-mobile" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
          </div>
          <div class="row">
            <button class="btn btn--navy" type="button" data-demo-toast="کد ورود برایتان پیامک شد. کد ۲ دقیقه اعتبار دارد.">دریافت کد ورود</button>
            <div class="otp" aria-label="کد یک‌بارمصرف">${'<input inputmode="numeric" maxlength="1" aria-label="رقم کد">'.repeat(5)}</div>
          </div>
          <p class="small muted mt-s">کد ملی فقط برای خرید قسطی یا فاکتور رسمی لازم است و در خرید نقدی معمولی خواسته نمی‌شود.</p>
        </div>

        <div class="card mb b-co-sec">
          <h2 style="font-size:20px;margin-bottom:16px">۲. نشانی تحویل</h2>
          <button type="button" class="b-m b-pick-row" data-open-sheet="b-addr-sheet">
            <span class="b-pick-row__ic">${icon('pin')}</span>
            <span class="b-pick-row__tx"><strong data-addr-label>خانه</strong>
            <small data-addr-sub>تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳</small></span>
            <span class="b-pick-row__go">تغییر نشانی</span>
          </button>
          <label class="addr on"><span class="row row--between"><strong style="color:var(--navy)">خانه</strong>${badge('نشانی پیش‌فرض', 'ok')}</span>
            <span class="muted small" style="display:block;margin-top:6px">تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳ · کد پستی ۱۴۱۵۸۴۳۲۱۰ · گیرنده: سارا محمدی</span></label>
          <label class="addr"><span class="row row--between"><strong style="color:var(--navy)">محل کار</strong></span>
            <span class="muted small" style="display:block;margin-top:6px">تهران، خیابان انقلاب، پلاک ۴۵، طبقه‌ی دوم · کد پستی ۱۳۱۴۶۷۵۸۹۰</span></label>
          <button type="button" class="b-m b-pick-row" data-open-sheet="b-city-sheet">
            <span class="b-pick-row__ic">${icon('home')}</span>
            <span class="b-pick-row__tx"><strong>شهر تحویل</strong><small>فعلاً در تهران و اصفهان ارسال داریم.</small></span>
            <span class="b-pick-row__go" data-city-label>تهران</span>
          </button>
          <div class="b-co-newaddr">
          <div class="grid grid--2 mt">
            <div class="field b-co-city-field"><label for="co-city">شهر</label>
              <select class="input" id="co-city"><option>تهران</option><option>اصفهان</option></select>
              <p class="hint">فعلاً در تهران و اصفهان ارسال داریم.</p></div>
            <div class="field"><label for="co-postal">کد پستی ۱۰ رقمی</label><input class="input" id="co-postal" inputmode="numeric" placeholder="کد پستی را بنویسید"></div>
          </div>
          <div class="field"><label for="co-addr">نشانی کامل</label><textarea class="input" id="co-addr" placeholder="محله، خیابان، کوچه، پلاک و واحد"></textarea></div>
          <div class="map-ph" role="img" aria-label="نقشه‌ی انتخاب نشانی"><span class="pin" aria-hidden="true"></span>
            <span style="margin-top:120px;background:#fff;padding:6px 16px;border-radius:20px">پین را روی نشانی‌تان بگذارید</span></div>
          </div>
        </div>

        <div class="card mb b-co-sec">
          <h2 style="font-size:20px;margin-bottom:8px">۳. شیوه‌ی ارسال هر مرسوله</h2>
          <p class="muted mb">سفارش شما یک شماره دارد ولی هر فروشنده مرسوله‌ی خودش را جدا می‌فرستد. زمان تحویل هر مرسوله را این‌جا می‌بینید.</p>
          ${cartGroups.map(([sid, items], gi) => { const s = sellerById(sid); return `
          <h3 style="font-size:16px;margin:18px 0 10px">مرسوله‌ی ${fa(gi + 1)} از ${s.name}</h3>
          <p class="small muted mb">${items.map(([p, n]) => p.name + ' × ' + fa(n)).join(' · ')}</p>
          <label class="pay-opt${gi === 0 ? ' on' : ''}"><input type="radio" name="ship${gi}" checked>
            <span style="flex:1"><strong style="color:var(--navy)">ارسال عادی</strong>
            <span class="small muted" style="display:block">تحویل در ۱ تا ۳ روز کاری، در بازه‌ای که انتخاب می‌کنید.</span></span>
            <span class="free-ship">رایگان</span></label>
          <label class="pay-opt"><input type="radio" name="ship${gi}">
            <span style="flex:1"><strong style="color:var(--navy)">ارسال سریع</strong>
            <span class="small muted" style="display:block">تحویل زودتر، در اولین بازه‌ی آزاد. هزینه‌اش پیش از ثبت سفارش روشن است.</span></span>
            <strong class="num">${toman(250000)}</strong></label>`; }).join('')}
          <div class="field mt"><label>روز و بازه‌ی تحویل</label>
            <button type="button" class="b-m b-pick-row" data-open-sheet="b-slot-sheet">
              <span class="b-pick-row__ic">${icon('clock')}</span>
              <span class="b-pick-row__tx"><strong data-slot-label>فردا ۹ تا ۱۲</strong>
              <small>روز و بازه‌ی تحویل را انتخاب کنید.</small></span>
              <span class="b-pick-row__go">تغییر بازه</span>
            </button>
            <div class="row b-slot-chips" style="gap:8px">${['فردا ۹ تا ۱۲', 'فردا ۱۲ تا ۱۵', 'پس‌فردا ۹ تا ۱۲', 'پس‌فردا ۱۵ تا ۱۸'].map((t, i) =>
              `<button type="button" class="chip${i === 0 ? ' on' : ''}" data-demo-toast="بازه‌ی تحویل ${t} انتخاب شد.">${t}</button>`).join('')}</div>
            <p class="hint">برای کالای حجیم، طبقه و آسانسور و نیاز به حمل تا داخل واحد هم همین‌جا مشخص می‌شود.</p></div>
        </div>

        <div class="card b-co-sec">
          <h2 style="font-size:20px;margin-bottom:16px">۴. روش پرداخت</h2>
          <label class="pay-opt on"><input type="radio" name="pay" checked>
            <span style="flex:1"><strong style="color:var(--navy)">پرداخت نقدی از درگاه بانکی</strong>
            <span class="small muted" style="display:block">بعد از ثبت سفارش به درگاه امن بانکی می‌روید. بخشی از مبلغ می‌تواند از کیف پول و امتیازتان باشد.</span></span>
            <span class="pay-ic" aria-hidden="true">${icon('card')}</span></label>
          <label class="pay-opt"><input type="radio" name="pay">
            <span style="flex:1"><strong style="color:var(--navy)">خرید اقساطی</strong>
            <span class="small muted" style="display:block">تأمین‌کننده‌ی اعتبارتان را انتخاب کنید. تعداد و مبلغ قسط‌ها، پیش‌پرداخت و همه‌ی هزینه‌ها پیش از پرداخت و طبق شرایط همان تأمین‌کننده نشان داده می‌شود.</span></span>
            <span class="pay-ic" aria-hidden="true">${icon('wallet')}</span></label>
          <fieldset class="calc__prov prov-grid" style="margin:4px 0 18px"><legend>تأمین‌کننده‌ی اعتبار</legend>
            ${['بانک تجارت', 'بانک مهر', 'دیجی‌پی', 'تارا'].map((t, i) =>
              `<label><input type="radio" name="co-pv" value="${t}" ${i === 0 ? 'checked' : ''}><span>${t}</span></label>`).join('')}
          </fieldset>
          <div class="grid grid--2">
            <div class="field"><label for="co-nid">کد ملی (برای قسطی یا فاکتور رسمی)</label>
              <input class="input" id="co-nid" inputmode="numeric" placeholder="کد ملی صاحب موبایل"></div>
            <div class="field"><label for="co-invoice">فاکتور</label>
              <select class="input" id="co-invoice"><option>فاکتور معمولی</option><option>فاکتور رسمی</option></select></div>
          </div>
          <hr class="divider">
          <label class="check"><input type="checkbox" checked><span class="box"></span>
            <span>از امتیاز باشگاهم استفاده کنم <span class="small muted">(موجودی نمونه: ۱۸۵ امتیاز، تا ۲۰٪ مبلغ سفارش)</span></span></label>
          <label class="check"><input type="checkbox"><span class="box"></span>
            <span>از کیف پولم استفاده کنم <span class="small muted">(موجودی نمونه: ${toman(680000)})</span></span></label>
          <p class="small muted mt-s">سهم امتیاز و کیف پول در خلاصه‌ی سفارش جدا دیده می‌شود.</p>
        </div>
      </div>

      <aside class="card b-sticky b-co-summary" aria-label="خلاصه‌ی سفارش">
        <h2 style="font-size:20px;margin-bottom:10px">خلاصه‌ی سفارش</h2>
        ${cartGroups.flatMap(([, items]) => items).map(([p, n]) => `
        <div class="b-mini"><img src="${img(p.img)}" alt="">
          <div style="flex:1;min-width:0"><span style="font-size:13.5px;font-weight:700;color:var(--navy);display:block;line-height:1.7">${p.name}</span>
          <span class="small muted">تعداد ${fa(n)}</span></div>
          <strong class="num" style="font-size:14px">${toman(p.price * n)}</strong></div>`).join('')}
        <div class="price-line mt-s"><span>جمع قیمت کالاها</span><span>${toman(cartOld)}</span></div>
        <div class="price-line"><span>تخفیف کالاها</span><span class="free-ship">${toman(cartOld - cartTotal)}</span></div>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
        <div class="price-line total"><span>مبلغ قابل پرداخت</span><span>${toman(cartTotal)}</span></div>
        <p class="small muted">با این خرید ${fa(points)} امتیاز باشگاه می‌گیرید. امتیاز پس از پایان مهلت ۷ روزه‌ی مرجوعی قطعی می‌شود.</p>
        <button class="btn btn--primary btn--block mt b-co-submit" type="submit">ثبت سفارش و پرداخت</button>
        <a class="btn btn--line btn--block mt-s" href="${url('cart/')}">بازگشت به سبد</a>
        <hr class="divider">
        <ul class="small muted" style="display:grid;gap:8px">
          <li>${icon('shield')} پرداخت امن و سفارش قطعی پس از تأیید پرداخت</li>
          <li>${icon('refresh')} ۷ روز مهلت بازگشت بعد از تحویل</li>
          <li>${icon('phone')} پشتیبانی ۲۴ ساعته: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</li>
        </ul>
      </aside>
    </div>
    <div class="b-m m-actionbar">
      <div class="m-actionbar__price"><small>مبلغ قابل پرداخت</small><strong>${toman(cartTotal)}</strong></div>
      <button class="btn btn--primary" type="submit">ثبت سفارش</button>
    </div>
    </form>
  </div>
  ${sheet({ id: 'b-addr-sheet', title: 'انتخاب نشانی تحویل', body: `<div class="b-pick-opts">
    <button type="button" class="b-pick-opt on" data-pick-addr="0" data-addr-label="خانه" data-addr-sub="تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳">
      <span class="b-pick-opt__tx"><strong>خانه ${badge('نشانی پیش‌فرض', 'ok')}</strong>
      <small>تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳ · کد پستی ۱۴۱۵۸۴۳۲۱۰</small></span>${icon('check')}</button>
    <button type="button" class="b-pick-opt" data-pick-addr="1" data-addr-label="محل کار" data-addr-sub="تهران، خیابان انقلاب، پلاک ۴۵، طبقه‌ی دوم">
      <span class="b-pick-opt__tx"><strong>محل کار</strong>
      <small>تهران، خیابان انقلاب، پلاک ۴۵، طبقه‌ی دوم · کد پستی ۱۳۱۴۶۷۵۸۹۰</small></span>${icon('check')}</button>
    <button type="button" class="b-pick-opt b-pick-opt--new" data-new-addr>
      <span class="b-pick-opt__tx"><strong>افزودن نشانی تازه</strong>
      <small>شهر، کد پستی و نشانی کامل را همین‌جا بنویسید.</small></span>${icon('plus')}</button>
  </div>` })}
  ${sheet({ id: 'b-city-sheet', title: 'شهر تحویل', body: `<div class="b-pick-opts">
    ${['تهران', 'اصفهان'].map((c, i) => `<button type="button" class="b-pick-opt${i === 0 ? ' on' : ''}" data-pick-city="${c}">
      <span class="b-pick-opt__tx"><strong>${c}</strong><small>ارسال در ${c} انجام می‌شود.</small></span>${icon('check')}</button>`).join('')}
    <p class="small muted mt-s">فعلاً در تهران و اصفهان ارسال داریم و شروع کارمان با جهیزیه در همین دو شهر است.</p>
  </div>` })}
  ${sheet({ id: 'b-slot-sheet', title: 'روز و بازه‌ی تحویل', body: `<div class="b-pick-opts">
    ${['فردا ۹ تا ۱۲', 'فردا ۱۲ تا ۱۵', 'پس‌فردا ۹ تا ۱۲', 'پس‌فردا ۱۵ تا ۱۸'].map((t, i) =>
      `<button type="button" class="b-pick-opt${i === 0 ? ' on' : ''}" data-pick-slot="${t}">
      <span class="b-pick-opt__tx"><strong>${t}</strong><small>تحویل در این بازه انجام می‌شود.</small></span>${icon('check')}</button>`).join('')}
  </div>` })}
  </section>`;
  return shell({ title: 'تسویه و پرداخت', body, nav: false, mfooter: false, extraScripts: CHECKOUT_JS });
}

/* ---------- نتیجه‌ی پرداخت ---------- */
function paymentResult(kind) {
  const conf = {
    success: {
      title: 'پرداخت موفق', iconName: 'check', bg: 'var(--ok-bg)', fg: 'var(--ok)',
      h1: 'پرداختتان با موفقیت انجام شد',
      lead: 'سفارشتان ثبت شد و فروشنده‌ها آماده‌سازی مرسوله‌ها را شروع می‌کنند. رسید و زمان تحویل هر مرسوله برایتان پیامک می‌شود.',
    },
    failed: {
      title: 'پرداخت ناموفق', iconName: 'x', bg: 'var(--err-bg)', fg: 'var(--err)',
      h1: 'پرداخت کامل نشد',
      lead: 'پرداخت در درگاه بانکی کامل نشد و سفارشتان در انتظار پرداخت مانده است. سبدتان سر جایش است و می‌توانید دوباره پرداخت کنید.',
    },
    pending: {
      title: 'پرداخت در انتظار بررسی', iconName: 'clock', bg: 'var(--warn-bg)', fg: 'var(--warn)',
      h1: 'پرداختتان در حال بررسی است',
      lead: 'نتیجه‌ی پرداخت هنوز از بانک قطعی نشده است. لطفاً دوباره پرداخت نکنید؛ به محض روشن شدن نتیجه، پیامک می‌فرستیم و وضعیت سفارش به‌روز می‌شود.',
    },
  }[kind];
  const order = ORDERS[1];
  const body = `${STYLE}<section class="page b-page b-payresult"><div class="wrap">
    <div class="b-result">
      <div class="card b-result__card" style="padding:44px 36px">
        <div class="b-result__icon" style="background:${conf.bg};color:${conf.fg}">${icon(conf.iconName)}</div>
        <h1 style="font-size:29px">${conf.h1}</h1>
        <p class="muted mt" style="line-height:2;max-width:36em;margin-inline:auto">${conf.lead}</p>
        <div class="grid grid--3 mt" style="text-align:right">
          ${statCard('شماره‌ی سفارش', 'DS-10512', 'برای پیگیری نگهش دارید')}
          ${statCard('مبلغ سفارش', toman(cartTotal), kind === 'success' ? 'پرداخت‌شده از درگاه بانکی' : 'در انتظار پرداخت')}
          ${statCard('کد پیگیری پرداخت', '۹۸۴۵۱۲۳۰', kind === 'pending' ? 'در حال بررسی بانک' : 'رسید پرداخت')}
        </div>
        ${kind === 'success' ? `
        <div style="text-align:right" class="mt">
          <h2 style="font-size:18px;margin-bottom:16px">مرسوله‌های سفارش شما</h2>
          <ul class="timeline">
            <li class="done"><strong>سفارش ثبت و پرداخت شد</strong><span>امروز، پیامک رسید برایتان فرستاده شد.</span></li>
            <li class="now"><strong>در حال آماده‌سازی در فروشگاه‌ها</strong><span>مرسوله‌ی خانه‌ی سبز و مرسوله‌ی لوازم خانگی پارس جدا آماده می‌شوند.</span></li>
            <li><strong>ارسال و تحویل</strong><span>تحویل در بازه‌ی انتخابی شما، همراه با کد رهگیری هر مرسوله.</span></li>
          </ul>
          <div class="alert alert--ok"><span>با این خرید ${fa(Math.floor(cartTotal / 100000))} امتیاز باشگاه می‌گیرید؛ امتیاز پس از پایان مهلت ۷ روزه‌ی مرجوعی قطعی می‌شود.</span></div>
        </div>
        <div class="row mt" style="justify-content:center">
          <a class="btn btn--primary" href="${url('account/orders/')}">دیدن سفارش‌های من</a>
          <a class="btn btn--line" href="${url('category/')}">ادامه‌ی خرید</a>
        </div>` : kind === 'failed' ? `
        <div class="alert alert--warn mt" style="text-align:right"><span>اگر مبلغی از حسابتان کم شده باشد، حداکثر تا ۳۰ دقیقه روشن و حداکثر تا ۷۲ ساعت به همان حساب برگردانده می‌شود. پیگیری آن در جزئیات سفارش دیده می‌شود.</span></div>
        <div class="row mt" style="justify-content:center">
          <a class="btn btn--primary" href="${url('checkout/')}">پرداخت دوباره</a>
          <a class="btn btn--line" href="${url('cart/')}">بازگشت به سبد</a>
        </div>` : `
        <div style="text-align:right" class="mt">
          <ul class="timeline">
            <li class="done"><strong>سفارش ثبت شد</strong><span>اقلام سبدتان برایتان نگه داشته شده است.</span></li>
            <li class="now"><strong>بررسی نتیجه‌ی پرداخت</strong><span>منتظر پاسخ قطعی بانک هستیم؛ معمولاً چند دقیقه طول می‌کشد.</span></li>
            <li><strong>آماده‌سازی و ارسال</strong><span>بعد از تأیید پرداخت، فروشنده‌ها مرسوله‌ها را آماده می‌کنند.</span></li>
          </ul>
        </div>
        <div class="row mt" style="justify-content:center">
          <a class="btn btn--primary" href="${url('track-order/')}">پیگیری سفارش</a>
          <a class="btn btn--line" href="${url('account/orders/')}">سفارش‌های من</a>
        </div>`}
        <p class="small muted mt">پرسشی دارید؟ پشتیبانی ۲۴ ساعته پاسخ‌گوی شماست: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</p>
      </div>
    </div>
  </div></section>`;
  return shell({ title: conf.title, body });
}

/* ---------- ورود و بازیابی رمز ---------- */
const authSide = (h, items) => `<div class="b-auth__side">
  ${eyebrow('دوسر سود', true)}
  <h2>${h}</h2>
  <ul>${items.map(t => `<li class="row" style="flex-wrap:nowrap;align-items:flex-start">${icon('check')}<span>${t}</span></li>`).join('')}</ul>
</div>`;

const authBrand = () => `<div class="b-m b-auth-brand">
  <a class="b-auth-brand__back" href="${url('')}" aria-label="بازگشت به صفحه‌ی اصلی">${icon('back')}</a>
  <img src="${url('assets/logo/2sarsoud-logo.svg')}" alt="دوسر سود" width="86" height="33">
  <span>بازار آنلاین کالای خانه و جهیزیه</span>
</div>`;

function login() {
  const body = `${STYLE}<section class="page b-page b-auth-page"><div class="wrap">
    ${crumbs([['خانه', ''], ['ورود و ثبت‌نام']])}
    ${authBrand()}
    <div class="b-auth">
      ${authSide('خانه‌تان را یک‌جا بچینید.', [
        'سبد، علاقه‌مندی و فهرست جهیزیه‌تان در حسابتان می‌ماند.',
        'سفارش‌ها و مرسوله‌ها را قدم به قدم پیگیری می‌کنید.',
        'با هر خرید امتیاز باشگاه و بازگشت نقدی می‌گیرید.',
        'پشتیبانی شبانه‌روزی، هر روز هفته کنارتان است.',
      ])}
      <div class="b-auth__form">
        <h1 style="font-size:26px">ورود | ثبت‌نام</h1>
        <p class="muted mt-s mb">شماره‌ی موبایلتان را بنویسید؛ اگر حساب داشته باشید وارد می‌شوید و اگر تازه باشید، همان‌جا حسابتان ساخته می‌شود.</p>
        <div class="tabs mb" role="tablist" aria-label="روش ورود">
          <button type="button" role="tab" class="tab on" data-panel="login-otp">کد پیامکی</button>
          <button type="button" role="tab" class="tab" data-panel="login-pass">رمز عبور</button>
        </div>
        <div data-tab-panel="login-otp">
          <form data-demo-form data-toast="خوش آمدید. در حال رفتن به حساب کاربری هستید." data-goto="${url('account/')}">
            <div class="field"><label for="li-mobile">شماره‌ی موبایل</label>
              <input class="input" id="li-mobile" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left">
              <p class="hint">شماره را با رقم فارسی یا انگلیسی می‌توانید بنویسید.</p></div>
            <button class="btn btn--navy btn--block" type="button" data-demo-toast="کد ورود برایتان پیامک شد. کد ۲ دقیقه اعتبار دارد.">دریافت کد ورود</button>
            <div class="field mt"><label>کد پیامکی</label>
              <div class="otp">${'<input inputmode="numeric" maxlength="1" aria-label="رقم کد ورود">'.repeat(5)}</div>
              <p class="hint" style="text-align:center">ارسال دوباره‌ی کد پس از ۶۰ ثانیه فعال می‌شود.</p></div>
            <label class="check"><input type="checkbox" checked><span class="box"></span>
              <span class="small"><a class="link" href="${url('terms-buyer/')}">قوانین خرید</a> و <a class="link" href="${url('privacy/')}">حریم خصوصی</a> دوسر سود را می‌پذیرم.</span></label>
            <button class="btn btn--primary btn--block mt-s" type="submit">ورود به دوسر سود</button>
          </form>
        </div>
        <div data-tab-panel="login-pass" hidden>
          <form data-demo-form data-toast="خوش آمدید. در حال رفتن به حساب کاربری هستید." data-goto="${url('account/')}">
            <div class="field"><label for="li-mobile2">شماره‌ی موبایل</label>
              <input class="input" id="li-mobile2" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
            <div class="field"><label for="li-pass">رمز عبور</label>
              <input class="input" id="li-pass" type="password" placeholder="رمزتان را بنویسید">
              <p class="hint"><a class="link" href="${url('forgot-password/')}">رمزتان را فراموش کرده‌اید؟</a></p></div>
            <button class="btn btn--primary btn--block" type="submit">ورود با رمز عبور</button>
            <p class="small muted mt" style="text-align:center">رمز عبور را در پروفایلتان می‌گذارید؛ ورود با کد پیامکی همیشه در دسترس است.</p>
          </form>
        </div>
        <p class="small muted mt" style="text-align:center">سبد خرید مهمان پس از ورود به حسابتان منتقل می‌شود و چیزی از آن کم نمی‌شود.</p>
      </div>
    </div>
  </div></section>`;
  return shell({ title: 'ورود و ثبت‌نام', body, nav: false, mheader: false, mfooter: false });
}

function forgotPassword() {
  const body = `${STYLE}<section class="page b-page b-auth-page"><div class="wrap">
    ${crumbs([['خانه', ''], ['ورود و ثبت‌نام', 'login/'], ['بازیابی رمز عبور']])}
    ${authBrand()}
    <div class="b-auth">
      ${authSide('رمز تازه، در چند قدم ساده.', [
        'کد بازیابی با پیامک به شماره‌ی خودتان می‌رسد.',
        'کد ۲ دقیقه اعتبار دارد و ارسال دوباره پس از ۶۰ ثانیه فعال می‌شود.',
        'با عوض شدن رمز، نشست‌های دیگر حسابتان بسته می‌شود.',
      ])}
      <div class="b-auth__form">
        <h1 style="font-size:26px">بازیابی رمز عبور</h1>
        <p class="muted mt-s mb">شماره‌ی موبایلتان را بنویسید تا کد بازیابی پیامک شود، بعد رمز تازه‌تان را انتخاب کنید.</p>
        <form data-demo-form data-toast="رمز تازه‌تان ثبت شد. حالا می‌توانید وارد شوید." data-goto="${url('login/')}">
          <div class="field"><label for="fp-mobile">شماره‌ی موبایل</label>
            <input class="input" id="fp-mobile" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
          <button class="btn btn--navy btn--block" type="button" data-demo-toast="کد بازیابی برایتان پیامک شد.">دریافت کد بازیابی</button>
          <div class="field mt"><label>کد پیامکی</label>
            <div class="otp">${'<input inputmode="numeric" maxlength="1" aria-label="رقم کد بازیابی">'.repeat(5)}</div></div>
          <div class="field"><label for="fp-pass">رمز تازه</label>
            <input class="input" id="fp-pass" type="password" placeholder="دست‌کم ۸ کاراکتر، با حرف و رقم">
            <p class="hint">رمز خوب دست‌کم ۸ کاراکتر دارد و حرف و رقم در آن هست.</p></div>
          <div class="field"><label for="fp-pass2">تکرار رمز تازه</label>
            <input class="input" id="fp-pass2" type="password" placeholder="رمز تازه را دوباره بنویسید"></div>
          <button class="btn btn--primary btn--block" type="submit">ثبت رمز تازه</button>
        </form>
        <p class="small muted mt" style="text-align:center">رمزتان یادتان آمد؟ <a class="link" href="${url('login/')}">به صفحه‌ی ورود برگردید</a></p>
      </div>
    </div>
  </div></section>`;
  return shell({ title: 'بازیابی رمز عبور', body, nav: false, mheader: false, mfooter: false });
}

function trackOrder() {
  const order = ORDERS[1];
  const body = `${STYLE}<section class="page b-page b-track"><div class="wrap">
    ${crumbs([['خانه', ''], ['پیگیری سفارش']])}
    ${pageHead('پیگیری سفارش', 'بدون ورود هم می‌توانید سفارشتان را پیگیری کنید؛ شماره‌ی سفارش و شماره‌ی موبایلتان کافی است.')}
    <div class="b-split" style="align-items:start">
      <div class="card">
        <h2 style="font-size:20px;margin-bottom:16px">سفارشتان را پیدا کنید</h2>
        <form data-demo-form data-toast="سفارشتان پیدا شد و وضعیتش همین پایین آمده است.">
          <div class="field"><label for="tr-code">شماره‌ی سفارش</label>
            <input class="input lat" id="tr-code" placeholder="DS-10491" dir="ltr" style="text-align:left">
            <p class="hint">شماره‌ی سفارش در پیامک و رسید خریدتان هست.</p></div>
          <div class="field"><label for="tr-mobile">شماره‌ی موبایل گیرنده</label>
            <input class="input" id="tr-mobile" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
          <button class="btn btn--primary btn--block" type="submit">پیگیری سفارش</button>
        </form>
        <hr class="divider">
        <p class="small muted">حساب کاربری دارید؟ در <a class="link" href="${url('account/orders/')}">سفارش‌های من</a> جزئیات کامل هر سفارش و مرسوله را می‌بینید.</p>
        <p class="small muted mt-s">پشتیبانی ۲۴ ساعته: ۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</p>
      </div>
      <div class="card" aria-label="نمونه‌ی نتیجه‌ی پیگیری">
        <div class="row row--between">
          <div><h2 style="font-size:20px">سفارش ${order.id}</h2>
          <p class="small muted">ثبت‌شده در ${order.date} · تحویل در ${order.city}</p></div>
          ${badge(order.status, order.statusKind)}
        </div>
        <div class="mt">
          ${order.items.map(([pid, n, sid]) => { const p = productById(pid); return `
          <div class="b-mini"><img src="${img(p.img)}" alt="">
            <div style="flex:1;min-width:0"><span style="font-size:14px;font-weight:700;color:var(--navy);display:block;line-height:1.7">${p.name}</span>
            <span class="small muted">${sellerById(sid).name} · تعداد ${fa(n)}</span></div></div>`; }).join('')}
        </div>
        <hr class="divider">
        <ul class="timeline">
          <li class="done"><strong>سفارش ثبت و پرداخت شد</strong><span>${order.date}، پیامک رسید فرستاده شد.</span></li>
          <li class="done"><strong>فروشنده‌ها سفارش را تأیید کردند</strong><span>هر مرسوله جدا آماده و بسته‌بندی شد.</span></li>
          <li class="now"><strong>در حال ارسال</strong><span>کد رهگیری هر مرسوله پیامک شده است. تحویل در بازه‌ی انتخابی شما انجام می‌شود.</span></li>
          <li><strong>تحویل به شما</strong><span>بعد از تحویل، ۷ روز مهلت بازگشت هر قلم را دارید.</span></li>
        </ul>
        <div class="alert alert--info"><span>اگر نشانی یا زمان تحویل باید عوض شود، پیش از ارسال از جزئیات سفارش و پس از ارسال با کمک پشتیبانی انجام می‌شود.</span></div>
      </div>
    </div>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'پیگیری سفارش', body });
}

/* ---------- کارت هدیه و اشتراک ارسال ---------- */
function giftCard() {
  const body = `${STYLE}<section class="page b-page b-giftcard"><div class="wrap">
    ${crumbs([['خانه', ''], ['کارت هدیه']])}
    ${pageHead('کارت هدیه‌ی دوسر سود', 'برای عزیزانتان که خانه‌ی تازه می‌چینند، کارت هدیه بفرستید تا خودشان کالای موردنیازشان را انتخاب کنند. کارت با پیامک به دستشان می‌رسد و در تسویه خرج می‌شود.')}
    <div class="b-split" style="align-items:start">
      <div>
        <div class="b-gift" aria-label="پیش‌نمایش کارت هدیه">
          <span class="small" style="color:#C9D6E8;position:relative;z-index:1">کارت هدیه‌ی دوسر سود</span>
          <strong class="mt-s">۲٬۰۰۰٬۰۰۰ تومان</strong>
          <p class="mt" style="color:#DCE4EF;position:relative;z-index:1;line-height:1.95">«خانه‌ی تازه‌تان مبارک؛ هر چه برای چیدنش لازم دارید، این‌جا هست.»</p>
          <p class="small mt" style="color:#C9D6E8;margin-top:auto;position:relative;z-index:1">برای: سارا محمدی · از طرف: خانواده</p>
        </div>
        <div class="grid grid--3 mt b-gift-steps">
          ${[['۱', 'مبلغ و طرح را انتخاب کنید', 'مبلغ کارت و پیام هدیه‌تان را بنویسید.'],
             ['۲', 'کارت پیامک می‌شود', 'کارت هدیه با پیامک به شماره‌ی گیرنده می‌رسد.'],
             ['۳', 'در تسویه خرج می‌شود', 'گیرنده کارت را در تسویه وارد می‌کند و مانده‌ی چند کارت با هم جمع می‌شود.']]
            .map(([n, t, d]) => `<div class="card" style="padding:18px"><span class="avatar avatar--steel" style="width:40px;height:40px;font-size:16px;margin-bottom:10px">${n}</span>
              <h3 style="font-size:15.5px;margin-bottom:6px">${t}</h3><p class="small muted" style="line-height:1.9">${d}</p></div>`).join('')}
        </div>
        <div class="card mt">
          <h2 style="font-size:19px;margin-bottom:10px">کارت هدیه دارید؟ فعالش کنید</h2>
          <p class="muted mb">کد کارت را وارد کنید تا به حسابتان اضافه شود و در تسویه از آن استفاده کنید.</p>
          <form class="row" style="flex-wrap:nowrap" data-demo-form data-toast="کارت هدیه به حسابتان اضافه شد.">
            <input class="input lat" placeholder="کد کارت هدیه" aria-label="کد کارت هدیه" dir="ltr" style="text-align:left">
            <button class="btn btn--navy" type="submit" style="flex:none">فعال‌سازی</button>
          </form>
          <p class="small muted mt-s">کارت‌هایتان را در <a class="link" href="${url('account/gift-cards/')}">کارت هدیه‌های من</a> می‌بینید.</p>
        </div>
      </div>
      <div class="card b-sticky">
        <h2 style="font-size:20px;margin-bottom:16px">خرید کارت هدیه</h2>
        <form data-demo-form data-toast="کارت هدیه ساخته شد و برای گیرنده پیامک می‌شود.">
          <div class="field"><label>مبلغ کارت (تومان)</label>
            <fieldset class="calc__prov" style="margin:0">
              ${['۵۰۰ هزار', '۱ میلیون', '۲ میلیون', '۵ میلیون'].map((t, i) =>
                `<label><input type="radio" name="gc-amt" ${i === 2 ? 'checked' : ''}><span>${t}</span></label>`).join('')}
            </fieldset></div>
          <div class="field"><label for="gc-custom">یا مبلغ دلخواهتان را بنویسید</label>
            <div class="input-wrap"><input class="input" id="gc-custom" inputmode="numeric" placeholder="مثلاً ۳٬۰۰۰٬۰۰۰"><span class="suffix">تومان</span></div></div>
          <div class="field"><label>طرح کارت</label>
            <div class="b-swatches">
              <button type="button" class="on" style="background:linear-gradient(135deg,var(--navy),var(--steel))" aria-label="طرح سرمه‌ای" data-demo-toast="طرح سرمه‌ای انتخاب شد."></button>
              <button type="button" style="background:linear-gradient(135deg,var(--orange),#FF7A4D)" aria-label="طرح نارنجی" data-demo-toast="طرح نارنجی انتخاب شد."></button>
              <button type="button" style="background:linear-gradient(135deg,#C9B79A,#E8DCC6)" aria-label="طرح کرم" data-demo-toast="طرح کرم انتخاب شد."></button>
            </div></div>
          <div class="grid grid--2">
            <div class="field"><label for="gc-to">نام گیرنده</label><input class="input" id="gc-to" placeholder="مثلاً سارا محمدی"></div>
            <div class="field"><label for="gc-mobile">موبایل گیرنده</label><input class="input" id="gc-mobile" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
          </div>
          <div class="field"><label for="gc-msg">پیام هدیه</label>
            <textarea class="input" id="gc-msg" placeholder="خانه‌ی تازه‌تان مبارک؛ هر چه برای چیدنش لازم دارید، این‌جا هست."></textarea></div>
          <div class="field"><label>زمان ارسال</label>
            <label class="check radio"><input type="radio" name="gc-when" checked><span class="box"></span>همین حالا پیامک شود</label>
            <label class="check radio"><input type="radio" name="gc-when"><span class="box"></span>در روز و ساعت مشخصی برسد</label></div>
          <button class="btn btn--primary btn--block" type="submit">خرید و ارسال کارت هدیه</button>
          <p class="small muted mt-s" style="text-align:center">پرداخت از درگاه امن بانکی انجام می‌شود.</p>
        </form>
      </div>
    </div>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'کارت هدیه', body });
}

function deliverySubscription() {
  const plans = [
    ['ماهانه', '۲۹۹٬۰۰۰', 'تومان در ماه', ['۴ ارسال رایگان در ماه', 'ارسال سریع با اولویت', 'لغو هر وقت خواستید'], false],
    ['سه‌ماهه', '۷۴۹٬۰۰۰', 'تومان برای سه ماه', ['۴ ارسال رایگان در هر ماه', 'ارسال سریع با اولویت', 'بازه‌ی تحویل دلخواه', 'لغو هر وقت خواستید'], true],
    ['سالانه', '۲٬۴۹۰٬۰۰۰', 'تومان برای یک سال', ['۴ ارسال رایگان در هر ماه', 'ارسال سریع با اولویت', 'بازه‌ی تحویل دلخواه', 'پشتیبانی اولویت‌دار'], false],
  ];
  const body = `${STYLE}<section class="page b-page b-delivery"><div class="wrap">
    ${crumbs([['خانه', ''], ['اشتراک ارسال ویژه']])}
    <div class="b-hero">
      ${eyebrow('اشتراک ارسال ویژه', true)}
      <h1>ارسال رایگان، هر ماه</h1>
      <p>اگر برای خانه‌تان مرتب خرید می‌کنید، با اشتراک ارسال ویژه هزینه‌ی ارسال سفارش‌هایتان رایگان می‌شود و تحویل سریع‌تر و در بازه‌ی دلخواهتان انجام می‌شود.</p>
    </div>
    <p class="small muted" style="margin-bottom:14px">قیمت‌های این طرح‌ها در این نسخه‌ی بررسی طراحی نمونه‌اند.</p>
    <div class="grid grid--3 b-plan-grid">
      ${plans.map(([name, price, per, feats, hot]) => `
      <div class="card b-plan${hot ? ' b-plan--hot' : ''}">
        ${hot ? badge('پیشنهاد ما', 'orange') : badge('پلن ' + name)}
        <h2 style="font-size:21px">اشتراک ${name}</h2>
        <p><span class="price">${price}</span> <span class="small muted">${per}</span></p>
        <ul>${feats.map(f => `<li class="row" style="flex-wrap:nowrap;align-items:flex-start">${icon('check')}<span>${f}</span></li>`).join('')}</ul>
        <button class="btn ${hot ? 'btn--primary' : 'btn--navy'} btn--block" type="button" data-demo-toast="اشتراک ${name} برایتان فعال شد. جزئیاتش در حساب کاربری‌تان هست." style="margin-top:auto">فعال کردن اشتراک ${name}</button>
      </div>`).join('')}
    </div>
    <div class="b-split mt" style="align-items:start">
      <div class="card">
        <h2 style="font-size:20px;margin-bottom:14px">مزیت‌های اشتراک</h2>
        <ul style="display:grid;gap:14px">
          ${[['truck', 'ارسال رایگان ماهانه', 'تعداد ارسال رایگان هر ماه روی حساب شما می‌نشیند و در تسویه خودکار اعمال می‌شود.'],
             ['clock', 'تحویل در بازه‌ی دلخواه', 'روز و بازه‌ی تحویل را خودتان انتخاب می‌کنید و سفارش‌هایتان در اولویت ارسال‌اند.'],
             ['wallet', 'صرفه‌جویی روشن', 'اگر ماهی چند خرید دارید، هزینه‌ی اشتراک از هزینه‌ی ارسال‌های جدا کمتر می‌شود.'],
             ['gear', 'مدیریت در حساب شما', 'تمدید خودکار و لغو اشتراک هر وقت خواستید، از حساب کاربری‌تان انجام می‌شود.']]
            .map(([ic, t, d]) => `<li class="row" style="flex-wrap:nowrap;align-items:flex-start">
              <span class="avatar avatar--steel" style="width:44px;height:44px">${icon(ic)}</span>
              <span><strong style="color:var(--navy);font-family:Peyda,IRANSansX,Tahoma,sans-serif;display:block">${t}</strong>
              <span class="muted small" style="line-height:1.9">${d}</span></span></li>`).join('')}
        </ul>
      </div>
      <div>
        <div class="b-img mb"><img src="${img('entrance.webp')}" alt="تحویل سفارش در ورودی یک خانه" loading="lazy"></div>
        <div class="alert alert--info"><span>خرید بالای ۵ میلیون تومان بدون اشتراک هم ارسال رایگان دارد. اشتراک برای خریدهای کوچک‌تر و پرتکرار به‌صرفه‌تر است. کالای حجیم پس‌کرایه ارسال می‌شود و شرایطش پیش از ثبت سفارش روشن گفته می‌شود.</span></div>
      </div>
    </div>
    <section class="sec" style="padding-bottom:0">
      <div class="sec__head" style="justify-content:center;text-align:center"><h2 style="font-size:26px">پرسش‌های پرتکرار اشتراک</h2></div>
      <div class="b-faq">${acc([
        ['اشتراک چطور تمدید یا لغو می‌شود؟', 'اشتراک در پایان دوره خودکار تمدید می‌شود و پیش از تمدید خبرتان می‌کنیم. لغو هر وقت خواستید از حساب کاربری‌تان انجام می‌شود و تا پایان دوره‌ی پرداختی، مزیت‌ها برقرار می‌ماند.'],
        ['ارسال رایگان ماهانه چطور حساب می‌شود؟', 'هر ماه تعداد ارسال رایگان پلن‌تان روی حساب شما می‌نشیند. در تسویه، اگر ارسال رایگان داشته باشید، هزینه‌ی ارسال صفر می‌شود.'],
        ['کالای حجیم هم با اشتراک رایگان می‌شود؟', 'کالای حجیم مثل یخچال و مبل پس‌کرایه ارسال می‌شود و هزینه‌اش پیش از ثبت سفارش روشن نوشته می‌شود. اشتراک، ارسال عادی سفارش‌های دیگر را رایگان می‌کند.'],
        ['در کدام شهرها اشتراک کار می‌کند؟', 'فعلاً در تهران و اصفهان، همان شهرهایی که ارسال داریم.'],
      ])}</div>
    </section>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'اشتراک ارسال ویژه', body });
}

/* ---------- مجله ---------- */
const blogCats = ['همه‌ی مقاله‌ها', 'راهنمای خرید', 'درمانگری مالی', 'آریس', 'دکوراسیون', 'نگهداری خانه'];

function blog() {
  const [featured, ...rest] = POSTS;
  const body = `${STYLE}<section class="page b-page b-blog"><div class="wrap">
    ${crumbs([['خانه', ''], ['مجله‌ی دوسر سود']])}
    ${pageHead('مجله‌ی دوسر سود', 'راهنمای خرید جهیزیه، چیدمان خانه و خرید قسطی بدون فشار مالی؛ ساده و کاربردی، برای خانه‌ی تازه‌ی شما.')}
    ${chips(blogCats, 'blog/category/')}
    <article class="card mb b-blog-feature" style="padding:0;overflow:hidden"><div class="b-split" style="gap:0">
      <div class="b-img b-blog-feature__img" style="border-radius:0;height:100%"><a href="${url('blog/post/')}"><img src="${img(featured.img)}" alt="" style="aspect-ratio:auto;height:100%;min-height:320px;max-height:440px"></a></div>
      <div class="b-blog-feature__tx" style="padding:36px 40px">
        ${badge('مقاله‌ی ویژه · ' + featured.cat, 'orange')}
        <h2 style="font-size:29px;line-height:1.55;margin:14px 0 10px"><a href="${url('blog/post/')}">${featured.title}</a></h2>
        <p class="muted" style="line-height:2">${featured.ex}</p>
        <div class="post-card__meta"><span>${featured.date}</span><span>خواندن: ${featured.read}</span></div>
        <a class="btn btn--navy mt" href="${url('blog/post/')}">خواندن مقاله</a>
      </div>
    </div></article>
    <div class="grid grid--3 b-post-grid">${rest.concat(POSTS.slice(0, 1)).map(postCard).join('')}</div>
    ${pager(1, 4)}
    <div class="card mt b-newsletter"><div class="b-split">
      <div>
        <h2 style="font-size:23px">مقاله‌های تازه را از دست ندهید</h2>
        <p class="muted mt-s" style="line-height:1.95">هر هفته راهنمای تازه‌ای برای چیدن خانه و خرید بهتر منتشر می‌کنیم. ایمیل‌تان را بگذارید تا خبرتان کنیم.</p>
      </div>
      <form class="row" style="flex-wrap:nowrap" data-demo-form data-toast="عضویتتان در خبرنامه‌ی مجله ثبت شد.">
        <input class="input" type="email" placeholder="ایمیل شما" aria-label="ایمیل" dir="ltr" style="text-align:left">
        <button class="btn btn--navy" type="submit" style="flex:none">عضویت</button>
      </form>
    </div></div>
  </div></section>`;
  return shell({ title: 'مجله‌ی دوسر سود', body });
}

function blogArchive(kind) {
  const isCat = kind === 'category';
  const list = isCat ? [POSTS[0], POSTS[3], POSTS[1], POSTS[5], POSTS[4], POSTS[2]]
                     : [POSTS[2], POSTS[0], POSTS[5], POSTS[3], POSTS[1], POSTS[4]];
  const body = `${STYLE}<section class="page b-page b-blog"><div class="wrap">
    ${crumbs([['خانه', ''], ['مجله‌ی دوسر سود', 'blog/'], [isCat ? 'راهنمای خرید' : 'برچسب جهیزیه']])}
    ${pageHead(isCat ? 'راهنمای خرید' : 'مقاله‌های جهیزیه',
      isCat ? 'راهنماهای ساده و قدم‌به‌قدم برای انتخاب کالای خانه؛ از ترتیب خرید جهیزیه تا انتخاب مبل و فرش.'
            : 'همه‌ی مقاله‌هایی که درباره‌ی جهیزیه و چیدن خانه‌ی تازه نوشته‌ایم، یک‌جا این‌جاست.')}
    ${chips(blogCats, 'blog/category/')}
    <div class="grid grid--3 b-post-grid">${list.map(postCard).join('')}</div>
    ${pager(1, 3)}
    <div class="mt">
      <h2 style="font-size:19px;margin-bottom:14px">برچسب‌های پرخواننده</h2>
      <div class="b-tagcloud">${['جهیزیه', 'خرید قسطی', 'فرش', 'مبل', 'آشپزخانه', 'اتاق خواب', 'روشنایی', 'بودجه‌بندی'].map(t =>
        `<a class="chip" href="${url('blog/tag/')}">${t}</a>`).join('')}</div>
    </div>
  </div></section>`;
  return shell({ title: isCat ? 'راهنمای خرید مجله' : 'برچسب جهیزیه مجله', body });
}

function blogPost() {
  const p = POSTS[0];
  const body = `${STYLE}<section class="page b-page b-blogpost"><div class="wrap">
    ${crumbs([['خانه', ''], ['مجله‌ی دوسر سود', 'blog/'], ['راهنمای خرید', 'blog/category/'], [p.title]])}
    <article class="b-article" style="max-width:860px;margin:0 auto">
      <div class="row" style="gap:8px">${badge(p.cat)}${badge('خواندن: ' + p.read)}</div>
      <h1 style="font-size:34px;line-height:1.55;margin:16px 0 12px">${p.title}</h1>
      <p class="lead" style="margin-top:0">${p.ex}</p>
      <div class="row row--between mt mb">
        <div class="row"><span class="avatar" style="width:44px;height:44px;font-size:17px">د</span>
          <div><strong style="color:var(--navy);display:block;font-size:14.5px">تیم مجله‌ی دوسر سود</strong>
          <span class="small muted">${p.date}</span></div></div>
        <button class="btn btn--line" type="button" data-open-modal="modal-share">${icon('send')} اشتراک‌گذاری</button>
      </div>
      <div class="b-img"><img src="${img(p.img)}" alt="پذیرایی یک خانه‌ی تازه با مبل و فرش" style="aspect-ratio:16/8"></div>
      <div class="prose mt" style="max-width:none">
        <p>چیدن جهیزیه از آن کارهایی است که اولش بزرگ به نظر می‌رسد، ولی وقتی اتاق به اتاق جلو بروید، ساده و روشن می‌شود. راز کار در ترتیب خرید است: اول کالاهای بزرگ و ضروری، بعد جزئیات و تزئینات. این‌طوری هم بودجه‌تان بهتر مدیریت می‌شود، هم خانه زودتر قابل زندگی می‌شود.</p>
        <h2>از آشپزخانه شروع کنید</h2>
        <p>آشپزخانه قلب خانه‌ی تازه است. یخچال و فریزر، اجاق گاز و ماشین لباسشویی سه کالای اصلی این بخش‌اند و بهتر است اول سراغشان بروید، چون هم بزرگ‌اند و هم زمان تحویلشان بیشتر است. بعد از آن‌ها، سرویس غذاخوری و قابلمه و ابزار روزانه را کامل کنید.</p>
        <p>هنگام انتخاب لوازم بزرگ، به اندازه‌ی فضای آشپزخانه و درِ ورودی دقت کنید. ابعاد هر کالا روی صفحه‌ی خودش نوشته شده و اگر جایی شک داشتید، پشتیبانی ۲۴ ساعته راهنمایی‌تان می‌کند.</p>
        <h2>پذیرایی را با فرش و مبل بچینید</h2>
        <p>در پذیرایی، فرش و مبل دو انتخاب اصلی‌اند و بقیه‌ی چیدمان دور آن‌ها شکل می‌گیرد. با <a class="link" href="${url('aris/')}">آریس</a> می‌توانید فرش را قبل از خرید روی کف اتاق خودتان ببینید تا از اندازه و رنگش مطمئن شوید. میز ناهارخوری و روشنایی را بعد از این دو انتخاب کنید تا با هم هماهنگ شوند.</p>
        <h2>اتاق خواب؛ آرامش اول</h2>
        <p>تخت و تشک خوب، مهم‌ترین خرید اتاق خواب است. کمد و دراور را بر اساس فضای اتاق انتخاب کنید و سرویس روتختی را در آخر، هماهنگ با رنگ دیوار و پرده بردارید. اگر اتاق کوچک است، کمد ریلی و تخت کشودار فضای بیشتری برایتان نگه می‌دارد.</p>
        <h2>بودجه را مرحله‌ای خرج کنید</h2>
        <p>لازم نیست همه‌ی جهیزیه را یک‌جا بخرید. فهرستتان را در <a class="link" href="${url('jahizieh/')}">چک‌لیست جهیزیه</a> بچینید، هر قلم را که خریدید تیک بزنید و بقیه را مرحله‌ای کامل کنید. اگر خواستید، کل فهرست یا بخشی از آن را قسطی بخرید؛ شرایط هر تأمین‌کننده پیش از پرداخت روشن نشان داده می‌شود.</p>
        <ul>
          <li>اول کالاهای بزرگ و ضروری هر اتاق را بخرید.</li>
          <li>ابعاد کالا و فضای خانه را پیش از خرید اندازه بگیرید.</li>
          <li>فرش را با آریس روی کف اتاق خودتان ببینید.</li>
          <li>جزئیات و تزئینات را برای آخر بگذارید.</li>
        </ul>
        <p>خانه‌ی تازه با عجله چیده نمی‌شود؛ با ترتیب درست چیده می‌شود. هر جا هم سؤالی داشتید، ما شبانه‌روزی کنارتان هستیم.</p>
      </div>
      <div class="row mt" style="gap:8px"><span class="small muted">برچسب‌ها:</span>
        ${['جهیزیه', 'راهنمای خرید', 'چیدمان خانه'].map(t => `<a class="chip" href="${url('blog/tag/')}">${t}</a>`).join('')}
        <button class="btn btn--line" type="button" data-open-modal="modal-share" style="margin-right:auto">${icon('send')} اشتراک‌گذاری مقاله</button>
      </div>
    </article>
    <section class="sec b-post-rail-sec" style="padding-bottom:0">
      <div class="sec__head"><h2 style="font-size:26px">مقاله‌های مرتبط</h2>
      <a class="link" href="${url('blog/')}">همه‌ی مقاله‌ها</a></div>
      <div class="grid grid--3 b-post-grid">${POSTS.slice(1, 4).map(postCard).join('')}</div>
    </section>
  </div></section>`;
  return shell({ title: p.title, body });
}

/* ---------- کمپین و لندینگ‌ها ---------- */
function campaign() {
  const body = `${STYLE}<section class="b-land b-page b-campaign"><div class="wrap">
    <div class="b-hero" style="margin-bottom:0;padding:52px 48px">
      ${eyebrow('جشنواره‌ی خانه‌ی تازه', true)}
      <h1 style="font-size:44px">جشنواره‌ی چیدن خانه</h1>
      <p style="font-size:16.5px">تخفیف‌های جشنواره روی کالاهای جهیزیه، از چند فروشنده و با امکان خرید قسطی. ارسال خریدهای بالای ۵ میلیون تومان رایگان است.</p>
      <div class="row mt" style="position:relative;z-index:1">
        <div class="countdown" data-countdown="72" aria-label="زمان باقی‌مانده‌ی جشنواره"></div>
        <span class="small" style="color:#C9D6E8">تا پایان جشنواره</span>
      </div>
      <div class="row mt" style="position:relative;z-index:1">
        <a class="btn btn--primary" href="${url('offers/')}">دیدن کالاهای جشنواره</a>
        <a class="btn btn--white" href="${url('jahizieh/')}">چک‌لیست جهیزیه</a>
      </div>
    </div>
  </div></section>
  <section class="page b-page b-campaign" style="padding-top:8px"><div class="wrap">
    ${chips(['همه‌ی کالاهای جشنواره', 'لوازم خانگی بزرگ', 'مبلمان', 'فرش', 'کالای خواب'], 'campaign/')}
    ${listBar(discounted.length, 'sheet')}
    <div class="products b-grid" data-archive-grid>${discounted.slice(0, 8).map(productCard).join('')}</div>
    <div data-archive-empty hidden class="mt">${emptyState('با این فیلترها کالایی پیدا نشد', 'یک یا دو فیلتر را بردارید تا کالاهای بیشتری ببینید.', 'دیدن همه‌ی کالاها', 'category/')}</div>
    ${pager(1, 3)}
    ${loadMore}
    <div class="b-split mt" style="align-items:start">
      <div class="card">
        <h2 style="font-size:21px;margin-bottom:14px">شرایط جشنواره</h2>
        <ul class="muted" style="display:grid;gap:10px;line-height:1.95">
          <li>تخفیف هر کالا روی کارت خودش نوشته شده و تا پایان شمارش معکوس برقرار است.</li>
          <li>خرید قسطی با بانک تجارت، بانک مهر، دیجی‌پی و تارا برای کالاهای جشنواره هم انجام می‌شود.</li>
          <li>ارسال خریدهای بالای ۵ میلیون تومان رایگان و زیر آن پس‌کرایه است.</li>
          <li>مهلت بازگشت کالا ۷ روز بعد از تحویل است؛ مثل همیشه.</li>
          <li>امتیاز باشگاه و بازگشت نقدی روی خریدهای جشنواره هم حساب می‌شود.</li>
        </ul>
      </div>
      <div class="b-img"><img src="${img('room-2.webp')}" alt="خانه‌ای روشن و تازه‌چیده‌شده" loading="lazy"></div>
    </div>
    ${trustRow}
  </div>${sortSheet}${quickFilterSheet}</section>`;
  return shell({ title: 'جشنواره‌ی خانه‌ی تازه', body, extraScripts: ARCHIVE_JS });
}

function landingJahizieh() {
  const rooms = [
    ['آشپزخانه', 'room-kitchen.webp', 'یخچال، اجاق، لباسشویی و ظرف و ظروف'],
    ['پذیرایی', 'room-living.webp', 'فرش، مبل، میز ناهارخوری و روشنایی'],
    ['اتاق خواب', 'cat-bedroom.webp', 'تخت، کمد، تشک و روتختی'],
    ['ورودی و جزئیات', 'entrance.webp', 'آینه، کنسول و جزئیات خانه'],
  ];
  const body = `${STYLE}<section class="b-land b-page b-landing"><div class="wrap">
    <div class="hero__in" style="display:grid">
      <div>
        ${eyebrow('جهیزیه‌ی خانه‌ی تازه')}
        <h1>جهیزیه‌تان را<br>اتاق به اتاق بچینید.</h1>
        <p class="lead">از یخچال و اجاق تا فرش و مبل، از چند فروشنده در یک سبد. هر کالا را با پیشنهاد فروشنده‌ها مقایسه کنید و اگر خواستید، کل فهرست را قسطی بخرید.</p>
        <div class="hero__cta">
          <a class="btn btn--primary" href="${url('jahizieh/')}">شروع چک‌لیست جهیزیه</a>
          <a class="btn btn--ghost" href="${url('landing-instalments/')}">خرید قسطی چطور است؟</a>
        </div>
        <ul class="hero__facts">
          <li><b>۷ روز</b> مهلت بازگشت کالا</li>
          <li><b>رایگان</b> ارسال بالای ۵ میلیون تومان</li>
          <li><b>تهران و اصفهان</b> شهرهای ارسال</li>
        </ul>
      </div>
      <div class="hero__art">
        <div class="hexphoto"><img src="${img('hero.webp')}" alt="پذیرایی یک خانه‌ی تازه با مبل روشن و میز ناهارخوری چوبی"></div>
        <span class="ring" aria-hidden="true"></span>
      </div>
    </div>
  </div></section>
  <section class="page b-page b-landing" style="padding-top:8px"><div class="wrap">
    <div class="sec__head"><div><h2 style="font-size:28px">فهرست هر اتاق، آماده است</h2>
    <p class="sec__note">هر قلم را که خریدید تیک بزنید و پیشرفتتان را ببینید.</p></div>
    <a class="link" href="${url('jahizieh/')}">دیدن چک‌لیست کامل</a></div>
    <div class="grid grid--4 b-room-grid">${rooms.map(([t, i, d]) => `
      <a class="cat" href="${url('jahizieh/')}" style="align-items:flex-start;text-align:right;padding:14px">
        <img src="${img(i)}" alt="" loading="lazy" style="aspect-ratio:1.3/1">
        <span style="font-size:16px">${t}</span>
        <span style="font-weight:400;color:var(--muted);font-size:13px;line-height:1.8">${d}</span>
      </a>`).join('')}</div>

    <section class="sec b-rail-sec" style="padding-bottom:24px">
      <div class="sec__head"><div><h2 style="font-size:28px">پرفروش‌های جهیزیه</h2>
      <p class="sec__note">قیمت و تعداد فروشنده‌ی هر کالا روی کارتش نوشته شده است.</p></div>
      <a class="link" href="${url('bestsellers/')}">همه‌ی پرفروش‌ها</a></div>
      ${productGrid(byReviews.slice(0, 4))}
    </section>

    <section class="inst b-inst-box" style="border-radius:var(--r-l);padding:56px 44px">
      <div class="inst__in">
        <div class="inst__text">
          ${eyebrow('خرید قسطی جهیزیه', true)}
          <h2 style="font-size:32px">کل فهرست را بچینید،<br>قسطی پرداخت کنید.</h2>
          <ol class="steps">
            <li><b>۱</b><span>کالاهای فهرست را در سبد بگذارید، از هر فروشنده‌ای که خواستید.</span></li>
            <li><b>۲</b><span>در تسویه، پرداخت اقساطی و یکی از چهار تأمین‌کننده را انتخاب کنید.</span></li>
            <li><b>۳</b><span>اعتبارسنجی طبق روال همان تأمین‌کننده انجام می‌شود.</span></li>
            <li><b>۴</b><span>بعد از تأیید، کالاها به خانه‌تان ارسال می‌شوند.</span></li>
          </ol>
        </div>
        <div class="calc">
          <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:18px">تأمین‌کننده‌های اعتبار</strong>
          <ul class="providers__list mt" style="display:grid;grid-template-columns:1fr 1fr">
            <li style="text-align:center">بانک تجارت</li><li style="text-align:center">بانک مهر</li>
            <li style="text-align:center">دیجی‌پی</li><li style="text-align:center">تارا</li>
          </ul>
          <p class="small muted mt">تعداد و مبلغ قسط‌ها پیش از پرداخت و طبق شرایط همان تأمین‌کننده نشان داده می‌شود.</p>
          <a class="btn btn--primary btn--block mt" href="${url('jahizieh/')}">شروع چک‌لیست جهیزیه</a>
        </div>
      </div>
    </section>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'جهیزیه، اتاق به اتاق', body });
}

function landingInstalments() {
  const providers = [
    ['بانک تجارت', 'اعتبار خرید کالا از بانک تجارت؛ شرایط سقف، تعداد قسط و پیش‌پرداخت طبق شرایط عمومی خود بانک است.'],
    ['بانک مهر', 'اعتبار خرید کالا از بانک مهر؛ اعتبارسنجی و تصمیم تأیید طبق روال خود بانک انجام می‌شود.'],
    ['دیجی‌پی', 'خرید اقساطی با دیجی‌پی؛ شرایط و هزینه‌ها پیش از پرداخت کامل نشان داده می‌شود.'],
    ['تارا', 'خرید اقساطی با تارا؛ تعداد و مبلغ قسط‌ها طبق شرایط خود تارا محاسبه می‌شود.'],
  ];
  const body = `${STYLE}<section class="b-land b-page b-landing b-landing--navy" style="background:var(--navy);color:#fff"><div class="wrap">
    <div class="b-split">
      <div>
        ${eyebrow('خرید اقساطی', true)}
        <h1 style="color:#fff">سبد را بچینید، قسطش را از تأمین‌کننده‌ی خودتان بگیرید.</h1>
        <p class="lead" style="color:#C9D6E8">دوسر سود طرح قسطی جداگانه ندارد و روی هزینه‌ی اقساط چیزی اضافه نمی‌کند. اعتبار را یکی از چهار تأمین‌کننده می‌دهد و شرایطش همان شرایط عمومی خود اوست.</p>
        <div class="hero__cta">
          <a class="btn btn--primary" href="${url('category/')}">شروع خرید</a>
          <a class="btn btn--white" href="${url('instalments/')}">راهنمای کامل خرید اقساطی</a>
        </div>
      </div>
      <div class="calc" aria-label="پیش‌نمایش خرید اقساطی">
        <label class="calc__lbl" for="amt">مبلغ سبد خرید</label>
        <output class="calc__amt" id="amt-out" for="amt">۸۵٬۰۰۰٬۰۰۰ <small>تومان</small></output>
        <input id="amt" type="range" min="1000000" max="300000000" step="1000000" value="85000000">
        <div class="calc__scale"><span>۱ میلیون</span><span>۳۰۰ میلیون</span></div>
        <fieldset class="calc__prov"><legend>تأمین‌کننده‌ی اعتبار</legend>
          ${['بانک تجارت', 'بانک مهر', 'دیجی‌پی', 'تارا'].map((t, i) =>
            `<label><input type="radio" name="pv" value="${t}" ${i === 0 ? 'checked' : ''}><span>${t}</span></label>`).join('')}
        </fieldset>
        <ul class="calc__res">
          <li id="ship-line"><span class="ok" aria-hidden="true"></span>این سبد ارسال رایگان دارد.</li>
          <li><span class="info" aria-hidden="true"></span><span id="prov-line">تعداد قسط‌ها و مبلغ هر قسط، پیش از پرداخت و طبق شرایط بانک تجارت نشان داده می‌شود.</span></li>
        </ul>
        <a class="btn btn--navy btn--block" href="${url('instalments/')}">دیدن شرایط تأمین‌کننده‌ها</a>
      </div>
    </div>
  </div></section>
  <section class="page b-page b-landing"><div class="wrap">
    <div class="sec__head"><div><h2 style="font-size:28px">چهار تأمین‌کننده، یک انتخاب روشن</h2>
    <p class="sec__note">در تسویه، شرایط کامل تأمین‌کننده‌ی انتخابی‌تان را پیش از پرداخت می‌بینید.</p></div></div>
    <div class="grid grid--4 b-provider-grid">${providers.map(([t, d]) => `
      <div class="card"><span class="avatar avatar--steel" style="margin-bottom:14px">${t[0]}</span>
        <h3 style="font-size:17px;margin-bottom:8px">${t}</h3>
        <p class="muted small" style="line-height:1.95">${d}</p></div>`).join('')}</div>

    <section class="sec b-steps-sec" style="padding-bottom:24px">
      <div class="sec__head"><h2 style="font-size:28px">خرید قسطی در چهار قدم</h2></div>
      <div class="grid grid--4 b-steps-grid">
        ${[['۱', 'سبد را بچینید', 'کالاها را از هر فروشنده‌ای که خواستید در سبد بگذارید.'],
           ['۲', 'تأمین‌کننده را انتخاب کنید', 'در تسویه، پرداخت اقساطی و یکی از چهار تأمین‌کننده را برگزینید.'],
           ['۳', 'اعتبارسنجی انجام می‌شود', 'کد ملی و موبایل به نام خودتان لازم است و بررسی طبق روال تأمین‌کننده است.'],
           ['۴', 'کالا ارسال می‌شود', 'بعد از تأیید اعتبار و پیش‌پرداخت احتمالی، کالا مثل خرید نقدی ارسال می‌شود.']]
          .map(([n, t, d]) => `<div class="card"><span class="avatar" style="margin-bottom:14px">${n}</span>
            <h3 style="font-size:16.5px;margin-bottom:8px">${t}</h3><p class="muted small" style="line-height:1.95">${d}</p></div>`).join('')}
      </div>
    </section>

    <section class="sec" style="padding-top:24px;padding-bottom:0">
      <div class="sec__head" style="justify-content:center;text-align:center"><h2 style="font-size:26px">پرسش‌های پرتکرار خرید قسطی</h2></div>
      <div class="b-faq">${acc([
        ['مبلغ هر قسط چقدر می‌شود؟', 'تعداد و مبلغ قسط‌ها به تأمین‌کننده و شرایط عمومی خود او بستگی دارد و پیش از پرداخت، کامل و روشن در تسویه نشان داده می‌شود. دوسر سود روی هزینه‌ی اقساط چیزی اضافه نمی‌کند.'],
        ['برای خرید قسطی چه مدارکی لازم است؟', 'کد ملی و شماره‌ی موبایل به نام خودتان لازم است. اعتبارسنجی و تصمیم تأیید یا رد و سقف نهایی، کار خود تأمین‌کننده است و نتیجه با دلیل روشن گفته می‌شود.'],
        ['اگر اعتبارم تأیید نشد چه می‌شود؟', 'همان‌جا می‌توانید پرداخت نقدی، تأمین‌کننده‌ی دیگر یا پیش‌پرداخت بیشتر را انتخاب کنید. هنگام بررسی، اقلام سبدتان نگه داشته می‌شود.'],
        ['مرجوعی خرید قسطی چطور است؟', 'همان ۷ روز پس از تحویل است و با مرجوعی، قرارداد و جدول اقساط هم‌زمان اصلاح می‌شود.'],
      ])}</div>
    </section>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'خرید اقساطی', body });
}

function landingAris() {
  const body = `${STYLE}<section class="b-land b-page b-landing"><div class="wrap">
    <div class="b-split">
      <div>
        ${eyebrow('آریس')}
        <h1>فرش را قبل از خرید،<br>در اتاق خودتان ببینید.</h1>
        <p class="lead">از کف اتاق یک عکس بگیرید، فرش و اندازه‌اش را انتخاب کنید و همان‌جا ببینید با مبل و نور خانه‌تان چطور می‌شود. بعد با خیال راحت بخرید.</p>
        <div class="hero__cta">
          <a class="btn btn--primary" href="${url('aris/')}">امتحان آریس</a>
          <a class="btn btn--ghost" href="${url('category/')}">دیدن فرش‌ها</a>
        </div>
        <ul class="hero__facts">
          <li><b>۳ قدم</b> عکس، انتخاب، خرید</li>
          <li><b>اندازه‌ی واقعی</b> روی کف اتاق شما</li>
          <li><b>۷ روز</b> مهلت بازگشت کالا</li>
        </ul>
      </div>
      <div class="aris__media" style="aspect-ratio:1.35/1">
        <img src="${img('aris-room.webp')}" alt="فرش دستباف روی کف یک اتاق، در نمای آریس">
        <div class="aris__ui" aria-hidden="true">
          <span class="aris__chip">اتاق شما</span><span class="aris__size">۲ × ۳ متر</span>
          <div class="aris__swatches"><i class="s1"></i><i class="s2 on"></i><i class="s3"></i></div>
        </div>
      </div>
    </div>
  </div></section>
  <section class="page b-page b-landing" style="padding-top:8px"><div class="wrap">
    <div class="grid grid--3 b-steps-grid">
      ${[['۱', 'عکس اتاق را بگیرید', 'از کف اتاق عکس بگیرید یا از گالری انتخاب کنید. عکس فقط در حساب خودتان می‌ماند.'],
         ['۲', 'فرش را امتحان کنید', 'اندازه و رنگ و طرح را عوض کنید و چند فرش را روی یک عکس مقایسه کنید.'],
         ['۳', 'برای خانواده بفرستید', 'تصویر چیدمان را ذخیره و ارسال کنید و فرش را با همان اندازه به سبد ببرید.']]
        .map(([n, t, d]) => `<div class="card"><span class="avatar avatar--steel" style="margin-bottom:14px">${n}</span>
          <h3 style="font-size:17px;margin-bottom:8px">${t}</h3><p class="muted" style="line-height:1.95">${d}</p></div>`).join('')}
    </div>
    <section class="sec b-rail-sec" style="padding-bottom:24px">
      <div class="sec__head"><div><h2 style="font-size:28px">فرش‌های منتخب آریس</h2>
      <p class="sec__note">این فرش‌ها را همین حالا روی عکس اتاقتان امتحان کنید.</p></div>
      <a class="link" href="${url('aris/')}">رفتن به آریس</a></div>
      ${productGrid([PRODUCTS[8], PRODUCTS[9], PRODUCTS[3], PRODUCTS[15]])}
    </section>
    <div class="b-hero" style="margin-bottom:0">
      <h2 style="color:#fff;font-size:30px;position:relative;z-index:1">مبلمان هم با واقعیت افزوده دیده می‌شود</h2>
      <p>کالاهایی که مدل سه‌بعدی دارند، با اندازه‌ی واقعی روی کف پذیرایی‌تان می‌نشینند تا دورشان راه بروید و جابه‌جایشان کنید.</p>
      <div class="row mt" style="position:relative;z-index:1">
        <a class="btn btn--white" href="${url('aris/')}">امتحان آریس</a>
        <a class="link link--light" href="${url('category/')}">دیدن مبلمان</a>
      </div>
    </div>
    ${trustRow}
  </div></section>`;
  return shell({ title: 'آریس؛ فرش را در اتاقتان ببینید', body });
}

/* ---------- خانه، دسته‌بندی و کالا (قالبشان در 00-reference.mjs است) ----------
   آن فایل مال گروه خریدار نیست و دست نخورده می‌ماند؛ این‌جا روی خروجی همان قالب‌ها
   نشانه‌گذاری فقط‌موبایل (کلاس b-m، در دسکتاپ پنهان) سوار می‌شود و بخش‌های دسکتاپ
   در موبایل با CSS همین گروه پنهان یا فشرده می‌شوند. دسکتاپ هیچ تغییری نمی‌کند. */

const HOME_JS = `<script>
(function () {
  var track = document.querySelector('[data-b-slider]');
  if (!track) return;
  var dots = [...document.querySelectorAll('[data-b-dot]')];
  var slides = track.children.length;
  function index() {
    return Math.min(slides - 1, Math.max(0, Math.round(Math.abs(track.scrollLeft) / track.clientWidth)));
  }
  function paint() {
    var i = index();
    dots.forEach(function (d, j) { d.classList.toggle('on', i === j); });
  }
  track.addEventListener('scroll', function () { requestAnimationFrame(paint); }, { passive: true });
  dots.forEach(function (d, j) {
    d.addEventListener('click', function () {
      track.scrollTo({ left: -j * track.clientWidth, behavior: 'smooth' });
    });
  });
  paint();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var timer = setInterval(function () {
    if (document.hidden || window.innerWidth > 760) return;
    var next = (index() + 1) % slides;
    track.scrollTo({ left: -next * track.clientWidth, behavior: 'smooth' });
  }, 5200);
  track.addEventListener('pointerdown', function () { clearInterval(timer); }, { once: true });
})();
</script>`;

function mobileHome() {
  const slides = [
    ['hero.webp', 'چک‌لیست جهیزیه', 'جهیزیه‌تان را یک‌جا بچینید', 'اتاق به اتاق، از چند فروشنده و در یک سبد.', 'jahizieh/', 'شروع فهرست جهیزیه'],
    ['room-living.webp', 'خرید اقساطی', 'سبد را بچینید، قسطی بخرید', 'با بانک تجارت، بانک مهر، دیجی‌پی و تارا.', 'landing-instalments/', 'شرایط خرید اقساطی'],
    ['aris-room.webp', 'آریس', 'فرش را در اتاقتان ببینید', 'قبل از خرید، فرش را روی کف اتاق خودتان امتحان کنید.', 'aris/', 'امتحان آریس'],
  ];
  const shortcuts = [
    ['check', 'چک‌لیست جهیزیه', 'jahizieh/'], ['eye', 'آریس', 'aris/'],
    ['card', 'خرید اقساطی', 'landing-instalments/'], ['tag', 'پیشنهادهای شگفت‌انگیز', 'offers/'],
    ['box', 'پیگیری سفارش', 'track-order/'],
  ];
  const railSec = (title, href, list, note = '') => `<section class="b-mhome__sec">
    <div class="m-sec"><h2>${title}</h2><a href="${url(href)}">مشاهده‌ی همه</a></div>
    <div class="m-rail b-mhome__rail">${list.map(productCard).join('')}</div>
    ${note ? `<p class="b-mhome__note">${note}</p>` : ''}
  </section>`;
  const banners = [
    ['room-kitchen.webp', 'جهیزیه، اتاق به اتاق', 'فهرست آماده‌ی آشپزخانه، پذیرایی و اتاق خواب را تیک بزنید.', 'jahizieh/', 'دیدن چک‌لیست'],
    ['house.webp', 'خرید اقساطی با چهار تأمین‌کننده', 'شرایط هر تأمین‌کننده پیش از پرداخت روشن نشان داده می‌شود.', 'landing-instalments/', 'دیدن شرایط'],
    ['aris-room.webp', 'آریس؛ فرش در اتاق شما', 'از کف اتاق عکس بگیرید و فرش را همان‌جا ببینید.', 'aris/', 'امتحان آریس'],
  ];
  return `<div class="b-m b-mhome">
    <section class="b-slider" aria-label="پیشنهادهای اصلی">
      <div class="b-slider__track" data-b-slider>
        ${slides.map(([im, tag, t, d, href, cta], i) => `<a class="b-slide" href="${url(href)}">
          <img src="${img(im)}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
          <span class="b-slide__tx"><span class="b-slide__tag">${tag}</span>
          <strong>${t}</strong><small>${d}</small>
          <span class="b-slide__cta">${cta}</span></span>
        </a>`).join('')}
      </div>
      <div class="b-slider__dots">${slides.map((_, i) =>
        `<button type="button" data-b-dot aria-label="اسلاید ${fa(i + 1)}" class="${i === 0 ? 'on' : ''}"></button>`).join('')}</div>
    </section>

    <nav class="b-shortcuts" aria-label="میان‌برها">
      ${shortcuts.map(([ic, t, href]) => `<a class="m-shortcut" href="${url(href)}">
        <span class="m-shortcut__ic">${icon(ic)}</span>${t}</a>`).join('')}
    </nav>

    <section class="b-amazing" aria-labelledby="b-amazing-h">
      <div class="b-amazing__head">
        <h2 id="b-amazing-h">${icon('tag')} پیشنهادهای شگفت‌انگیز</h2>
        <div class="countdown b-amazing__cd" data-countdown="14" aria-label="زمان باقی‌مانده‌ی پیشنهادها"></div>
        <a href="${url('offers/')}">همه</a>
      </div>
      <div class="m-rail b-mhome__rail">${discounted.slice(0, 8).map(productCard).join('')}</div>
      <p class="b-amazing__note">قیمت‌ها و تخفیف‌ها در این نسخه نمونه‌اند.</p>
    </section>

    <section class="b-mhome__sec" aria-labelledby="b-cats-h">
      <div class="m-sec"><h2 id="b-cats-h">دسته‌بندی‌ها</h2><a href="${url('category/')}">مشاهده‌ی همه</a></div>
      <div class="b-cat-circles">
        ${CATS.map(c => `<a class="m-shortcut b-cat-circle" href="${url('category/')}">
          <span class="m-shortcut__ic"><img src="${img(c.img)}" alt="" loading="lazy"></span>${c.name}</a>`).join('')}
      </div>
    </section>

    ${railSec('پرفروش‌های جهیزیه', 'bestsellers/', byReviews.slice(0, 8), 'قیمت‌ها و تعداد فروشنده‌ها در این نسخه نمونه‌اند.')}

    <section class="b-mhome__sec" aria-label="خدمت‌های دوسر سود">
      <div class="m-rail m-rail--wide b-banner-rail">
        ${banners.map(([im, t, d, href, cta]) => `<a class="b-banner" href="${url(href)}">
          <img src="${img(im)}" alt="" loading="lazy">
          <span class="b-banner__tx"><strong>${t}</strong><small>${d}</small>
          <span class="b-banner__cta">${cta}</span></span>
        </a>`).join('')}
      </div>
    </section>

    ${railSec('تازه‌ترین کالاها', 'new/', fresh.slice(0, 8))}

    <section class="b-mhome__sec" aria-label="چرا با خیال راحت بخرید">
      <ul class="b-trust-strip">
        <li>${icon('refresh')}<strong>۷ روز مهلت بازگشت</strong><span>پاسخ فروشنده تا ۴۸ ساعت</span></li>
        <li>${icon('truck')}<strong>ارسال رایگان بالای ۵ میلیون</strong><span>زیر آن پس‌کرایه است</span></li>
        <li>${icon('phone')}<strong>پشتیبانی ۲۴ ساعته</strong><span>هر روز هفته کنارتان هستیم</span></li>
        <li>${icon('star')}<strong>امتیاز و بازگشت نقدی</strong><span>۲٪ خرید، تا ۵۰۰ هزار تومان</span></li>
      </ul>
    </section>

    <section class="b-mhome__sec" aria-labelledby="b-rec-h">
      <div class="m-sec"><h2 id="b-rec-h">پیشنهاد دوسر سود برای شما</h2><a href="${url('bestsellers/')}">مشاهده‌ی همه</a></div>
      <p class="rec-sec__sub rec-sec__sub--m">بر اساس آخرین بازدیدهای شما</p>
      ${recGrid([PRODUCTS[8], PRODUCTS[3], PRODUCTS[12], PRODUCTS[0], PRODUCTS[15], PRODUCTS[5], PRODUCTS[1], PRODUCTS[7]])}
    </section>

    <section class="b-mhome__sec b-mhome__end" aria-label="درباره‌ی دوسر سود">
      <a class="b-end-card b-end-card--story" href="${url('about/')}">
        <strong>چرا اسمش «دوسر سود» است؟</strong>
        <span>خانواده‌ای که خانه‌اش را می‌چیند و فروشنده‌ای که کالایش را می‌فروشد، هر دو سود می‌کنند.</span>
        <span class="b-end-card__go">درباره‌ی دوسر سود</span>
      </a>
      <a class="b-end-card" href="${url('sell/')}">
        <strong>فروشنده‌ی کالای خانه هستید؟</strong>
        <span>کالایتان را به خانواده‌های تهران و اصفهان بفروشید.</span>
        <span class="b-end-card__go">ثبت‌نام فروشنده</span>
      </a>
    </section>
  </div>`;
}

function homePage(page) {
  return refPages[''](page)
    .replace('<body class="has-mnav has-mheader">', '<body class="has-mnav has-mheader b-home">')
    .replace('<main id="main">', '<main id="main">' + mobileHome())
    .replace('</body>', HOME_JS + '</body>');
}

const CAT_JS = `<script>
(function () {
  var tabs = [...document.querySelectorAll('[data-cat-tab]')];
  var panels = [...document.querySelectorAll('[data-cat-panel]')];
  if (!tabs.length) return;
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('on', on);
        t.setAttribute('aria-selected', String(on));
      });
      panels.forEach(function (p) { p.hidden = p.dataset.catPanel !== tab.dataset.catTab; });
    });
  });
})();
</script>`;

function mobileCategoryBrowser() {
  const tileImg = (cat, i) => {
    const list = PRODUCTS.filter(p => p.cat === cat.slug);
    return list.length ? list[i % list.length].img : cat.img;
  };
  return `<div class="b-m b-mcat">
    <div class="b-mcat__head"><h1>دسته‌بندی‌ها</h1><span>کالای خانه را دسته به دسته پیدا کنید.</span></div>
    <div class="b-mcat__cols">
      <div class="b-mcat__rail" role="tablist" aria-label="دسته‌های اصلی">
        ${CATS.map((c, i) => `<button type="button" role="tab" class="b-mcat__tab${i === 0 ? ' on' : ''}"
          data-cat-tab="${c.slug}" aria-selected="${i === 0}">
          <img src="${img(c.img)}" alt="" loading="lazy"><span>${c.name}</span></button>`).join('')}
      </div>
      <div class="b-mcat__panels">
        ${CATS.map((c, i) => `<div class="b-mcat__panel" data-cat-panel="${c.slug}" ${i ? 'hidden' : ''}>
          <div class="b-mcat__panel-head"><h2>${c.name}</h2><a href="#b-cat-list">مشاهده‌ی همه</a></div>
          <div class="b-mcat__subs">
            ${c.subs.map((s, j) => `<a class="b-mcat__sub" href="#b-cat-list">
              <img src="${img(tileImg(c, j))}" alt="" loading="lazy"><span>${s}</span></a>`).join('')}
          </div>
          <a class="b-mcat__all" href="#b-cat-list">همه‌ی کالاهای ${c.name}</a>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function categoryPage(page) {
  return refPages['category/'](page)
    .replace('<body class="has-mnav has-mheader">', '<body class="has-mnav has-mheader b-cat">')
    .replace('<main id="main">', '<main id="main">' + mobileCategoryBrowser())
    .replace('<section class="page">', '<section class="page b-page b-archive b-cat-archive" id="b-cat-list">')
    .replace('<div class="row mb" style="gap:8px">', '<div class="row mb b-chips" style="gap:8px">')
    .replace('<div class="archive">', listBar(128) + '<div class="archive">')
    .replace(/(<aside class="filters"[\s\S]*?)(<\/aside>)/, '$1' + filterFoot(16) + '$2')
    .replace('<div class="products" data-archive-grid>', '<div class="products b-grid" data-archive-grid>')
    .replace(/(<nav class="pager"[\s\S]*?<\/nav>)/, '$1' + loadMore)
    .replace('</main>', sortSheet + '</main>')
    .replace('</body>', ARCHIVE_JS + CAT_JS + '</body>');
}

const PRODUCT_JS = `<script>
(function () {
  var track = document.querySelector('[data-b-gallery]');
  if (track) {
    var dots = [...document.querySelectorAll('[data-b-gdot]')];
    var counter = document.querySelector('[data-b-gcount]');
    var fa = function (n) { return Number(n).toLocaleString('fa-IR'); };
    var paint = function () {
      var i = Math.min(track.children.length - 1,
        Math.max(0, Math.round(Math.abs(track.scrollLeft) / track.clientWidth)));
      dots.forEach(function (d, j) { d.classList.toggle('on', i === j); });
      if (counter) counter.textContent = fa(i + 1) + ' از ' + fa(track.children.length);
    };
    track.addEventListener('scroll', function () { requestAnimationFrame(paint); }, { passive: true });
    paint();
  }
  document.querySelectorAll('input[name="b-seller"]').forEach(function (r) {
    r.addEventListener('change', function () {
      var price = document.querySelector('[data-b-bar-price]');
      if (price) price.innerHTML = r.dataset.priceHtml;
      var seller = document.querySelector('[data-b-bar-seller]');
      if (seller) seller.textContent = 'از ' + r.dataset.sellerName;
    });
  });
})();
</script>`;

function mobileProduct() {
  const p = productById('p9');
  const gallery = [p.img, 'aris-room.webp', 'room-sofa-wall.webp', 'room-living.webp'];
  const reviews = [
    ['مریم از تهران', 5, 'رنگ فرش دقیقاً همان چیزی بود که در آریس دیدم. بافتش هم خیلی خوب است و روی کف سر نمی‌خورد.', '۲ هفته پیش'],
    ['علی از اصفهان', 4, 'ارسال پنج روز طول کشید ولی بسته‌بندی و خود فرش عالی بود. برای جهیزیه گرفتیم و راضی هستیم.', '۱ ماه پیش'],
    ['زهرا از تهران', 5, 'با مبل طوسی ما خیلی خوب ست شد. قیمتش هم از مغازه‌های محل کمتر بود.', '۱ ماه پیش'],
  ];
  return `<div class="b-m b-mpdp">
    <section class="b-gallery" aria-label="عکس‌های کالا">
      <div class="b-gallery__track" data-b-gallery>
        ${gallery.map((im, i) => `<div class="b-gallery__slide">
          <img src="${img(im)}" alt="${i === 0 ? p.name : ''}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`).join('')}
      </div>
      <a class="b-gallery__btn b-gallery__back" href="${url('category/')}" aria-label="بازگشت به دسته‌بندی">${icon('back')}</a>
      <div class="b-gallery__tools">
        <button class="b-gallery__btn" type="button" data-fav aria-label="افزودن به علاقه‌مندی‌ها">${icon('heart')}</button>
        <button class="b-gallery__btn" type="button" data-open-modal="modal-share" aria-label="اشتراک‌گذاری">${icon('send')}</button>
      </div>
      <span class="b-gallery__tag">قابل دیدن با آریس</span>
      ${p.off ? `<span class="b-gallery__off">٪${fa(p.off)} تخفیف</span>` : ''}
      <span class="b-gallery__count" data-b-gcount>۱ از ${fa(gallery.length)}</span>
      <div class="b-gallery__dots">${gallery.map((_, i) =>
        `<span data-b-gdot class="${i === 0 ? 'on' : ''}"></span>`).join('')}</div>
    </section>

    <section class="b-mpdp__card">
      <p class="b-mpdp__crumb">برند: <a href="${url('brand/')}">${p.brand}</a> · دسته: <a href="${url('category/')}">فرش ماشینی</a></p>
      <h1>${p.name}</h1>
      <p class="b-mpdp__rate">${stars(p.rating)}<span>${fa(p.rating)} از ${fa(p.reviews)} نظر خریداران</span>
        <span class="b-mpdp__stock">${badge('موجود در انبار فروشندگان', 'ok')}</span></p>
      <div class="b-mpdp__price">
        <span>بهترین قیمت از ${fa(p.offers.length)} فروشنده</span>
        ${p.old ? `<s>${fa(p.old)}</s>` : ''}
        <strong>${toman(p.price)}</strong>
      </div>
      <details class="b-mpdp__desc">
        <summary>توضیحات کالا</summary>
        <p>${p.desc}</p>
      </details>
      <a class="b-mpdp__aris" href="${url('aris/')}">${icon('eye')}
        <span><strong>با آریس ببینید</strong><small>از کف اتاقتان عکس بگیرید و همین فرش را روی آن ببینید.</small></span>
      </a>
    </section>

    <section class="b-mpdp__sec" aria-labelledby="b-offers-h">
      <div class="m-sec"><h2 id="b-offers-h">پیشنهاد فروشنده‌ها</h2></div>
      <div class="b-offers">
        ${p.offers.map((o, i) => { const s = sellerById(o.seller); return `
        <label class="b-offer">
          <input type="radio" name="b-seller" value="${o.price}" ${i === 0 ? 'checked' : ''}
            data-seller-name="${s.name}" data-price-html="${toman(o.price)}">
          <span class="avatar">${s.initial}</span>
          <span class="b-offer__tx">
            <strong>${s.name} ${i === 0 ? badge('بهترین پیشنهاد', 'ok') : ''}</strong>
            <small>${stars(s.rating)} ${fa(s.rating)} از ${fa(s.reviews)} نظر · ${s.city}</small>
            <small>${o.ship} · ${o.warranty}</small>
          </span>
          <span class="b-offer__price"><strong>${toman(o.price)}</strong><small>قابل خرید اقساطی</small></span>
        </label>`; }).join('')}
      </div>
      <p class="b-mpdp__note">قیمت هر فروشنده و شرایط ارسال و گارانتی او را شفاف می‌بینید.
        <a class="link" href="${url('pricing/')}">شیوه‌ی قیمت‌گذاری ما</a> · قیمت‌ها در این نسخه نمونه‌اند.</p>
    </section>

    <section class="b-mpdp__sec" aria-label="شرایط خرید این کالا">
      <div class="m-rows">
        <div class="m-row m-row--plain"><span class="m-row__ic">${icon('truck')}</span>
          <span class="m-row__tx"><strong>ارسال رایگان</strong><small>چون مبلغ سفارش بالای ۵ میلیون تومان است.</small></span></div>
        <div class="m-row m-row--plain"><span class="m-row__ic">${icon('refresh')}</span>
          <span class="m-row__tx"><strong>۷ روز مهلت بازگشت</strong><small>پاسخ فروشنده تا ۴۸ ساعت و بررسی تا ۷۲ ساعت.</small></span></div>
        <div class="m-row m-row--plain"><span class="m-row__ic">${icon('card')}</span>
          <span class="m-row__tx"><strong>قابل خرید اقساطی</strong><small>با بانک تجارت، بانک مهر، دیجی‌پی و تارا.</small></span></div>
        <div class="m-row m-row--plain"><span class="m-row__ic">${icon('star')}</span>
          <span class="m-row__tx"><strong>${fa(215)} امتیاز باشگاه</strong><small>با خرید این کالا می‌گیرید.</small></span></div>
      </div>
    </section>

    <section class="b-mpdp__sec" aria-label="جزئیات کالا">
      ${acc([
        ['مشخصات کالا', `<table class="spec-table"><tbody>
          ${p.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
          <tr><th>برند</th><td>${p.brand}</td></tr>
          <tr><th>کشور سازنده</th><td>ایران</td></tr></tbody></table>`],
        [`نظر خریداران (${fa(p.reviews)})`, reviews.map(([n, r, t, d]) => `<div class="review">
          <div class="review__head"><span class="avatar" style="width:42px;height:42px;font-size:16px">${n[0]}</span>
            <div><strong style="color:var(--navy)">${n}</strong><div class="small muted">${d} · خرید تأییدشده</div></div>
            <span style="margin-right:auto">${stars(r)}</span></div>
          <p class="muted" style="line-height:1.95">${t}</p></div>`).join('')
          + '<button class="btn btn--line mt" type="button" data-demo-toast>نوشتن نظر</button>'],
        ['پرسش و پاسخ', `<div class="review"><p><strong style="color:var(--navy)">پرسش:</strong> این فرش برای اتاق ۱۲ متری مناسب است؟</p>
          <p class="muted mt-s"><strong style="color:var(--navy)">پاسخ فروشنده:</strong> بله، اندازه‌ی ۲ در ۳ برای اتاق ۱۲ متری اندازه‌ی خوبی است. با آریس هم می‌توانید روی کف اتاقتان ببینیدش.</p></div>
          <form data-demo-form data-toast="پرسشتان ثبت شد و پاسخش برایتان پیامک می‌شود." class="mt">
            <div class="field"><label for="b-qa-q">پرسشتان درباره‌ی این کالا</label>
            <textarea class="input" id="b-qa-q" placeholder="مثلاً: رنگ زمینه‌اش دقیقاً سرمه‌ای است یا آبی؟"></textarea></div>
            <button class="btn btn--navy" type="submit">ثبت پرسش</button>
          </form>`],
      ])}
    </section>

    <div class="m-actionbar">
      <div class="m-actionbar__price"><small data-b-bar-seller>از ${sellerById(p.offers[0].seller).name}</small>
        <strong data-b-bar-price>${toman(p.price)}</strong></div>
      <button class="btn btn--primary" type="button" data-add-cart>افزودن به سبد</button>
    </div>
  </div>`;
}

function productPage(page) {
  return refPages['product/'](page)
    .replace('<body class="has-mnav has-mheader">', '<body class="has-mheader b-product">')
    .replace(/<nav class="mnav" data-mnav[\s\S]*?<\/nav>/, '')
    .replace('<main id="main">', '<main id="main">' + mobileProduct())
    .replace('<section class="page">', '<section class="page b-page b-product-page">')
    .replace('</body>', PRODUCT_JS + '</body>');
}

export default {
  '': homePage,
  'category/': categoryPage,
  'product/': productPage,
  'brand/': brand,
  'brands/': brands,
  'shops/': shops,
  'shop/': shop,
  'search/': search,
  'offers/': offers,
  'discounts/': discounts,
  'bestsellers/': bestsellers,
  'new/': freshPage,
  'aris/': aris,
  'jahizieh/': jahizieh,
  'cart/': cart,
  'checkout/': checkout,
  'payment-success/': () => paymentResult('success'),
  'payment-failed/': () => paymentResult('failed'),
  'payment-pending/': () => paymentResult('pending'),
  'login/': login,
  'forgot-password/': forgotPassword,
  'track-order/': trackOrder,
  'gift-card/': giftCard,
  'delivery-subscription/': deliverySubscription,
  'blog/': blog,
  'blog/category/': () => blogArchive('category'),
  'blog/tag/': () => blogArchive('tag'),
  'blog/post/': blogPost,
  'campaign/': campaign,
  'landing-jahizieh/': landingJahizieh,
  'landing-instalments/': landingInstalments,
  'landing-aris/': landingAris,
};
