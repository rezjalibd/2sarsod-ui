// پنل فروشنده‌ی دوسر سود: ثبت‌نام و احراز، داشبورد، کالا، سفارش، مالی و رشد
// فروشنده‌ی نمونه: فروشگاه خانه‌ی سبز، تهران. همه‌ی عددها داده‌ی نمونه‌ی همین فروشگاه‌اند.
import { panelShell, bareShell, subhead, sheet, url, img, icon, badge, statCard, stars, root, ASSET_V } from '../lib.mjs';
import { CATS, PRODUCTS, SELLERS, fa, toman, productById, catBySlug } from '../data.mjs';

const SHOP = SELLERS[0];
const pct = n => '٪' + fa(n);
const faCode = s => String(s).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const panelCss = () => `\n<link rel="stylesheet" href="${root()}assets/css/panel.css?v=${ASSET_V}">`;
const COLS = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr));gap:20px;align-items:start';
const COLS3 = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(250px,100%),1fr));gap:20px;align-items:start';


/* اصلاح‌های چیدمان همین بخش: تیک فرم، سرریز موبایل و نوار ابزار */
const FIX = `<style>
.grid>*,[style*="auto-fit"]>*{min-width:0}
.card{min-width:0}.tbl-wrap{max-width:100%}
.field label.check{display:flex}.check .box{display:block}
.stepper{flex-wrap:wrap;row-gap:14px}.stepper li{flex:none}.stepper li.on .dot-n{display:grid}.stepper .bar-l{flex:1 1 24px;min-width:12px}
.seg{max-width:100%;overflow-x:auto}.seg a{white-space:nowrap}
.toolbar>*{min-width:0;max-width:100%}
.toolbar>select.input{width:auto;flex:0 1 230px}
.toolbar .panel__search{flex:0 1 330px;background:#fff;border:1px solid var(--line)}
.tbl td .link{white-space:nowrap}
.panel__body{overflow-x:clip}body{overflow-x:clip}
@media (max-width:820px){
  .panel__user div{display:none}
  .panel__top{gap:10px;padding:0 14px}.panel__top h1{font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .stat{padding:16px}.stat strong{font-size:20px}
  .toolbar>select.input{flex:1 1 150px}
}
</style>`;

/* کمیسیون هر دسته (در بازه‌ی ۵ تا ۲۵ درصد) */
const COMMISSION = { appliances: 8, furniture: 12, carpet: 10, kitchen: 15, bedroom: 14, lighting: 16, tv: 7, small: 12 };

/* کالاهای فروشگاه خانه‌ی سبز: [شناسه‌ی کالا، موجودی، وضعیت، فروش ۳۰ روز، بازدید ۳۰ روز] */
const SHOP_PRODUCTS = [
  ['p11', 42, 'منتشرشده', 86, 2140], ['p14', 120, 'منتشرشده', 154, 3260],
  ['p1', 6, 'منتشرشده', 9, 1180], ['p2', 11, 'منتشرشده', 14, 1640],
  ['p3', 23, 'منتشرشده', 21, 920], ['p9', 4, 'منتشرشده', 7, 760],
  ['p13', 5, 'منتشرشده', 8, 1490], ['p15', 3, 'منتشرشده', 5, 840],
  ['p8', 18, 'منتشرشده', 19, 1120], ['p20', 2, 'منتشرشده', 47, 1980],
  ['p4', 7, 'منتشرشده', 6, 690], ['p6', 9, 'در انتظار بررسی', 0, 0],
  ['p12', 0, 'ناموجود', 11, 540], ['p16', 4, 'نیازمند اصلاح', 3, 410],
  ['p19', 8, 'منتشرشده', 10, 1030],
].map(([id, stock, status, sales, views], i) => {
  const p = productById(id);
  const offer = p.offers.find(o => o.seller === 's1');
  return { ...p, price: offer.price, ship: offer.ship, warranty: offer.warranty,
    stock, status, sales, views, sku: 'KS-' + fa(1000 + i * 7 + 14), rate: COMMISSION[p.cat] };
});
const sp = id => SHOP_PRODUCTS.find(p => p.id === id);
const statusKind = s => ({ 'منتشرشده': 'ok', 'تحویل‌شده': 'ok', 'تأییدشده': 'ok', 'واریزشده': 'ok', 'فعال': 'ok', 'پاسخ‌داده‌شده': 'ok',
  'تازه': 'orange', 'در انتظار بررسی': 'warn', 'در حال آماده‌سازی': 'info', 'آماده‌ی ارسال': 'warn', 'در حال ارسال': 'info',
  'در حال بررسی': 'info', 'ثبت‌شده': 'warn', 'نیازمند اصلاح': 'err', 'ناموجود': 'err', 'لغوشده': '', 'بسته‌شده': '' }[s] || '');
const stBadge = s => badge(s, statusKind(s));

/* سفارش‌های فروشگاه */
const ORDERS_S = [
  { id: 'DS-10521', date: '۲۱ آذر ۱۴۰۵', buyer: 'سارا محمدی', city: 'تهران', items: [['p11', 1], ['p14', 2]], pay: 'قسطی، بانک تجارت', status: 'تازه', due: 'تأیید تا امروز ساعت ۱۸' },
  { id: 'DS-10520', date: '۲۱ آذر ۱۴۰۵', buyer: 'امیر رضایی', city: 'تهران', items: [['p2', 1]], pay: 'نقدی', status: 'تازه', due: 'تأیید تا امروز ساعت ۲۰' },
  { id: 'DS-10519', date: '۲۱ آذر ۱۴۰۵', buyer: 'لیلا محمدی', city: 'اصفهان', items: [['p14', 1], ['p20', 1]], pay: 'نقدی', status: 'تازه', due: 'تأیید تا فردا ساعت ۹' },
  { id: 'DS-10517', date: '۲۰ آذر ۱۴۰۵', buyer: 'کیان احمدی', city: 'تهران', items: [['p3', 1]], pay: 'قسطی، تارا', status: 'تازه', due: 'تأیید تا امروز ساعت ۲۱' },
  { id: 'DS-10516', date: '۲۰ آذر ۱۴۰۵', buyer: 'سحر کریمی', city: 'تهران', items: [['p8', 1]], pay: 'نقدی', status: 'تازه', due: 'تأیید تا فردا ساعت ۹' },
  { id: 'DS-10514', date: '۲۰ آذر ۱۴۰۵', buyer: 'پارسا رضایی', city: 'اصفهان', items: [['p11', 2]], pay: 'نقدی', status: 'در حال آماده‌سازی', due: 'ارسال تا ۲۳ آذر' },
  { id: 'DS-10513', date: '۱۹ آذر ۱۴۰۵', buyer: 'مهدی حسینی', city: 'تهران', items: [['p15', 1]], pay: 'قسطی، بانک تجارت', status: 'در حال آماده‌سازی', due: 'ارسال تا ۲۲ آذر' },
  { id: 'DS-10512', date: '۱۹ آذر ۱۴۰۵', buyer: 'الهام صادقی', city: 'تهران', items: [['p14', 3]], pay: 'نقدی', status: 'آماده‌ی ارسال', due: 'تحویل به پیک امروز' },
  { id: 'DS-10510', date: '۱۹ آذر ۱۴۰۵', buyer: 'امید موسوی', city: 'اصفهان', items: [['p19', 1]], pay: 'قسطی، بانک مهر', status: 'آماده‌ی ارسال', due: 'تحویل به باربری فردا' },
  { id: 'DS-10518', date: '۲۰ آذر ۱۴۰۵', buyer: 'مریم احمدی', city: 'اصفهان', items: [['p4', 1]], pay: 'قسطی، دیجی‌پی', status: 'در حال آماده‌سازی', due: 'ارسال تا ۲۴ آذر' },
  { id: 'DS-10515', date: '۲۰ آذر ۱۴۰۵', buyer: 'علی کریمی', city: 'تهران', items: [['p20', 1], ['p11', 1]], pay: 'نقدی', status: 'آماده‌ی ارسال', due: 'تحویل به پیک امروز' },
  { id: 'DS-10511', date: '۱۹ آذر ۱۴۰۵', buyer: 'زهرا حسینی', city: 'تهران', items: [['p9', 1]], pay: 'قسطی، تارا', status: 'در حال ارسال', due: 'کد رهگیری ثبت شده' },
  { id: 'DS-10507', date: '۱۸ آذر ۱۴۰۵', buyer: 'رضا موسوی', city: 'اصفهان', items: [['p1', 1]], pay: 'قسطی، بانک مهر', status: 'تحویل‌شده', due: 'تحویل در ۲۰ آذر' },
  { id: 'DS-10502', date: '۱۷ آذر ۱۴۰۵', buyer: 'نگار صادقی', city: 'تهران', items: [['p14', 1]], pay: 'نقدی', status: 'تحویل‌شده', due: 'تحویل در ۱۹ آذر' },
  { id: 'DS-10498', date: '۱۶ آذر ۱۴۰۵', buyer: 'حسین نجفی', city: 'تهران', items: [['p13', 1]], pay: 'نقدی', status: 'لغوشده', due: 'لغو به درخواست خریدار' },
];
const orderTotal = o => o.items.reduce((s, [id, q]) => s + sp(id).price * q, 0);
const orderItemsText = o => o.items.map(([id, q]) => sp(id).name.split('،')[0] + (q > 1 ? ' × ' + fa(q) : '')).join('، ');

/* ===== کمک‌سازهای مشترک همین فایل =====
   کلاس‌های seller-* فقط برای محدود کردن استایل موبایل همین گروه‌اند و در دسکتاپ اثری ندارند.
   نشانه‌گذاری فقط‌موبایل با seller-monly در دسکتاپ پنهان است (mobile-seller.css). */
const sampleNote = `<p class="small muted mt" style="line-height:1.9">این نسخه برای بررسی طراحی است و داده‌های آن نمونه‌اند.</p>`;
const P = (active, title, body, opts = {}) => panelShell({ kind: 'seller', active, title, nav: opts.nav !== false,
  body: FIX + `<div class="seller-page${opts.cls ? ' ' + opts.cls : ''}">${body}${sampleNote}</div>` });
const B = (title, body, cls = 'seller-bare') => bareShell({ title, extraCss: panelCss(),
  body: `<div class="${cls}">${body}${cls === 'seller-print' ? '' : sampleNote}</div>` });
const intro = (sub, actions = '') => `<div class="row row--between mb seller-intro" style="align-items:flex-start">
  <p class="muted" style="max-width:46em;line-height:1.95">${sub}</p>
  ${actions ? `<div class="row seller-intro__actions">${actions}</div>` : ''}</div>`;
const card = (title, body, action = '', sub = '') => `<section class="card seller-card">
  <div class="row row--between seller-card__head" style="align-items:flex-start;margin-bottom:16px">
    <div><h2 style="font-size:18px">${title}</h2>${sub ? `<p class="small muted mt-s">${sub}</p>` : ''}</div>${action}</div>
  ${body}</section>`;
const tbl = (heads, rows, cls = '') => `<div class="tbl-wrap seller-tbl-wrap${cls ? ' ' + cls : ''}"><table class="tbl">
  <thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.join('')}</tbody></table></div>`;
const mOnly = (html, cls = '') => `<div class="seller-monly${cls ? ' ' + cls : ''}">${html}</div>`;
/* کارت فهرستی موبایل: جای جدول پهن در فهرست‌های اصلی، با همان داده‌ی نمونه‌ی جدول */
const mListCard = ({ title, sub = '', badgeHtml = '', meta = [], actions = '', imgSrc = '' }) => `<article class="seller-lcard">
  <div class="seller-lcard__top">
    ${imgSrc ? `<img class="seller-lcard__img" src="${imgSrc}" alt="">` : ''}
    <div class="seller-lcard__tx"><strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}</div>
    ${badgeHtml}
  </div>
  ${meta.length ? `<dl class="seller-lcard__meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
  ${actions ? `<div class="seller-lcard__actions">${actions}</div>` : ''}
</article>`;
const orderCardM = o => mListCard({
  title: `سفارش ${faCode(o.id)}`,
  sub: `${o.buyer}، ${o.city} · ${o.date}`,
  badgeHtml: stBadge(o.status),
  imgSrc: img(sp(o.items[0][0]).img),
  meta: [['قلم‌ها', orderItemsText(o)], ['مبلغ سفارش', toman(orderTotal(o))],
    ['پرداخت', o.pay], ['مهلت', o.due]],
  actions: `${o.status === 'تازه'
      ? `<button class="btn btn--primary" type="button" data-demo-toast="سفارش ${faCode(o.id)} تأیید شد و آماده‌سازی آن شروع شد.">تأیید سفارش</button>`
      : o.status === 'آماده‌ی ارسال'
        ? `<a class="btn btn--primary" href="${url('seller/shipping-label/')}">${icon('print')} چاپ برچسب</a>`
        : `<a class="btn btn--line" href="${url('seller/invoice-print/')}">${icon('print')} فاکتور</a>`}
    <a class="btn btn--line" href="${url('seller/order/')}">جزئیات سفارش</a>`,
});
const productCardM = p => mListCard({
  title: p.name,
  sub: `${catBySlug(p.cat).name} · شناسه‌ی داخلی: ${p.sku}`,
  badgeHtml: stBadge(p.status),
  imgSrc: img(p.img),
  meta: [['قیمت شما', toman(p.price)],
    ['موجودی', p.stock === 0 ? badge('ناموجود', 'err') : p.stock <= 4 ? badge(fa(p.stock) + ' عدد، کم', 'warn') : fa(p.stock) + ' عدد'],
    ['فروش ۳۰ روز', fa(p.sales) + ' عدد'], ['بازدید ۳۰ روز', fa(p.views)]],
  actions: `<a class="btn btn--primary" href="${url('seller/product-edit/')}">${icon('edit')} ویرایش کالا</a>
    <a class="btn btn--line" href="${url('seller/pricing-stock/')}">قیمت و موجودی</a>
    <a class="btn btn--line" href="${url('product/')}" aria-label="دیدن کالا در سایت">${icon('eye')}</a>`,
});
/* باتم‌شیت فیلتر موبایل؛ گزینه‌ها به همان صفحه برمی‌گردند، مانند فیلترهای نمونه‌ی پنل */
const filterSheet = (id, title, groups) => sheet({ id, title,
  body: groups.map(([label, options, current]) => `<p class="seller-sheet__label">${label}</p>
    <div class="m-rows">${options.map((o, i) => `<button class="m-row${i === current ? ' on' : ''}" type="button" data-close-sheet data-demo-toast="فیلتر «${o}» روی فهرست اعمال شد.">
      <span class="m-row__tx"><strong>${o}</strong></span>${i === current ? badge('انتخاب‌شده', 'ok') : ''}</button>`).join('')}</div>`).join(''),
  foot: `<button class="btn btn--primary btn--block" type="button" data-close-sheet>دیدن نتیجه‌ها</button>` });
/* نوار اقدام ثابت موبایل؛ داخل فرم بگذارید تا دکمه‌اش همان فرم را بفرستد */
const actionBar = (label, value, buttons) => `<div class="m-actionbar seller-actionbar">
  <div class="m-actionbar__price"><small>${label}</small><strong>${value}</strong></div>${buttons}</div>`;
const thumbCell = (p, sub = '') => `<div class="row" style="flex-wrap:nowrap;min-width:220px">
  <img class="thumb" src="${img(p.img)}" alt="">
  <div><strong style="color:var(--navy);display:block;line-height:1.7">${p.name}</strong>
  <span class="small muted">${sub || ('شناسه‌ی داخلی: ' + p.sku)}</span></div></div>`;
const field = (label, control, hint = '') => `<div class="field seller-field"><label>${label}</label>${control}${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
const inp = (value = '', ph = '', extra = '') => `<input class="input" value="${value}" placeholder="${ph}" ${extra}>`;
const sel = (options, current = 0, cls = '') => `<select class="input${cls ? ' ' + cls : ''}">${options.map((o, i) => `<option${i === current ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
const check = (label, on = false, radio = false, name = '') => `<label class="check${radio ? ' radio' : ''}"><input type="${radio ? 'radio' : 'checkbox'}"${name ? ` name="${name}"` : ''}${on ? ' checked' : ''}><span class="box"></span>${label}</label>`;
const switchRow = (title, sub, on = true) => `<div class="row row--between seller-switch" style="padding:13px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap">
  <div><strong style="color:var(--navy);display:block;font-size:14.5px">${title}</strong><span class="small muted">${sub}</span></div>
  <label class="switch"><input type="checkbox"${on ? ' checked' : ''} aria-label="${title}"><span class="tr"></span></label></div>`;
const alertBox = (kind, html) => `<div class="alert alert--${kind}"><span>${html}</span></div>`;
const chart = (data, hot = -1) => {
  const max = Math.max(...data.map(d => d[1]));
  return `<div class="chart">${data.map(([label, v], i) => `<div class="col${i === hot ? ' hot' : ''}">
    <div class="bar-v" style="height:${Math.round(v / max * 100)}%"><i style="height:100%"></i></div><span>${label}</span></div>`).join('')}</div>`;
};
const donutLegend = (center, items) => `<div class="donut"><i>${center}</i></div>
  <ul class="legend">${items.map(([t, v, c]) => `<li><span class="sw" style="background:${c}"></span>${t}<b>${pct(v)}</b></li>`).join('')}</ul>`;
const CATS_LEGEND = [['لوازم خانگی بزرگ', 46, 'var(--navy)'], ['مبلمان و فرش', 28, 'var(--steel)'], ['آشپزخانه و ظروف', 14, 'var(--orange)'], ['بقیه‌ی دسته‌ها', 12, '#D8DEE6']];
const progressRow = (label, value, note = '', orange = false) => `<div style="padding:10px 0;border-bottom:1px solid var(--line)">
  <div class="row row--between"><span style="font-size:14px">${label}</span><strong class="num">${pct(value)}</strong></div>
  <div class="progress mt-s"><i class="${orange ? 'orange' : ''}" style="width:${value}%"></i></div>
  ${note ? `<p class="small muted mt-s">${note}</p>` : ''}</div>`;
const stepper = (steps, current) => `<ol class="stepper">${steps.map((s, i) => `
  ${i ? '<li class="bar-l" aria-hidden="true"></li>' : ''}
  <li class="${i < current ? 'done' : i === current ? 'on' : ''}"><span class="dot-n">${i < current ? '✓' : fa(i + 1)}</span><span>${s}</span></li>`).join('')}</ol>`;
const timeline = items => `<ol class="timeline">${items.map(([state, title, sub]) =>
  `<li class="${state}"><strong>${title}</strong><span>${sub}</span></li>`).join('')}</ol>`;
const modal = (id, title, body) => `<div class="modal" id="${id}" role="dialog" aria-modal="true" aria-label="${title}">
  <div class="modal__box"><button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
  <h2 style="font-size:20px;margin-bottom:16px">${title}</h2>${body}</div></div>`;
const toolbar = (ph, extra = '') => `<div class="toolbar seller-toolbar">
  <label class="panel__search" style="display:flex;width:min(320px,100%)">${icon('search')}<input type="search" placeholder="${ph}" aria-label="${ph}"></label>
  ${extra}<span class="spacer"></span></div>`;
const seg = (items, current, path) => `<nav class="seg" aria-label="بازه">${items.map((t, i) =>
  `<a href="${url(path)}" class="${i === current ? 'on' : ''}">${t}</a>`).join('')}</nav>`;
const uploadBox = (title, sub) => `<div class="upload seller-upload" role="button" tabindex="0" data-demo-toast="در نسخه‌ی بررسی طراحی، فایل نمونه بارگذاری می‌شود.">
  ${icon('upload')}<strong>${title}</strong><p>${sub}</p></div>`;
const bareTop = (step = '') => FIX + `<header class="seller-baretop" style="background:#fff;border-bottom:1px solid var(--line)">
  <div class="wrap row row--between seller-baretop__in" style="min-height:72px">
    <a class="brand" href="${url('')}"><img src="${root()}assets/logo/2sarsoud-logo.svg" alt="" width="92" height="35">
    <span class="brand__name">دوسر سود</span></a>
    <span class="muted small seller-baretop__step">${step}</span>
    <a class="btn btn--line seller-baretop__guide" href="${url('sell/')}">راهنمای فروشنده شدن</a>
  </div></header>`;
const moneyLine = (label, value, total = false) => `<div class="price-line${total ? ' total' : ''}"><span>${label}</span><span>${value}</span></div>`;

/* ===== بیرون پنل: ثبت‌نام، احراز، وضعیت، قرارداد ===== */
function register() {
  const body = `${bareTop('ثبت‌نام فروشنده')}
  <section class="page"><div class="wrap">
    <div class="page__head"><h1>به جمع فروشندگان دوسر سود خوش آمدید</h1>
      <p class="page__sub">ثبت‌نام را مرحله‌ای انجام می‌دهید و هر مرحله خودکار ذخیره می‌شود. اگر خواستید، می‌توانید کار را نیمه‌کاره بگذارید و بعد با همان شماره‌ی موبایل از همین‌جا ادامه دهید.</p></div>
    ${stepper(['اطلاعات فروشگاه', 'صاحب کسب‌وکار', 'حساب بانکی', 'مدارک و قرارداد'], 0)}
    <form data-demo-form data-toast="اطلاعات فروشگاهتان ذخیره شد." data-goto="${url('seller/verification/')}">
    <div style="${COLS}">
      <div style="display:grid;gap:20px">
        ${card('۱. اطلاعات فروشگاه', `
          <div class="grid grid--2">
            ${field('نام فروشگاه', inp('فروشگاه خانه‌ی سبز'), 'این نام آزاد است و نشانی فروشگاهتان با همین نام ساخته می‌شود.')}
            ${field('نوع حساب', `<div class="row" style="padding-top:8px">${check('شخص حقیقی', true, true, 'kind')}${check('شرکت حقوقی', false, true, 'kind')}</div>`)}
            ${field('نوع همکاری', sel(['فروشنده‌ی منطقه‌ای', 'برند', 'تولیدکننده', 'تأمین‌کننده']))}
            ${field('شهر محل فعالیت', sel(['تهران', 'اصفهان']))}
          </div>
          ${field('دسته‌های کالایی که می‌فروشید', `<div class="row" style="gap:6px 22px">${CATS.map((c, i) => check(c.name, [0, 2, 3, 4].includes(i))).join('')}</div>`,
            'برای دسته‌هایی که مجوز ویژه می‌خواهند، در مرحله‌ی مدارک از شما مجوز همان دسته را می‌خواهیم.')}
          <div class="grid grid--2">
            ${field('تعداد تقریبی کالاها', sel(['۵۰ تا ۲۰۰ کالا', 'کمتر از ۵۰ کالا', '۲۰۰ تا ۱۰۰۰ کالا', 'بیشتر از ۱۰۰۰ کالا']))}
            ${field('روش فروش تا امروز', sel(['فروشگاه حضوری و سایت شخصی', 'فقط فروشگاه حضوری', 'بازارگاه دیگر', 'تازه شروع می‌کنم']))}
          </div>
          ${field('نشانی محل فعالیت و انبار', inp('تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴'))}
          <div class="grid grid--2">
            ${field('کد پستی ۱۰ رقمی', inp('۱۹۶۹۸۵۴۳۲۱', '', 'inputmode="numeric"'))}
            ${field('کد معرف (اگر دارید)', inp('', 'مثلاً کد نماینده‌ی شهرتان'))}
          </div>`)}
        ${card('۲. صاحب کسب‌وکار', `
          <div class="grid grid--2">
            ${field('نام و نام خانوادگی مسئول فروشگاه', inp('رضا احمدی'))}
            ${field('کد ملی', inp('۰۰۱۲۳۴۵۶۷۸', '', 'inputmode="numeric"'), 'برای هر کد ملی یک پنل ساخته می‌شود.')}
            ${field('شماره‌ی موبایل به نام خودتان', inp('۰۹۱۲ ۳۴۵ ۶۷۸۹', '', 'inputmode="tel"'), 'کد ورود و خبرهای مهم به همین شماره پیامک می‌شود.')}
            ${field('ایمیل', inp('shop@example.ir', '', 'dir="ltr" style="text-align:left"'))}
          </div>
          ${alertBox('info', 'شماره‌ی موبایل باید به نام خودتان باشد و با کد ملی‌تان هم‌خوانی داشته باشد تا احراز هویتتان سریع و راحت انجام شود.')}`)}
        ${card('۳. حساب بانکی برای تسویه', `
          <div class="grid grid--2">
            ${field('شماره‌ی شبا', inp('IR۱۲ ۰۵۴۰ ۲۱۰۰ ۰۰۱۲ ۳۴۵۶ ۷۸۹۰ ۱', '', 'dir="ltr" style="text-align:left"'), 'پول فروش فقط به حسابی واریز می‌شود که به نام خودتان یا شرکتتان است.')}
            ${field('نام صاحب حساب', inp('رضا احمدی'))}
            ${field('بانک', sel(['بانک تجارت', 'بانک مهر', 'بانک ملی', 'بانک ملت', 'بانک دیگر']))}
            ${field('وضعیت مالیات بر ارزش افزوده', sel(['مشمول هستم و گواهی دارم', 'مشمول نیستم']))}
          </div>
          <div class="row row--between mt">
            <span class="small muted">با ادامه، <a class="link" href="${url('terms-seller/')}">قوانین فروشندگان</a> را می‌پذیرید.</span>
            <button class="btn btn--primary seller-deskonly-btn" type="submit">ذخیره و ادامه به بارگذاری مدارک</button>
          </div>`)}
      </div>
      <div style="display:grid;gap:20px">
        ${card('همکاری با دوسر سود چطور است؟', `
          <dl class="kv" style="grid-template-columns:130px 1fr">
            <dt>کمیسیون</dt><dd>۵ تا ۲۵٪ بر اساس دسته‌ی کالا</dd>
            <dt>ثبت‌نام</dt><dd>رایگان، بدون هزینه‌ی ماهانه‌ی ثابت</dd>
            <dt>تسویه</dt><dd>طبق قرارداد همکاری، به شبای ثبت‌شده‌ی شما</dd>
            <dt>خرید قسطی</dt><dd>با بانک تجارت، بانک مهر، دیجی‌پی و تارا</dd>
            <dt>پشتیبانی</dt><dd>شبانه‌روزی، همه‌ی روزهای هفته</dd>
          </dl>
          <p class="small muted mt-s" style="line-height:1.9">در خرید قسطی، اعتبار خریدار با تأمین‌کننده‌ی اعتبار است و شما درگیر قسط‌های او نیستید. سفارش قسطی در پنلتان مانند سفارش نقدی دیده می‌شود.</p>`)}
        ${card('مرحله‌های بعدی', timeline([
          ['done', 'ثبت اطلاعات فروشگاه', 'همین صفحه'],
          ['', 'بارگذاری مدارک و احراز هویت', 'کارت ملی، مدرک محل فعالیت و مجوز دسته‌ها'],
          ['', 'بررسی مدارک', 'وضعیت بررسی را در پنل می‌بینید و با پیامک خبرتان می‌کنیم'],
          ['', 'خواندن و پذیرش قرارداد همکاری', 'پیش از فعال شدن فروش'],
          ['', 'فعال شدن فروشگاه', 'از آن لحظه کالا منتشر می‌کنید و سفارش می‌گیرید'],
        ]))}
        ${alertBox('ok', 'تا پیش از تأیید مدارک هم می‌توانید وارد پنل شوید، آموزش ببینید و پیش‌نویس کالاهایتان را آماده کنید.')}
      </div>
    </div>
    ${actionBar('مرحله‌ی ثبت‌نام', 'اطلاعات فروشگاه',
      `<button class="btn btn--primary" type="submit">ذخیره و ادامه به مدارک</button>`)}
    </form>
  </div></section>`;
  return B('ثبت‌نام فروشنده', body);
}

function verification() {
  const docs = [
    ['تصویر کارت ملی صاحب کسب‌وکار', 'بارگذاری شده', 'ok', 'کارت ملی.jpg · خوانا و کامل'],
    ['مدرک محل فعالیت (جواز کسب یا اجاره‌نامه)', 'بارگذاری شده', 'ok', 'جواز کسب.pdf'],
    ['گواهی مالیات بر ارزش افزوده', 'بارگذاری شده', 'ok', 'گواهی ارزش افزوده.pdf'],
    ['مجوز فروش لوازم خانگی برقی', 'در انتظار بارگذاری', 'warn', 'برای فروش دسته‌ی لوازم خانگی بزرگ لازم است'],
    ['نمایندگی یا مجوز فروش برندها', 'اختیاری', '', 'اگر کالای برنددار می‌فروشید، مجوزش را این‌جا بگذارید'],
  ];
  const body = `${bareTop('احراز هویت و مدارک')}
  <section class="page"><div class="wrap">
    <div class="page__head"><h1>احراز هویت و بارگذاری مدارک</h1>
      <p class="page__sub">مدارک فروشگاه خانه‌ی سبز را این‌جا بارگذاری کنید. هر مدرک را پیش از فرستادن می‌توانید ببینید و اگر خواستید، جایگزینش کنید.</p></div>
    ${stepper(['اطلاعات فروشگاه', 'صاحب کسب‌وکار', 'حساب بانکی', 'مدارک و قرارداد'], 3)}
    <div style="${COLS}">
      <div style="display:grid;gap:20px">
        ${card('مدارک شما', docs.map(([t, s, k, sub]) => `
          <div class="row row--between seller-docrow" style="padding:16px 0;border-bottom:1px solid var(--line);align-items:flex-start">
            <div style="flex:1;min-width:220px"><strong style="color:var(--navy);display:block">${t}</strong>
              <span class="small muted">${sub}</span></div>
            ${badge(s, k)}
            <button class="btn btn--line" type="button" data-demo-toast="پیش‌نمایش مدرک در نسخه‌ی بررسی طراحی نمونه است.">${s === 'بارگذاری شده' ? 'دیدن و جایگزینی' : 'بارگذاری'}</button>
          </div>`).join('') + `
          <div class="mt">${uploadBox('مدرک تازه را این‌جا رها کنید یا انتخاب کنید', 'قالب JPG یا PDF، خوانا و کامل، با حجم اعلام‌شده در فرم. قالب یا حجم نامناسب همان لحظه به شما گفته می‌شود.')}</div>`)}
        ${card('برندهایی که می‌فروشید', `
          <p class="muted" style="line-height:1.95">برند و نمایندگی یا مجوز فروش خودتان را ثبت کنید تا اصالت کالا و گارانتی آن برای خریدار روشن باشد.</p>
          <div class="row mt-s">${['اسنوا', 'دوو', 'خانه‌ی سبز', 'فرش مشهد'].map(b => `<span class="chip on">${b}</span>`).join('')}
            <button class="chip" type="button" data-demo-toast="افزودن برند در نسخه‌ی بررسی طراحی نمونه است.">+ افزودن برند</button></div>`)}
      </div>
      <div style="display:grid;gap:20px">
        ${card('پیشرفت احراز هویت', `
          <div class="row row--between"><span>مدارک بارگذاری‌شده</span><strong class="num">۳ از ۵</strong></div>
          <div class="progress mt-s"><i style="width:60%"></i></div>
          <p class="small muted mt-s" style="line-height:1.9">مجوز فروش لوازم خانگی برقی مانده است. هر وقت آماده شد بارگذاری کنید؛ بقیه‌ی اطلاعاتتان سر جایش می‌ماند.</p>
          <form data-demo-form data-toast="مدارکتان برای بررسی فرستاده شد." data-goto="${url('seller/verification-status/')}" class="mt">
            <button class="btn btn--primary btn--block seller-deskonly-btn" type="submit">فرستادن مدارک برای بررسی</button>
            ${actionBar('مدارک بارگذاری‌شده', '۳ از ۵',
              `<button class="btn btn--primary" type="submit">فرستادن برای بررسی</button>`)}
          </form>
          <a class="btn btn--line btn--block mt-s" href="${url('seller/register/')}">بازگشت به اطلاعات فروشگاه</a>`)}
        ${alertBox('info', '<strong>شبای شما</strong> هنگام ثبت با نام صاحب حساب تطابق داده می‌شود. تغییر شبا در آینده هم با احراز دوباره انجام می‌شود تا پولتان همیشه به حساب درست برود.')}
        ${card('راهنمای عکس مدرک', `<ul class="small muted" style="display:grid;gap:9px;line-height:1.9">
          <li>همه‌ی گوشه‌های مدرک در عکس دیده شود.</li>
          <li>نوشته‌ها خوانا باشد و نور روی آن نیفتاده باشد.</li>
          <li>عکس را از اصل مدرک بگیرید.</li></ul>`)}
      </div>
    </div>
  </div></section>`;
  return B('احراز هویت و مدارک', body);
}

function verificationStatus() {
  const docRows = [
    ['تصویر کارت ملی', 'تأییدشده', 'خوانا و کامل است.'],
    ['جواز کسب', 'تأییدشده', 'با نشانی ثبت‌شده هم‌خوان است.'],
    ['گواهی مالیات بر ارزش افزوده', 'در حال بررسی', 'نتیجه‌اش با پیامک خبر داده می‌شود.'],
    ['مجوز فروش لوازم خانگی برقی', 'نیازمند اصلاح', 'عکس کمی تار است؛ یک عکس روشن‌تر بارگذاری کنید.'],
    ['شماره‌ی شبا', 'تأییدشده', 'به نام صاحب کسب‌وکار است.'],
  ];
  const body = `${bareTop('وضعیت بررسی مدارک')}
  <section class="page"><div class="wrap">
    <div class="page__head"><h1>وضعیت بررسی مدارک شما</h1>
      <p class="page__sub">درخواست فروشگاه خانه‌ی سبز با کد پیگیری <strong class="num">SL-۲۴۸۱</strong> در حال بررسی است. هر تغییر وضعیت با پیامک و اعلان پنل به شما خبر داده می‌شود.</p></div>
    <div style="${COLS}">
      <div style="display:grid;gap:20px">
        ${card('مرحله‌های درخواست', timeline([
          ['done', 'درخواست دریافت شد', '۱۸ آذر ۱۴۰۵ · کد پیگیری SL-۲۴۸۱ برایتان پیامک شد'],
          ['done', 'اطلاعات فروشگاه و صاحب کسب‌وکار کامل شد', '۱۸ آذر ۱۴۰۵'],
          ['now', 'بررسی مدارک', 'هم‌اکنون در این مرحله هستید'],
          ['', 'خواندن و پذیرش قرارداد همکاری', 'پس از تأیید مدارک'],
          ['', 'فعال شدن فروشگاه', 'از آن لحظه می‌توانید کالا منتشر کنید و سفارش بگیرید'],
        ]))}
        ${card('وضعیت هر مدرک', tbl(['مدرک', 'وضعیت', 'توضیح'],
          docRows.map(([a, b, c]) => `<tr><td><strong style="color:var(--navy)">${a}</strong></td><td>${stBadge(b)}</td><td class="muted">${c}</td></tr>`), 'seller-deskonly')
          + mOnly(`<div class="seller-cards">${docRows.map(([a, b, c]) => mListCard({
              title: a, badgeHtml: stBadge(b), meta: [['توضیح', c]] })).join('')}</div>`))}
      </div>
      <div style="display:grid;gap:20px">
        ${card('بارگذاری دوباره‌ی مجوز دسته', `
          <p class="muted" style="line-height:1.95">فقط همین یک مدرک را دوباره بفرستید؛ بقیه‌ی اطلاعات و مدارکتان دست‌نخورده می‌ماند.</p>
          <div class="mt-s">${uploadBox('عکس تازه‌ی مجوز را انتخاب کنید', 'JPG یا PDF، خوانا و کامل')}</div>
          <form data-demo-form data-toast="مدرک تازه‌تان دریافت شد و برای بررسی رفت." class="mt">
            <button class="btn btn--primary btn--block" type="submit">فرستادن مدرک تازه</button></form>`)}
        ${alertBox('ok', 'در این مدت می‌توانید وارد پنل شوید، دوره‌ی آشنایی فروشندگان را بگذرانید و پیش‌نویس کالاهایتان را آماده کنید.')}
        ${card('کمک می‌خواهید؟', `<p class="muted" style="line-height:1.95">پشتیبانی فروشندگان شبانه‌روزی پاسخ‌گوی شماست: تلفن <strong class="num">۰۲۱-۸۲۸۰۴۹۸۰</strong> تا <strong class="num">۸۴</strong>، گفت‌وگوی آنلاین و تیکت داخل پنل.</p>
          <a class="btn btn--navy mt-s" href="${url('seller/support/')}">رفتن به پشتیبانی</a>`)}
      </div>
    </div>
  </div></section>`;
  return B('وضعیت بررسی مدارک', body);
}

function contract() {
  const clauses = [
    ['۱. کمیسیون و هزینه‌ها', 'کمیسیون دوسر سود بین ۵ تا ۲۵ درصد است و به دسته‌ی کالا بستگی دارد. جدول کامل کمیسیون دسته‌ها در پنل فروشنده شفاف دیده می‌شود و پیش از ثبت هر کالا، نرخ دقیق همان دسته و مبلغ خالص فروش آن را می‌بینید. ثبت‌نام و فعال‌سازی فروشگاه رایگان است و هزینه‌ی ماهانه‌ی ثابت گرفته نمی‌شود. هزینه‌ی خدمات اختیاری مانند تبلیغ فقط وقتی گرفته می‌شود که خودتان آن را فعال کرده باشید.'],
    ['۲. آماده‌سازی، بسته‌بندی و ارسال', 'کالا را از انبار یا محل خودتان ارسال می‌کنید. زمان آماده‌سازی هر کالا را خودتان هنگام ثبت تعیین می‌کنید و همان زمان به خریدار نشان داده می‌شود. سفارش بالای ۵ میلیون تومان برای خریدار رایگان ارسال می‌شود، سفارش زیر این مبلغ پس‌کرایه است و کالای حجیم همیشه پس‌کرایه ارسال می‌شود. ثبت کد رهگیری برای ارسال‌شده شدن سفارش لازم است.'],
    ['۳. مرجوعی و گارانتی', 'خریدار تا ۷ روز پس از تحویل می‌تواند درخواست مرجوعی ثبت کند. شما ظرف ۴۸ ساعت از ثبت درخواست در پنل پاسخ می‌دهید و کالای برگشتی را ظرف ۷۲ ساعت پس از رسیدن، بازرسی و نتیجه را با عکس ثبت می‌کنید. هزینه‌ی برگشت به دلیل مرجوعی بستگی دارد و در همان درخواست روشن نوشته می‌شود. اصالت کالا و گارانتی اعلام‌شده بر عهده‌ی شماست.'],
    ['۴. تسویه', 'تسویه طبق همین قرارداد همکاری انجام می‌شود و به شبای ثبت‌شده‌ی شما واریز می‌شود. پول هر سفارش پس از تحویل کالا و پایان مهلت مرجوعی آزاد و به موجودی قابل برداشت اضافه می‌شود. در فروش قسطی هم همین قاعده برقرار است و شما منتظر پرداخت قسط‌های خریدار نمی‌مانید.'],
    ['۵. قیمت و موجودی', 'قیمت ثبت‌شده تعهد شماست و سفارش با همان قیمتی انجام می‌شود که خریدار دیده و پرداخته است. موجودی هر تنوع را واقعی نگه می‌دارید؛ وقتی خریدار پرداخت می‌کند، موجودی همان لحظه کم می‌شود.'],
    ['۶. تغییر قانون، جریمه و راه اعتراض', 'هر تغییر قانون پیش از اجرا در پنل اعلام می‌شود و متن تغییر، تاریخ اجرا و اثر آن بر فروشگاهتان را می‌بینید. جریمه‌ها در جدول روشن قوانین فروشندگان آمده است و هر جریمه‌ی ثبت‌شده با دلیل، سفارش مربوط و راه اعتراض در پنل دیده می‌شود.'],
  ];
  const body = `${bareTop('قرارداد همکاری')}
  <section class="page"><div class="wrap">
    <div class="page__head"><h1>قرارداد همکاری فروشنده</h1>
      <p class="page__sub">مدارک فروشگاه خانه‌ی سبز تأیید شد. قرارداد را با آرامش بخوانید؛ نسخه‌ی پذیرفته‌شده همیشه در پنلتان در دسترس می‌ماند.</p></div>
    <div class="grid grid--4 mb">
      ${statCard('کمیسیون', '۵ تا ۲۵٪', 'بر اساس دسته‌ی کالا')}
      ${statCard('تسویه', 'طبق قرارداد', 'به شبای ثبت‌شده‌ی شما')}
      ${statCard('پاسخ به مرجوعی', 'تا ۴۸ ساعت', 'بررسی کالای برگشتی تا ۷۲ ساعت')}
      ${statCard('ارسال رایگان', 'بالای ۵ میلیون تومان', 'بقیه پس‌کرایه، کالای حجیم پس‌کرایه')}
    </div>
    <div style="${COLS}">
      <div class="acc">${clauses.map(([t, b], i) => `<div class="acc__item${i === 0 ? ' open' : ''}">
        <button class="acc__btn" type="button">${t}<span class="chev">${icon('chev')}</span></button>
        <div class="acc__body">${b}</div></div>`).join('')}</div>
      <div style="display:grid;gap:20px">
        ${card('نسخه‌ی قرارداد', `<dl class="kv" style="grid-template-columns:130px 1fr">
          <dt>نسخه</dt><dd>نسخه‌ی ۳ قرارداد همکاری</dd>
          <dt>تاریخ نسخه</dt><dd>۱ آذر ۱۴۰۵</dd>
          <dt>فروشگاه</dt><dd>فروشگاه خانه‌ی سبز، تهران</dd>
          <dt>صاحب کسب‌وکار</dt><dd>رضا احمدی</dd></dl>
          <button class="btn btn--line btn--block mt" type="button" data-demo-toast="نسخه‌ی PDF قرارداد برایتان آماده شد.">${icon('download')} دانلود نسخه‌ی PDF قرارداد</button>`)}
        ${card('پذیرش قرارداد', `
          <form data-demo-form data-toast="قرارداد پذیرفته شد. فروشگاهتان فعال است، خوش آمدید." data-goto="${url('seller/')}">
            ${check('قرارداد همکاری و قوانین فروشندگان را خواندم و می‌پذیرم.', true)}
            ${check('دوره‌ی کوتاه آشنایی فروشندگان را در آکادمی می‌گذرانم.', true)}
            <button class="btn btn--primary btn--block mt-s seller-deskonly-btn" type="submit">پذیرش قرارداد و فعال‌سازی فروشگاه</button>
            ${actionBar('قرارداد همکاری', 'نسخه‌ی ۳',
              `<button class="btn btn--primary" type="submit">پذیرش و فعال‌سازی</button>`)}
          </form>
          <p class="small muted mt-s" style="text-align:center">پرسشی دارید؟ <a class="link" href="${url('seller/support/')}">پشتیبانی شبانه‌روزی</a> کنارتان است.</p>`)}
      </div>
    </div>
  </div></section>`;
  return B('قرارداد همکاری', body);
}

/* ===== داشبورد و فروشگاه ===== */
function dashboard() {
  const low = SHOP_PRODUCTS.filter(p => p.stock <= 4 && p.status === 'منتشرشده');
  const body = `
  ${intro('سلام، به پنل فروشگاه خانه‌ی سبز خوش آمدید. کارهای امروزتان این‌جا یک‌جا دیده می‌شود: سفارش‌های تازه، مهلت‌ها، پیام‌ها و موجودی‌هایی که نیاز به توجه دارند.',
    `<a class="btn btn--primary" href="${url('seller/product-new/')}">${icon('plus')} افزودن کالای تازه</a>`)}
  ${mOnly(`<nav class="seller-quick" aria-label="اقدام سریع">
    ${[['seller/product-new/', 'plus', 'افزودن کالا', ''], ['seller/orders/', 'cart', 'سفارش‌های تازه', '۵'],
       ['seller/messages/', 'msg', 'پیام‌ها', '۴'], ['seller/settlement/', 'wallet', 'تسویه', '']]
      .map(([href, ic, t, n]) => `<a class="seller-quick__item" href="${url(href)}">
        <span class="seller-quick__ic">${icon(ic)}${n ? `<span class="seller-quick__n">${n}</span>` : ''}</span>${t}</a>`).join('')}
  </nav>`)}
  <div class="grid grid--4 mb seller-stats">
    ${statCard('فروش امروز', '۶۸٫۴ میلیون تومان', '<span class="up">۱۲٪ بیشتر</span> از دیروز')}
    ${statCard('فروش ۷ روز گذشته', '۲۱۴ میلیون تومان', '<span class="up">۸٪ بیشتر</span> از هفته‌ی پیش')}
    ${statCard('موجودی قابل برداشت', toman(128450000), 'پول در راه و در نگهداری جدا دیده می‌شود')}
    ${statCard('امتیاز فروشگاه', fa(SHOP.rating) + ' از ۵', fa(SHOP.reviews) + ' نظر خریداران')}
  </div>
  <div style="${COLS}" class="mb">
    ${card('فروش ۷ روز گذشته', chart([['شنبه', 24], ['یکشنبه', 31], ['دوشنبه', 27], ['سه‌شنبه', 38], ['چهارشنبه', 34], ['پنجشنبه', 46], ['امروز', 52]], 6),
      seg(['۷ روز', '۳۰ روز', '۳ ماه'], 0, 'seller/'), 'میلیون تومان در هر روز')}
    ${card('سهم دسته‌ها از فروش ۳۰ روز', donutLegend('۳۰ روز<br>گذشته', CATS_LEGEND))}
  </div>
  <div style="${COLS}" class="mb">
    ${card('کارهای فوری امروز', `
      ${[['۵ سفارش تازه منتظر تأیید شماست', 'مهلت تأیید نزدیک‌ترین سفارش تا امروز ساعت ۱۸ است', 'seller/orders/', 'دیدن سفارش‌ها', 'orange'],
         ['یک درخواست مرجوعی منتظر پاسخ شماست', 'از مهلت ۴۸ ساعت پاسخ، ۱۸ ساعت مانده است', 'seller/returns/', 'پاسخ دادن', 'warn'],
         ['۴ پیام و پرسش خریدار بی‌پاسخ مانده', 'پاسخ سریع به امتیاز فروشگاهتان کمک می‌کند', 'seller/messages/', 'دیدن پیام‌ها', 'info'],
         ['یک کالا نیازمند اصلاح است', 'مبل ال راحتی: عکس اصلی نیازمند عکس روشن‌تر است', 'seller/products/', 'اصلاح کالا', 'err']]
        .map(([t, s, href, cta, k]) => `<div class="row row--between seller-taskrow" style="padding:14px 0;border-bottom:1px solid var(--line);align-items:flex-start">
          <div style="flex:1;min-width:200px"><strong style="color:var(--navy);display:block">${t}</strong><span class="small muted">${s}</span></div>
          ${badge('فوری', k)}<a class="btn btn--line" href="${url(href)}">${cta}</a></div>`).join('')}`)}
    ${card('موجودی کم و ناموجود', `
      ${low.map(p => `<div class="row row--between seller-lowrow" style="padding:11px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap">
        <div class="row" style="flex-wrap:nowrap;min-width:0"><img class="thumb" src="${img(p.img)}" alt="" style="width:44px;height:44px;border-radius:9px;object-fit:cover">
        <div><strong style="color:var(--navy);display:block;font-size:13.5px;line-height:1.6">${p.name}</strong>
        <span class="small muted">موجودی: ${fa(p.stock)} عدد</span></div></div>
        <a class="link" href="${url('seller/pricing-stock/')}">شارژ موجودی</a></div>`).join('')}
      <div class="alert alert--info mt-s"><span>لوستر مدرن روشنایی نورا ناموجود است و از خرید خارج شده؛ هر وقت شارژش کنید دوباره قابل خرید می‌شود.</span></div>`,
      `<a class="link" href="${url('seller/pricing-stock/')}">همه‌ی موجودی‌ها</a>`)}
  </div>
  ${card('سفارش‌های تازه', tbl(['سفارش', 'خریدار و شهر', 'قلم‌ها', 'مبلغ', 'پرداخت', 'وضعیت', 'مهلت'],
    ORDERS_S.slice(0, 5).map(o => `<tr>
      <td><a class="link" href="${url('seller/order/')}">${faCode(o.id)}</a><div class="small muted">${o.date}</div></td>
      <td>${o.buyer}<div class="small muted">${o.city}</div></td>
      <td class="muted" style="min-width:180px">${orderItemsText(o)}</td>
      <td class="num">${toman(orderTotal(o))}</td><td>${o.pay}</td>
      <td>${stBadge(o.status)}</td><td class="muted">${o.due}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${ORDERS_S.slice(0, 5).map(orderCardM).join('')}</div>`),
    `<a class="link" href="${url('seller/orders/')}">همه‌ی سفارش‌ها</a>`)}
  <div class="alert alert--ok mt"><span><strong>اطلاعیه‌ی دوسر سود:</strong> کمپین جهیزیه‌ی زمستانه به‌زودی شروع می‌شود. کالاهای مناسب کمپین را از بخش تبلیغات انتخاب کنید تا با نشان کمپین دیده شوند. <a class="link" href="${url('seller/ads/')}">دیدن کمپین</a></span></div>`;
  return P('seller/', 'داشبورد فروشنده', body, { cls: 'seller-dashboard' });
}

function shopProfile() {
  const body = `
  ${intro('این همان چیزی است که خریدار در صفحه‌ی عمومی فروشگاهتان می‌بیند. متن معرفی و بنر پیش از نمایش عمومی بررسی می‌شود تا صفحه‌تان همیشه تمیز و مطمئن بماند.')}
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      <section class="card seller-shopcard" style="padding:0;overflow:hidden">
        <img src="${img('shop.webp')}" alt="بنر فروشگاه خانه‌ی سبز" style="width:100%;height:190px;object-fit:cover">
        <div class="seller-shopcard__in" style="padding:22px">
          <div class="row" style="align-items:flex-start">
            <span class="avatar" style="width:64px;height:64px;font-size:26px">خ</span>
            <div class="seller-shopcard__tx" style="flex:1;min-width:200px"><h2 style="font-size:21px">فروشگاه خانه‌ی سبز</h2>
              <p class="pc__rate" style="margin:4px 0">${stars(SHOP.rating)}<span>${fa(SHOP.rating)} از ${fa(SHOP.reviews)} نظر خریداران · تهران · از سال ${SHOP.since}</span></p>
              <div class="row" style="gap:8px">${badge('فروشنده‌ی خوب', 'ok')}${badge('ارسال به‌موقع ۹۶٪', 'info')}${badge('پاسخ‌گویی سریع')}</div></div>
            <a class="btn btn--line" href="${url('shop/')}">${icon('eye')} دیدن صفحه‌ی عمومی</a>
          </div>
          <p class="muted mt" style="line-height:1.95">خانه‌ی سبز از سال ۱۴۰۳ کالای خانه و جهیزیه می‌فروشد؛ از سرویس غذاخوری و روتختی تا یخچال و فرش. هر کالا با گارانتی و ضمانت سلامت، از تهران به خانه‌ی شما می‌رسد و اگر قسطی بخرید هم همان کالا با همان شرایط ارسال می‌شود.</p>
        </div>
      </section>
      ${card('ویرایش پروفایل فروشگاه', `
        <form data-demo-form data-toast="پروفایل فروشگاهتان ذخیره شد و برای بررسی نمایش عمومی رفت.">
          <div class="grid grid--2">
            ${field('نام فروشگاه', inp('فروشگاه خانه‌ی سبز'), 'تغییر نام با درخواست و تأیید انجام می‌شود تا خریدار دچار اشتباه نشود.')}
            ${field('شهر نمایش‌یافته', sel(['تهران', 'اصفهان']))}
            ${field('ساعت پاسخ‌گویی', inp('هر روز از ۹ صبح تا ۹ شب'))}
            ${field('نشانی نمایش‌یافته', inp('تهران، میدان ونک'))}
          </div>
          ${field('متن معرفی کوتاه', `<textarea class="input" rows="3">کالای خانه و جهیزیه با گارانتی و ضمانت سلامت، از تهران به خانه‌ی شما.</textarea>`,
            'شماره تماس بیرونی و دعوت به خرید بیرون از دوسر سود در متن معرفی نمی‌آید.')}
          ${field('دسته‌های اصلی فروشگاه', `<div class="row" style="gap:6px 22px">${CATS.map((c, i) => check(c.name, [0, 2, 3, 4].includes(i))).join('')}</div>`)}
          <div class="grid grid--2">
            ${field('لوگوی فروشگاه', uploadBox('لوگو را انتخاب کنید', 'مربع، خوانا در اندازه‌ی کوچک'))}
            ${field('بنر فروشگاه', uploadBox('بنر را انتخاب کنید', 'عکس واقعی فروشگاه یا کالاهایتان'))}
          </div>
          <button class="btn btn--primary seller-deskonly-btn" type="submit">ذخیره‌ی پروفایل</button>
          ${actionBar('پروفایل فروشگاه', 'خانه‌ی سبز',
            `<button class="btn btn--primary" type="submit">ذخیره‌ی پروفایل</button>`)}
        </form>`)}
    </div>
    <div style="display:grid;gap:20px">
      ${card('اطلاعات تماس و حقوقی', `<dl class="kv" style="grid-template-columns:140px 1fr">
        <dt>مسئول فروشگاه</dt><dd>رضا احمدی</dd>
        <dt>موبایل مسئول</dt><dd>۰۹۱۲ ۳۴۵ ۶۷۸۹</dd>
        <dt>ایمیل فروشگاه</dt><dd dir="ltr" style="text-align:right">shop@example.ir</dd>
        <dt>نشانی انبار</dt><dd>تهران، خیابان ولیعصر، پلاک ۱۲۴</dd>
        <dt>وضعیت فروشگاه</dt><dd>${badge('فعال', 'ok')}</dd>
        <dt>قرارداد همکاری</dt><dd>نسخه‌ی ۳ · پذیرفته‌شده در ۱۹ آذر ۱۴۰۵</dd></dl>
        <p class="small muted mt-s" style="line-height:1.9">تغییر نشانی انبار، شماره‌ی تماس مسئول و اطلاعات حقوقی ممکن است نیازمند بررسی دوباره باشد؛ پیش از ذخیره، پنل به شما می‌گوید و تا پایان بررسی اطلاعات قبلی معتبر می‌ماند.</p>
        <button class="btn btn--line mt-s" type="button" data-demo-toast="فرم ویرایش اطلاعات حقوقی در نسخه‌ی بررسی طراحی نمونه است.">ویرایش اطلاعات حقوقی</button>`)}
      ${card('شاخص‌هایی که خریدار می‌بیند', `
        ${progressRow('ارسال به‌موقع', 96)}
        ${progressRow('پاسخ به پیام و پرسش در مهلت', 92)}
        ${progressRow('رهگیری معتبر مرسوله‌ها', 98)}
        <a class="link mt-s" href="${url('seller/performance/')}" style="display:inline-block">دیدن عملکرد کامل فروشگاه</a>`)}
    </div>
  </div>`;
  return P('seller/shop-profile/', 'پروفایل فروشگاه', body);
}

function staff() {
  const people = [
    ['رضا احمدی', 'مالک فروشگاه', 'همه‌ی بخش‌ها، از جمله مالی و قرارداد', 'فعال', 'هم‌اکنون'],
    ['سارا کریمی', 'مسئول سفارش', 'سفارش، ارسال و پیام خریدار', 'فعال', 'امروز ساعت ۱۰'],
    ['محمد حسینی', 'انباردار', 'کالا و موجودی، بدون دسترسی به پول فروشگاه', 'فعال', 'دیروز ساعت ۱۷'],
    ['مریم رضایی', 'پشتیبان مشتری', 'پیام، پرسش و مرجوعی', 'فعال', 'امروز ساعت ۹'],
    ['دفتر حسابداری آریا', 'حسابدار بیرونی', 'فقط دیدن گزارش مالی و صورتحساب', 'دعوت فرستاده شده', 'هنوز وارد نشده'],
  ];
  const body = `
  ${intro('برای هر همکار حساب جدا بسازید تا هر کس فقط همان بخشی را ببیند که کارش است. بخش‌های حساس مانند شبا و تسویه، قرارداد و ساخت کارمند فقط دست مالک فروشگاه است.',
    `<button class="btn btn--primary" type="button" data-open-modal="modal-invite">${icon('plus')} دعوت همکار تازه</button>`)}
  <div class="grid grid--4 mb">
    ${statCard('همکاران فعال', fa(4), 'هر نفر با ورود جدا')}
    ${statCard('دعوت در انتظار', fa(1), 'حسابدار بیرونی')}
    ${statCard('ورود دومرحله‌ای مالک', 'فعال', 'برای تسویه و تغییر شبا لازم است')}
    ${statCard('نشست‌های باز', fa(3), 'دستگاه‌های واردشده به پنل')}
  </div>
  ${card('کارکنان فروشگاه', tbl(['همکار', 'نقش', 'سطح دسترسی', 'وضعیت', 'آخرین ورود', 'اقدام'],
    people.map(([n, r, a, s, last]) => `<tr>
      <td><div class="row" style="flex-wrap:nowrap"><span class="avatar" style="width:40px;height:40px;font-size:16px;border-radius:11px">${n[0]}</span>
        <strong style="color:var(--navy)">${n}</strong></div></td>
      <td>${r}</td><td class="muted" style="min-width:200px">${a}</td>
      <td>${badge(s, s === 'فعال' ? 'ok' : 'warn')}</td><td class="muted">${last}</td>
      <td><button class="btn btn--line" type="button" data-demo-toast="ویرایش دسترسی در نسخه‌ی بررسی طراحی نمونه است.">دسترسی</button></td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${people.map(([n, r, a, s, last]) => mListCard({
        title: n, sub: r, badgeHtml: badge(s, s === 'فعال' ? 'ok' : 'warn'),
        meta: [['سطح دسترسی', a], ['آخرین ورود', last]],
        actions: `<button class="btn btn--line" type="button" data-demo-toast="ویرایش دسترسی در نسخه‌ی بررسی طراحی نمونه است.">ویرایش دسترسی</button>`,
      })).join('')}</div>`))}
  <div style="${COLS}" class="mt">
    ${card('نقش‌های آماده', `
      ${[['انباردار', 'کالا، موجودی و آماده‌سازی سفارش'],
         ['مسئول سفارش', 'تأیید سفارش، برچسب و کد رهگیری'],
         ['پشتیبان مشتری', 'پیام، پرسش، نظر و مرجوعی'],
         ['مسئول مالی', 'دیدن مالی و گزارش، بدون تغییر شبا']]
        .map(([t, s]) => `<div class="row row--between" style="padding:12px 0;border-bottom:1px solid var(--line)">
          <div><strong style="color:var(--navy);display:block">${t}</strong><span class="small muted">${s}</span></div>
          <button class="btn btn--line" type="button" data-demo-toast="ساخت نقش با این دسترسی در نسخه‌ی بررسی طراحی نمونه است.">استفاده</button></div>`).join('')}
      <p class="small muted mt-s">می‌توانید نقش تازه با دسترسی دلخواه هم بسازید: برای هر بخش، بدون دسترسی، فقط دیدن، دیدن و ویرایش یا مدیر آن بخش.</p>`)}
    ${card('امنیت حساب', `
      ${switchRow('ورود دومرحله‌ای مالک', 'کد پیامکی یا برنامه‌ی احراز هویت؛ برای مالک و حساب‌های مالی اجباری است', true)}
      ${switchRow('خبر ورود از دستگاه تازه', 'هر ورود تازه با پیامک و اعلان پنل خبر داده می‌شود', true)}
      ${switchRow('غیرفعال شدن خودکار حساب کم‌استفاده', 'حسابی که مدت طولانی استفاده نشده باشد خودکار غیرفعال می‌شود', true)}
      <h3 style="font-size:15px;margin:18px 0 8px">دستگاه‌های واردشده</h3>
      ${[['رایانه‌ی دفتر، تهران', 'هم‌اکنون · این دستگاه'], ['گوشی مالک فروشگاه', 'امروز ساعت ۸'], ['رایانه‌ی انبار', 'دیروز ساعت ۱۷']]
        .map(([t, s]) => `<div class="row row--between" style="padding:10px 0;border-bottom:1px solid var(--line)">
          <div><strong style="color:var(--navy);display:block;font-size:14px">${t}</strong><span class="small muted">${s}</span></div>
          <button class="btn btn--line" type="button" data-demo-toast="نشست این دستگاه بسته شد.">بستن نشست</button></div>`).join('')}
      <form data-demo-form data-toast="رمز عبورتان عوض شد." class="mt">
        <div class="grid grid--2">${field('رمز عبور تازه', inp('', 'دست‌کم ۱۰ نویسه', 'type="password"'))}
        ${field('تکرار رمز عبور', inp('', '', 'type="password"'))}</div>
        <button class="btn btn--navy" type="submit">عوض کردن رمز عبور</button></form>`)}
  </div>
  ${modal('modal-invite', 'دعوت همکار تازه', `
    <form data-demo-form data-toast="دعوت برای همکارتان فرستاده شد.">
      ${field('نام همکار', inp('', 'نام و نام خانوادگی'))}
      ${field('موبایل یا ایمیل همکار', inp('', 'دعوت به همین نشانی می‌رود'))}
      ${field('نقش', sel(['مسئول سفارش', 'انباردار', 'پشتیبان مشتری', 'مسئول مالی', 'نقش دلخواه']))}
      <p class="small muted" style="line-height:1.9">همکارتان با موبایل یا ایمیل خودش وارد می‌شود و رمز مشترک میان کارکنان وجود ندارد. دسترسی او را هر وقت خواستید کم یا قطع می‌کنید و قطع دسترسی همان لحظه اثر می‌گذارد.</p>
      <button class="btn btn--navy btn--block mt-s" type="submit">فرستادن دعوت</button>
    </form>`)}`;
  return P('seller/staff/', 'کارکنان و امنیت', body);
}

/* ===== کالا ===== */
function products() {
  const body = `
  ${intro('همه‌ی کالاهای فروشگاهتان این‌جا دیده می‌شود. تغییر قیمت و موجودی همان لحظه روی سایت اثر می‌گذارد و ویرایش مهم کالا، مانند عنوان و عکس، برای بررسی می‌رود.',
    `<a class="btn btn--line" href="${url('seller/bulk-upload/')}">${icon('upload')} بارگذاری گروهی</a>
     <a class="btn btn--primary" href="${url('seller/product-new/')}">${icon('plus')} افزودن کالا</a>`)}
  <div class="grid grid--4 mb">
    ${statCard('کالای منتشرشده', fa(12), 'قابل خرید برای خریداران تهران و اصفهان')}
    ${statCard('در انتظار بررسی', fa(1), 'نتیجه با اعلان پنل خبر داده می‌شود')}
    ${statCard('نیازمند اصلاح', fa(1), 'دلیل دقیق و فیلد مربوط نشان داده شده')}
    ${statCard('کم‌موجودی و ناموجود', fa(4), 'آستانه‌ی هشدار هر کالا را خودتان می‌گذارید')}
  </div>
  ${toolbar('جست‌وجو با نام کالا یا شناسه‌ی داخلی',
    `${sel(['همه‌ی دسته‌ها', ...CATS.map(c => c.name)], 0, 'seller-deskonly')}
     <button class="btn btn--line seller-monly-btn" type="button" data-open-sheet="seller-products-filter">${icon('filter')} دسته‌بندی</button>
     ${seg(['همه', 'منتشرشده', 'در انتظار بررسی', 'نیازمند اصلاح', 'ناموجود'], 0, 'seller/products/')}`)}
  ${filterSheet('seller-products-filter', 'دسته‌بندی کالاها',
    [['دسته‌ی کالا', ['همه‌ی دسته‌ها', ...CATS.map(c => c.name)], 0]])}
  ${tbl(['کالا', 'دسته', 'قیمت شما', 'موجودی', 'وضعیت', 'فروش ۳۰ روز', 'بازدید', 'اقدام'],
    SHOP_PRODUCTS.slice(0, 10).map(p => `<tr>
      <td>${thumbCell(p)}</td><td>${catBySlug(p.cat).name}</td>
      <td class="num">${toman(p.price)}</td>
      <td>${p.stock === 0 ? badge('ناموجود', 'err') : p.stock <= 4 ? badge(fa(p.stock) + ' عدد، کم', 'warn') : fa(p.stock) + ' عدد'}</td>
      <td>${stBadge(p.status)}</td><td>${fa(p.sales)}</td><td>${fa(p.views)}</td>
      <td><div class="row" style="flex-wrap:nowrap;gap:6px">
        <a class="icon-btn" href="${url('seller/product-edit/')}" aria-label="ویرایش کالا">${icon('edit')}</a>
        <a class="icon-btn" href="${url('product/')}" aria-label="دیدن کالا در سایت">${icon('eye')}</a></div></td></tr>`), 'seller-deskonly')}
  ${mOnly(`<div class="seller-cards">${SHOP_PRODUCTS.slice(0, 10).map(productCardM).join('')}</div>`)}
  <nav class="pager" aria-label="صفحه‌بندی"><span class="on">۱</span><a href="${url('seller/products/')}">۲</a><a href="${url('seller/products/')}">‹</a></nav>
  <div class="alert alert--info mt"><span>کالایی که سفارش دارد حذف نمی‌شود؛ فقط غیرفعال می‌شود تا سابقه‌ی سفارش و مرجوعی آن بماند. پیشنهاد شما در صفحه‌ی هر کالا کنار پیشنهاد فروشنده‌های دیگر دیده می‌شود و جایگاهش را در گزارش همان کالا می‌بینید.</span></div>`;
  return P('seller/products/', 'کالاهای فروشنده', body);
}

function productNew() {
  const body = `
  ${subhead('افزودن کالا', 'seller/products/')}
  ${intro('کالای تازه را مرحله‌ای ثبت کنید. هر مرحله ذخیره می‌شود و می‌توانید کار را نیمه‌کاره بگذارید و بعد برگردید. پیش از ساخت کالای تازه، در کاتالوگ جست‌وجو کنید؛ اگر کالا هست، فقط پیشنهاد خودتان را روی آن بگذارید.')}
  ${stepper(['اطلاعات پایه', 'عکس و ویدئو', 'تنوع‌ها', 'قیمت و موجودی', 'ارسال و مرجوعی', 'بررسی و فرستادن'], 0)}
  <form data-demo-form data-toast="کالایتان برای بررسی فرستاده شد. نتیجه با اعلان پنل خبر داده می‌شود." data-goto="${url('seller/products/')}">
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${card('اطلاعات پایه', `
        ${field('جست‌وجو در کاتالوگ دوسر سود', inp('', 'نام کالا یا بارکد را بنویسید تا کالای تکراری ساخته نشود'))}
        <div class="grid grid--2">
          ${field('عنوان کالا', inp('سرویس غذاخوری چینی ۶ نفره، سفید'), 'عنوان روشن و بدون کلمه‌ی تکراری بنویسید.')}
          ${field('برند', sel(['خانه‌ی سبز', 'اسنوا', 'دوو', 'فرش مشهد', 'برند دیگر']))}
          ${field('دسته‌بندی', sel(CATS.map(c => c.name), 3))}
          ${field('زیردسته', sel(['سرویس غذاخوری', 'سرویس قابلمه', 'لوازم پذیرایی', 'ابزار آشپزخانه']))}
          ${field('شناسه‌ی داخلی فروشنده', inp('KS-۱۰۱۴'))}
          ${field('بارکد کالا', inp('', 'اگر کالا بارکد دارد'))}
        </div>
        ${field('توضیح کامل کالا', `<textarea class="input" rows="3">سرویس غذاخوری چینی ۲۶ پارچه برای شش نفر. قابل استفاده در ماشین ظرفشویی و مایکروویو، با لعاب براق و لبه‌ی طلایی ظریف.</textarea>`)}
        <div class="grid grid--2">
          ${field('تعداد پارچه', inp('۲۶ پارچه'))}
          ${field('جنس', inp('چینی سخت'))}
          ${field('وزن بسته‌بندی', inp('۹ کیلوگرم'))}
          ${field('ابعاد بسته‌بندی', inp('۴۵ × ۳۵ × ۳۰ سانتی‌متر'), 'از ابعاد و وزن بسته، حجیم بودن کالا مشخص می‌شود.')}
        </div>`)}
      ${card('عکس و ویدئوی کالا', `
        ${uploadBox('عکس‌های کالا را این‌جا رها کنید', 'عکس واقعی خود کالا، روشن و با رنگ درست، بدون نوشته و نشان فروشگاه روی عکس')}
        <div class="row mt-s" style="gap:10px">
          ${['cat-dishes.webp', 'kitchen.webp', 'dining.webp'].map((im, i) => `<span style="position:relative">
            <img src="${img(im)}" alt="" style="width:96px;height:78px;object-fit:cover;border-radius:11px">
            ${i === 0 ? '<span class="tag">عکس اصلی</span>' : ''}</span>`).join('')}
          <span class="small muted">ترتیب عکس‌ها را می‌توانید جابه‌جا کنید و یک عکس، عکس اصلی است.</span>
        </div>`)}
      ${card('تنوع‌های کالا', tbl(['تنوع', 'قیمت (تومان)', 'موجودی', 'شناسه‌ی داخلی'],
        [['سفید، لبه‌ی طلایی', '۶٬۹۰۰٬۰۰۰', '۴۲', 'KS-۱۰۱۴-۱'], ['سفید ساده', '۶٬۴۰۰٬۰۰۰', '۱۸', 'KS-۱۰۱۴-۲'], ['کرم', '۶٬۷۰۰٬۰۰۰', '۰', 'KS-۱۰۱۴-۳']]
          .map(([a, b, c, d]) => `<tr><td><strong style="color:var(--navy)">${a}</strong></td>
            <td><input class="input" value="${b}" style="min-height:42px;min-width:130px" aria-label="قیمت تنوع"></td>
            <td><input class="input" value="${c}" style="min-height:42px;width:90px" aria-label="موجودی تنوع"></td><td>${d}</td></tr>`)),
        `<button class="btn btn--line" type="button" data-demo-toast="ساخت گروهی تنوع در نسخه‌ی بررسی طراحی نمونه است.">${icon('plus')} ساخت گروهی تنوع</button>`,
        'هر تنوع قیمت، موجودی، شناسه و عکس خودش را دارد.')}
    </div>
    <div style="display:grid;gap:20px">
      ${card('قیمت، کمیسیون و مبلغ خالص', `
        ${field('قیمت فروش شما (تومان)', inp('۶٬۹۰۰٬۰۰۰', '', 'inputmode="numeric"'))}
        ${moneyLine('کمیسیون دسته‌ی آشپزخانه و ظروف (' + pct(15) + ')', toman(1035000))}
        ${moneyLine('مالیات بر ارزش افزوده‌ی روی کمیسیون', 'در صورتحساب جدا دیده می‌شود')}
        ${moneyLine('مبلغ خالص شما از هر فروش', toman(5865000), true)}
        <p class="small muted mt-s" style="line-height:1.9">کمیسیون همه‌ی دسته‌ها بین ۵ تا ۲۵ درصد است و نرخ دقیق دسته‌ی شما پیش از انتشار همین‌جا دیده می‌شود.</p>`)}
      ${card('ارسال، گارانتی و مرجوعی', `
        <div class="grid grid--2">
          ${field('زمان آماده‌سازی', sel(['۱ تا ۳ روز کاری', 'همان روز', '۳ تا ۵ روز کاری']))}
          ${field('محدوده‌ی ارسال', sel(['تهران و اصفهان', 'فقط تهران', 'فقط اصفهان']))}
        </div>
        ${field('گارانتی و ضمانت', inp('ضمانت سلامت کالا'), 'اگر کالا گارانتی ندارد، همین را روشن بنویسید تا خریدار پیش از خرید بداند.')}
        ${switchRow('ارسال اکسپرس برای این کالا', 'هزینه و زمان اکسپرس پیش از خرید به خریدار نشان داده می‌شود', false)}
        <div class="alert alert--info mt-s"><span>این کالا حجیم نیست؛ سفارش بالای ۵ میلیون تومان برای خریدار رایگان ارسال می‌شود و زیر آن پس‌کرایه است.</span></div>`)}
      ${card('کامل بودن اطلاعات کالا', `
        <div class="row row--between"><span>امتیاز کامل بودن</span><strong class="num">${pct(75)}</strong></div>
        <div class="progress mt-s"><i style="width:75%"></i></div>
        <ul class="small muted mt-s" style="display:grid;gap:8px;line-height:1.9">
          <li>یک عکس نزدیک از لبه‌ی بشقاب، دیده‌شدن کالا را بهتر می‌کند.</li>
          <li>وزن هر بشقاب را به ویژگی‌ها اضافه کنید.</li>
          <li>کلمه‌های کلیدی: سرویس غذاخوری، چینی، جهیزیه.</li></ul>
        <button class="btn btn--primary btn--block mt seller-deskonly-btn" type="submit">بررسی و فرستادن کالا</button>
        <button class="btn btn--line btn--block mt-s seller-deskonly-btn" type="button" data-demo-toast="پیش‌نویس کالا ذخیره شد.">ذخیره‌ی پیش‌نویس</button>`)}
    </div>
  </div>
  ${actionBar('کامل بودن اطلاعات', pct(75),
    `<button class="btn btn--line seller-actionbar__alt" type="button" data-demo-toast="پیش‌نویس کالا ذخیره شد.">پیش‌نویس</button>
     <button class="btn btn--primary" type="submit">بررسی و فرستادن</button>`)}
  </form>`;
  return P('seller/product-new/', 'افزودن کالا', body, { nav: false, cls: 'seller-subpage seller-formpage' });
}

function productEdit() {
  const p = sp('p9');
  const body = `
  ${subhead('ویرایش کالا', 'seller/products/', `<a class="icon-btn" href="${url('product/')}" aria-label="دیدن کالا در سایت">${icon('eye')}</a>`)}
  ${intro('ویرایش «' + p.name + '». تغییر قیمت و موجودی همان لحظه روی سایت اثر می‌گذارد؛ ویرایش عنوان، عکس و ویژگی برای بررسی می‌رود و تا تأیید آن، نسخه‌ی فعلی روی سایت می‌ماند.',
    `${stBadge(p.status)}<a class="btn btn--line" href="${url('product/')}">${icon('eye')} دیدن در سایت</a>`)}
  <form data-demo-form data-toast="ویرایش کالا ذخیره شد و بخش‌های نیازمند بررسی برای تأیید رفت.">
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${card('اطلاعات کالا', `
        <div class="grid grid--2">
          ${field('عنوان کالا', inp(p.name))}
          ${field('برند', sel(['فرش مشهد', 'فرش کاشان', 'خانه‌ی سبز']))}
          ${field('دسته‌بندی', sel(CATS.map(c => c.name), 2))}
          ${field('شناسه‌ی داخلی', inp(p.sku))}
        </div>
        ${field('توضیح کالا', `<textarea class="input" rows="3">${p.desc}</textarea>`)}
        <div class="grid grid--2">
          ${field('ابعاد', inp('۲ × ۳ متر'))}${field('تراکم', inp('۱۲۰۰ شانه'))}
          ${field('جنس نخ', inp('اکریلیک'))}${field('رنگ زمینه', inp('سرمه‌ای'))}
        </div>
        <div class="row" style="gap:10px">
          ${['carpet.webp', 'aris-room.webp', 'room-sofa-wall.webp'].map((im, i) => `<span style="position:relative">
            <img src="${img(im)}" alt="" style="width:110px;height:88px;object-fit:cover;border-radius:11px">
            ${i === 0 ? '<span class="tag">عکس اصلی</span>' : ''}</span>`).join('')}
          <button class="btn btn--line" type="button" data-demo-toast="افزودن عکس در نسخه‌ی بررسی طراحی نمونه است.">${icon('plus')} افزودن عکس</button>
        </div>`)}
      ${card('تنوع‌ها: اندازه‌ی فرش', tbl(['اندازه', 'قیمت (تومان)', 'موجودی', 'وضعیت'],
        [['۶ متری، ۲ × ۳ متر', '۲۲٬۳۰۰٬۰۰۰', '۴', 'منتشرشده'], ['۹ متری، ۲٫۵ × ۳٫۵ متر', '۳۱٬۸۰۰٬۰۰۰', '۲', 'منتشرشده'], ['۱۲ متری، ۳ × ۴ متر', '۴۱٬۵۰۰٬۰۰۰', '۰', 'ناموجود']]
          .map(([a, b, c, d]) => `<tr><td><strong style="color:var(--navy)">${a}</strong></td>
            <td><input class="input" value="${b}" style="min-height:42px;min-width:140px" aria-label="قیمت تنوع"></td>
            <td><input class="input" value="${c}" style="min-height:42px;width:90px" aria-label="موجودی تنوع"></td>
            <td>${stBadge(d)}</td></tr>`)),
        '', 'تنوع ناموجود روی سایت دیده می‌شود اما قابل خرید نیست، مگر خودتان آن را پنهان کنید.')}
      ${card('آریس و مدل سه‌بعدی کالا', `
        <div class="row" style="align-items:flex-start;flex-wrap:nowrap">
          <img src="${img('aris-room.webp')}" alt="پیش‌نمایش فرش در اتاق با آریس" style="width:190px;height:140px;object-fit:cover;border-radius:13px;flex:none">
          <div style="min-width:0">
            <div class="row" style="gap:8px">${badge('آریس فعال است', 'ok')}${badge('مدل سه‌بعدی تأییدشده', 'info')}</div>
            <p class="muted mt-s" style="line-height:1.95">خریدار از کف اتاقش عکس می‌گیرد و همین فرش را با اندازه‌ی واقعی روی آن می‌بیند. تصویر مدل و ابعاد دقیق فرش را شما داده‌اید و مدل به‌صورت خودکار ساخته شده است.</p>
            <p class="small muted">در ۳۰ روز گذشته ${fa(312)} خریدار این فرش را با آریس دیده‌اند و ${fa(7)} نفر از آن‌ها خریده‌اند.</p>
          </div>
        </div>
        <div class="grid grid--2 mt">
          ${field('تصویر ساخت مدل فرش', uploadBox('تصویر تازه را انتخاب کنید', 'روبه‌رو، کامل و با رنگ واقعی'))}
          ${field('فایل مدل سه‌بعدی', uploadBox('فایل مدل را انتخاب کنید', 'قالب GLB یا GLTF و در صورت امکان USDZ، حداکثر ۱۰ مگابایت'))}
        </div>
        <p class="small muted" style="line-height:1.9">ابعاد مدل باید با ابعاد واقعی کالا یکی باشد. مدل تازه دوباره بررسی می‌شود و تا تأیید آن، مدل قبلی روی سایت می‌ماند. اگر مدل ندارید، از همین‌جا درخواست ساخت مدل بدهید؛ قیمت و زمان ساخت پیش از ثبت درخواست روشن نشان داده می‌شود.</p>
        <button class="btn btn--line mt-s" type="button" data-demo-toast="درخواست ساخت مدل در نسخه‌ی بررسی طراحی نمونه است.">درخواست ساخت مدل سه‌بعدی</button>`)}
    </div>
    <div style="display:grid;gap:20px">
      ${card('قیمت و کمیسیون این کالا', `
        ${field('قیمت شما (تومان)', inp(fa(p.price), '', 'inputmode="numeric"'))}
        ${moneyLine('کمیسیون دسته‌ی فرش و گلیم (' + pct(p.rate) + ')', toman(Math.round(p.price * p.rate / 100)))}
        ${moneyLine('مبلغ خالص شما از هر فروش', toman(p.price - Math.round(p.price * p.rate / 100)), true)}
        <p class="small muted mt-s" style="line-height:1.9">پیشنهاد شما میان ${fa(p.offers.length)} فروشنده‌ی این کالا جایگاه دوم را دارد؛ پیشنهاد جلوتر قیمت پایین‌تری دارد. با قیمت یا زمان ارسال بهتر، جایگاهتان بهتر می‌شود.</p>`)}
      ${card('ارسال و گارانتی', `
        <div class="grid grid--2">
          ${field('زمان آماده‌سازی', sel(['۲ تا ۴ روز کاری', '۱ تا ۳ روز کاری', '۳ تا ۵ روز کاری']))}
          ${field('محدوده‌ی ارسال', sel(['تهران و اصفهان', 'فقط تهران']))}
        </div>
        ${field('گارانتی و ضمانت', inp(p.warranty))}
        <div class="alert alert--warn mt-s"><span>فرش ۹ و ۱۲ متری در گروه کالای حجیم است و همیشه پس‌کرایه ارسال می‌شود. فرش ۶ متری بالای ۵ میلیون تومان است و برای خریدار رایگان ارسال می‌شود.</span></div>
        <button class="btn btn--primary btn--block mt seller-deskonly-btn" type="submit">ذخیره‌ی ویرایش کالا</button>
        <button class="btn btn--line btn--block mt-s" type="button" data-demo-toast="کالا موقتاً از فروش خارج شد و حذف نشده است.">غیرفعال کردن موقت کالا</button>`)}
    </div>
  </div>
  ${actionBar('قیمت شما', toman(p.price),
    `<button class="btn btn--primary" type="submit">ذخیره‌ی ویرایش کالا</button>`)}
  </form>`;
  return P('seller/products/', 'ویرایش کالا و تنوع', body, { nav: false, cls: 'seller-subpage seller-formpage' });
}

function bulkUpload() {
  const body = `
  ${intro('اگر کالای زیادی دارید، لازم نیست همه را یکی‌یکی ثبت کنید. فایل نمونه‌ی دسته‌تان را دانلود کنید، پر کنید و برگردانید؛ پیش‌نمایش ردیف‌ها را می‌بینید و بعد تأیید می‌کنید.')}
  ${stepper(['دانلود فایل نمونه', 'پر کردن فایل', 'بارگذاری و پیش‌نمایش', 'تأیید و بررسی'], 2)}
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${card('بارگذاری فایل کالاها', `
        <div class="grid grid--2">
          ${field('دسته‌ی کالاها', sel(CATS.map(c => c.name), 3))}
          ${field('قالب فایل', sel(['Excel', 'CSV']))}
        </div>
        <div class="row mb">
          <button class="btn btn--navy" type="button" data-demo-toast="فایل نمونه‌ی دسته‌ی آشپزخانه و ظروف آماده شد.">${icon('download')} دانلود فایل نمونه‌ی این دسته</button>
          <a class="link" href="${url('seller/academy/')}">راهنمای قدم‌به‌قدم بارگذاری گروهی</a>
        </div>
        ${uploadBox('فایل پرشده را این‌جا رها کنید یا انتخاب کنید', 'هر ردیف جدا بررسی می‌شود؛ ردیف درست ثبت می‌شود و ردیف نیازمند اصلاح با شماره و دلیل گزارش داده می‌شود')}
        <form data-demo-form data-toast="فایلتان بررسی شد و پیش‌نمایش ردیف‌ها آماده است." data-goto="${url('seller/bulk-result/')}" class="mt">
          <button class="btn btn--primary" type="submit">بررسی فایل و دیدن نتیجه</button></form>`)}
      ${card('راهنمای ستون‌های فایل نمونه', tbl(['ستون', 'چه چیزی بنویسید', 'نمونه'], [
        ['عنوان کالا', 'نام روشن کالا با برند و ویژگی اصلی', 'سرویس غذاخوری چینی ۶ نفره، سفید'],
        ['شناسه‌ی داخلی', 'کد یکتای خودتان برای هر کالا', 'KS-۱۰۱۴'],
        ['قیمت', 'قیمت فروش به تومان، بدون جداکننده', '۶۹۰۰۰۰۰'],
        ['موجودی', 'تعداد واقعی موجود در انبار', '۴۲'],
        ['تنوع', 'رنگ یا اندازه، برای هر تنوع یک ردیف', 'سفید، لبه‌ی طلایی'],
        ['گارانتی', 'نام و مدت گارانتی یا ضمانت سلامت', 'ضمانت سلامت کالا'],
        ['زمان آماده‌سازی', 'روز کاری تا آماده شدن برای ارسال', '۲'],
      ].map(([a, b, c]) => `<tr><td><strong style="color:var(--navy)">${a}</strong></td><td class="muted">${b}</td><td>${c}</td></tr>`)))}
    </div>
    <div style="display:grid;gap:20px">
      ${card('به‌روزرسانی گروهی قیمت و موجودی', `
        <p class="muted" style="line-height:1.95">فهرست فعلی کالاهایتان را با شناسه‌ی داخلی دانلود کنید، قیمت و موجودی را در فایل عوض کنید و برگردانید. پیش از اعمال، تعداد تغییرها و ردیف‌های نیازمند اصلاح را می‌بینید.</p>
        <div class="row mt-s">
          <button class="btn btn--line" type="button" data-demo-toast="فهرست فعلی کالاها آماده شد.">${icon('download')} دانلود فهرست فعلی</button>
          <button class="btn btn--line" type="button" data-demo-toast="بارگذاری فایل به‌روزرسانی در نسخه‌ی بررسی طراحی نمونه است.">${icon('upload')} بارگذاری فایل به‌روزرسانی</button>
        </div>`)}
      ${card('عکس‌های گروهی', `
        <p class="muted" style="line-height:1.95">عکس‌ها را با نام فایل برابر شناسه‌ی داخلی کالا بارگذاری کنید تا هر عکس خودکار به کالای درست وصل شود.</p>
        <div class="mt-s">${uploadBox('عکس‌ها را انتخاب کنید', 'نام هر فایل برابر شناسه‌ی داخلی همان کالا باشد')}</div>`)}
      ${card('اتصال نرم‌افزاری به انبار و حسابداری شما', `
        <p class="muted" style="line-height:1.95">اگر نرم‌افزار انبار یا حسابداری خودتان را دارید، کالا، قیمت، موجودی، سفارش و وضعیت ارسال را با اتصال نرم‌افزاری هم‌گام کنید. اعلان سفارش تازه، لغو سفارش و درخواست مرجوعی هم به نرم‌افزارتان فرستاده می‌شود.</p>
        <dl class="kv mt-s" style="grid-template-columns:130px 1fr">
          <dt>کلید اتصال</dt><dd dir="ltr" style="text-align:right">ks_live_••••••••۴۸۲۱</dd>
          <dt>آخرین هم‌گام‌سازی</dt><dd>امروز ساعت ۱۰:۱۵، موفق</dd></dl>
        <div class="row mt-s">
          <button class="btn btn--line" type="button" data-demo-toast="کلید تازه ساخته شد و کلید قبلی باطل شد.">ساخت کلید تازه</button>
          <button class="btn btn--line" type="button" data-demo-toast="گزارش اتصال در نسخه‌ی بررسی طراحی نمونه است.">دیدن گزارش اتصال</button>
        </div>`)}
    </div>
  </div>`;
  return P('seller/bulk-upload/', 'بارگذاری گروهی کالا', body);
}

function bulkResult() {
  const errors = [
    ['۱۴', 'KS-۱۰۷۷', 'قیمت خالی است', 'قیمت فروش را به تومان در ستون قیمت بنویسید.'],
    ['۲۷', 'KS-۱۰۸۱', 'دسته‌بندی شناخته نشد', 'دسته را دقیقاً مانند فایل نمونه بنویسید: آشپزخانه و ظروف.'],
    ['۴۳', 'KS-۱۰۹۰', 'شناسه‌ی داخلی تکراری است', 'برای این کالا شناسه‌ی یکتای تازه بگذارید.'],
    ['۵۸', 'KS-۱۱۰۲', 'موجودی عدد نیست', 'موجودی را فقط با عدد بنویسید، مثلاً ۱۲.'],
    ['۷۱', 'KS-۱۱۱۵', 'گارانتی خالی است', 'گارانتی یا ضمانت سلامت را بنویسید؛ اگر ندارد، همان را روشن بنویسید.'],
    ['۹۶', 'KS-۱۱۳۰', 'عنوان کالا خیلی کوتاه است', 'برند و ویژگی اصلی کالا را به عنوان اضافه کنید.'],
  ];
  const body = `
  ${intro('نتیجه‌ی بررسی فایل «کالاهای آشپزخانه و ظروف» که امروز بارگذاری کردید. ردیف‌های درست ثبت شده‌اند و کالاهای تازه مانند ثبت تکی به صف بررسی می‌روند.')}
  <div class="grid grid--4 mb">
    ${statCard('همه‌ی ردیف‌های فایل', fa(128), 'فایل آشپزخانه و ظروف')}
    ${statCard('ثبت‌شده و در صف بررسی', fa(119), 'نتیجه‌ی بررسی با اعلان پنل خبر داده می‌شود')}
    ${statCard('نیازمند اصلاح', fa(9), 'فقط همین ردیف‌ها را اصلاح کنید')}
    ${statCard('پیشرفت ثبت', pct(93), 'از ردیف‌های فایل')}
  </div>
  <div class="progress mb" style="height:12px"><i style="width:93%"></i></div>
  ${card('ردیف‌های نیازمند اصلاح', tbl(['ردیف فایل', 'شناسه‌ی داخلی', 'مورد نیازمند اصلاح', 'چطور اصلاحش کنید'],
    errors.map(([a, b, c, d]) => `<tr><td class="num">${a}</td><td>${b}</td>
      <td>${badge(c, 'warn')}</td><td class="muted" style="min-width:240px">${d}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${errors.map(([a, b, c, d]) => mListCard({
        title: 'ردیف ' + a + ' فایل', sub: 'شناسه‌ی داخلی: ' + b, badgeHtml: badge(c, 'warn'),
        meta: [['چطور اصلاحش کنید', d]],
      })).join('')}</div>`),
    `<button class="btn btn--line" type="button" data-demo-toast="فایل ردیف‌های نیازمند اصلاح آماده شد.">${icon('download')} دانلود فایل اصلاح</button>`,
    'سه ردیف دیگر هم در فایل اصلاح آمده است.')}
  <div style="${COLS}" class="mt">
    ${card('بارگذاری فایل اصلاح‌شده', `
      ${uploadBox('فایل اصلاح‌شده را انتخاب کنید', 'فقط ردیف‌های اصلاح‌شده را بفرستید؛ کالاهای ثبت‌شده دوباره ساخته نمی‌شوند')}
      <form data-demo-form data-toast="فایل اصلاح‌شده دریافت شد و ردیف‌هایش برای بررسی رفت." class="mt">
        <button class="btn btn--primary" type="submit">فرستادن فایل اصلاح‌شده</button></form>`)}
    ${alertBox('ok', 'مورد نیازمند اصلاح چند ردیف، بقیه‌ی فایل را از بین نمی‌برد. هر ردیف جدا بررسی می‌شود و شما فقط همان ردیف‌ها را اصلاح می‌کنید و دوباره می‌فرستید.')}
  </div>`;
  return P('seller/bulk-upload/', 'نتیجه‌ی بارگذاری گروهی', body);
}

function pricingStock() {
  const rows = SHOP_PRODUCTS.slice(0, 8);
  const body = `
  ${intro('قیمت، قیمت ویژه و موجودی هر کالا را همین‌جا عوض کنید؛ تغییرها همان لحظه روی سایت اثر می‌گذارد. قیمت ویژه تاریخ شروع و پایان دارد و پس از پایان، قیمت به حالت پایه برمی‌گردد.',
    `<button class="btn btn--line" type="button" data-open-modal="modal-bulk-price">ویرایش گروهی</button>`)}
  ${toolbar('جست‌وجو با نام کالا یا شناسه‌ی داخلی',
    seg(['همه', 'کم‌موجودی', 'دارای قیمت ویژه', 'ناموجود'], 0, 'seller/pricing-stock/'))}
  <form data-demo-form data-toast="قیمت و موجودی تازه ذخیره شد و روی سایت اثر گذاشت.">
  ${tbl(['کالا', 'قیمت پایه (تومان)', 'قیمت ویژه', 'موجودی', 'هشدار موجودی کم', 'کمیسیون و خالص شما', 'فعال'],
    rows.map((p, i) => `<tr><td>${thumbCell(p)}</td>
      <td><input class="input" value="${fa(p.price)}" style="min-height:42px;min-width:140px" aria-label="قیمت پایه"></td>
      <td>${i === 0 ? `<input class="input" value="${fa(6200000)}" style="min-height:42px;min-width:130px" aria-label="قیمت ویژه">
        <div class="small muted mt-s">تا ۳۰ آذر ۱۴۰۵</div>` : '<span class="muted">ندارد</span>'}</td>
      <td><input class="input" value="${fa(p.stock)}" style="min-height:42px;width:84px" aria-label="موجودی"></td>
      <td><input class="input" value="${fa(5)}" style="min-height:42px;width:84px" aria-label="آستانه‌ی هشدار"></td>
      <td>${pct(p.rate)}<div class="small muted">خالص: ${toman(p.price - Math.round(p.price * p.rate / 100))}</div></td>
      <td><label class="switch"><input type="checkbox" checked aria-label="فعال بودن کالا"><span class="tr"></span></label></td></tr>`), 'seller-deskonly')}
  ${mOnly(`<div class="seller-cards">${rows.map((p, i) => `<article class="seller-lcard seller-pricecard">
    <div class="seller-lcard__top"><img class="seller-lcard__img" src="${img(p.img)}" alt="">
      <div class="seller-lcard__tx"><strong>${p.name}</strong><span>شناسه‌ی داخلی: ${p.sku} · کمیسیون ${pct(p.rate)}</span></div>
      <label class="switch"><input type="checkbox" checked aria-label="فعال بودن ${p.name}"><span class="tr"></span></label></div>
    <div class="seller-pricecard__grid">
      ${field('قیمت پایه (تومان)', inp(fa(p.price), '', 'inputmode="numeric"'))}
      ${field('قیمت ویژه (تومان)', i === 0 ? inp(fa(6200000), '', 'inputmode="numeric"') : inp('', 'ندارد', 'inputmode="numeric"'),
        i === 0 ? 'تا ۳۰ آذر ۱۴۰۵' : '')}
      ${field('موجودی', inp(fa(p.stock), '', 'inputmode="numeric"'))}
      ${field('هشدار موجودی کم', inp(fa(5), '', 'inputmode="numeric"'))}
    </div>
    <p class="seller-pricecard__net">مبلغ خالص شما از هر فروش: <strong>${toman(p.price - Math.round(p.price * p.rate / 100))}</strong></p>
  </article>`).join('')}</div>`)}
  <div class="row row--between mt seller-form-actions">
    <span class="small muted">قیمت خط‌خورده روی سایت فقط وقتی نشان داده می‌شود که قیمت پایه واقعی بوده باشد؛ سابقه‌ی قیمت هر کالا نگه داشته می‌شود.</span>
    <button class="btn btn--primary" type="submit">ذخیره‌ی قیمت و موجودی</button>
  </div></form>
  <div style="${COLS}" class="mt">
    ${card('محل‌های نگهداری و انبارها', `
      ${[['انبار اصلی، تهران، میدان ونک', '۱۲ کالا · ارسال به تهران و اصفهان'], ['انبار دوم، تهران، شهرک صنعتی شمس‌آباد', '۶ کالا · کالاهای حجیم']]
        .map(([t, s]) => `<div class="row row--between" style="padding:13px 0;border-bottom:1px solid var(--line)">
          <div><strong style="color:var(--navy);display:block">${t}</strong><span class="small muted">${s}</span></div>
          <button class="btn btn--line" type="button" data-demo-toast="ویرایش انبار در نسخه‌ی بررسی طراحی نمونه است.">ویرایش</button></div>`).join('')}
      <button class="btn btn--line mt-s" type="button" data-demo-toast="افزودن محل نگهداری در نسخه‌ی بررسی طراحی نمونه است.">${icon('plus')} افزودن محل نگهداری</button>
      <p class="small muted mt-s" style="line-height:1.9">موجودی هر محل جدا نگه داشته می‌شود و سفارش بر اساس محل دارای موجودی و محدوده‌ی ارسال مدیریت می‌شود.</p>`)}
    ${card('موجودی چطور کار می‌کند؟', `<ul class="muted" style="display:grid;gap:11px;line-height:1.95;font-size:14.5px">
      <li>وقتی خریدار پرداخت می‌کند، موجودی همان لحظه کم می‌شود تا یک کالا به دو خریدار فروخته نشود.</li>
      <li>اگر سفارش لغو شود یا کالای مرجوعی سالم برگردد، موجودی خودکار برمی‌گردد.</li>
      <li>کالای ناموجود خودکار از خرید خارج می‌شود و پیشنهاد شما به‌عنوان ناموجود دیده می‌شود.</li>
      <li>وقتی موجودی به آستانه‌ی هشدار برسد، در داشبورد و با اعلان خبرتان می‌کنیم.</li></ul>`)}
  </div>
  ${modal('modal-bulk-price', 'ویرایش گروهی قیمت و موجودی', `
    <form data-demo-form data-toast="ویرایش گروهی روی کالاهای انتخاب‌شده اعمال شد.">
      ${field('کالاهای انتخاب‌شده', inp('۸ کالا از دسته‌ی آشپزخانه و ظروف'))}
      ${field('تغییر قیمت', sel(['کاهش ۵ درصدی قیمت پایه', 'افزایش ۵ درصدی قیمت پایه', 'قیمت ویژه‌ی ۱۰ درصدی تا پایان ماه']))}
      ${field('تغییر موجودی', sel(['بدون تغییر', 'افزودن ۱۰ عدد به موجودی هر کالا', 'یکسان کردن موجودی با فایل انبار']))}
      <button class="btn btn--navy btn--block" type="submit">اعمال ویرایش گروهی</button>
    </form>`)}`;
  return P('seller/pricing-stock/', 'قیمت، تخفیف و موجودی', body);
}

/* ===== سفارش و ارسال ===== */
function orders() {
  const statuses = ['همه', 'تازه', 'در حال آماده‌سازی', 'آماده‌ی ارسال', 'در حال ارسال', 'تحویل‌شده', 'لغوشده'];
  const tableFor = list => list.length ? tbl(['سفارش', 'خریدار و شهر', 'قلم‌ها', 'مبلغ سفارش', 'پرداخت', 'وضعیت', 'مهلت و اقدام'],
    list.map(o => `<tr>
      <td><a class="link" href="${url('seller/order/')}">${faCode(o.id)}</a><div class="small muted">${o.date}</div></td>
      <td>${o.buyer}<div class="small muted">${o.city}</div></td>
      <td class="muted" style="min-width:190px">${orderItemsText(o)}</td>
      <td class="num">${toman(orderTotal(o))}</td><td>${o.pay}</td>
      <td>${stBadge(o.status)}</td>
      <td class="muted" style="min-width:150px">${o.due}<div class="mt-s"><a class="btn btn--line" href="${url('seller/order/')}">جزئیات سفارش</a></div></td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${list.map(orderCardM).join('')}</div>`)
    : '<p class="muted seller-empty" style="padding:18px 4px">در این وضعیت سفارشی ندارید. سفارش تازه که بیاید همین‌جا و با پیامک خبرتان می‌کنیم.</p>';
  const body = `
  ${intro('سفارش پس از پرداخت خریدار این‌جا دیده می‌شود. اگر سبد خریدار کالای چند فروشنده داشته باشد، هر فروشنده فقط قلم‌های خودش را می‌بیند. روش پرداخت هر سفارش روشن نوشته شده و در سفارش قسطی، نام تأمین‌کننده‌ی اعتبار هم آمده است.',
    `<a class="btn btn--line" href="${url('seller/shipping/')}">ارسال و رهگیری</a>
     <a class="btn btn--primary" href="${url('seller/shipping-label/')}">${icon('print')} چاپ برچسب سفارش‌های آماده</a>`)}
  <div class="grid grid--4 mb">
    ${statCard('سفارش تازه', fa(5), 'منتظر تأیید شما')}
    ${statCard('در حال آماده‌سازی', fa(3), 'مهلت ارسال هر کدام روی سفارش دیده می‌شود')}
    ${statCard('آماده‌ی ارسال', fa(3), 'برچسب و کد رهگیری می‌خواهد')}
    ${statCard('فروش ۳۰ روز', '۸۴۲ میلیون تومان', fa(47) + ' سفارش')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی سفارش، نام خریدار یا کد رهگیری',
    `${sel(['همه‌ی شهرها', 'تهران', 'اصفهان'], 0, 'seller-deskonly')}${sel(['همه‌ی پرداخت‌ها', 'نقدی', 'قسطی، بانک تجارت', 'قسطی، بانک مهر', 'قسطی، دیجی‌پی', 'قسطی، تارا'], 0, 'seller-deskonly')}
     <button class="btn btn--line seller-monly-btn" type="button" data-open-sheet="seller-orders-filter">${icon('filter')} فیلتر شهر و پرداخت</button>`)}
  ${filterSheet('seller-orders-filter', 'فیلتر سفارش‌ها', [
    ['شهر خریدار', ['همه‌ی شهرها', 'تهران', 'اصفهان'], 0],
    ['روش پرداخت', ['همه‌ی پرداخت‌ها', 'نقدی', 'قسطی، بانک تجارت', 'قسطی، بانک مهر', 'قسطی، دیجی‌پی', 'قسطی، تارا'], 0],
  ])}
  <section>
    <div style="overflow-x:auto" class="mb seller-tabs-wrap"><div class="tabs seller-tabs" role="tablist" aria-label="وضعیت سفارش" style="width:max-content;max-width:none">
      ${statuses.map((s, i) => `<button type="button" role="tab" class="tab${i === 0 ? ' on' : ''}" data-panel="ord-${i}" style="white-space:nowrap">${s}${s === 'تازه' ? ' (۵)' : ''}</button>`).join('')}
    </div></div>
    ${statuses.map((s, i) => `<div data-tab-panel="ord-${i}"${i ? ' hidden' : ''}>${tableFor(s === 'همه' ? ORDERS_S : ORDERS_S.filter(o => o.status === s))}</div>`).join('')}
  </section>
  <div class="alert alert--info mt"><span>سفارش تازه را در مهلت اعلام‌شده تأیید کنید؛ تأیید یعنی کالا موجود است و در زمان تعهدشده ارسال می‌شود. اگر نتوانستید سفارشی را انجام دهید، همان‌جا با دلیل روشن لغوش کنید تا خریدار معطل نماند و پولش برگردد.</span></div>`;
  return P('seller/orders/', 'سفارش‌های فروشنده', body);
}

function orderDetail() {
  const o = ORDERS_S[0];
  const total = orderTotal(o);
  const commission = o.items.reduce((s, [id, q]) => s + Math.round(sp(id).price * q * sp(id).rate / 100), 0);
  const body = `
  ${subhead('سفارش ' + faCode(o.id), 'seller/orders/', `<a class="icon-btn" href="${url('seller/shipping-label/')}" aria-label="چاپ برچسب ارسال">${icon('print')}</a>`)}
  ${intro('سفارش <strong class="num">' + faCode(o.id) + '</strong> در ' + o.date + ' ثبت و پرداخت شده است. مهلت تأیید این سفارش تا امروز ساعت ۱۸ است و زمان آماده‌سازی تعهدشده ۱ تا ۳ روز کاری است.',
    `${stBadge(o.status)}<a class="btn btn--line" href="${url('seller/invoice-print/')}">${icon('print')} چاپ فاکتور</a>
     <a class="btn btn--line" href="${url('seller/shipping-label/')}">${icon('print')} برچسب ارسال</a>`)}
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${card('قلم‌های سفارش', tbl(['کالا', 'تعداد', 'قیمت واحد', 'جمع'],
        o.items.map(([id, q]) => { const p = sp(id); return `<tr><td>${thumbCell(p, 'گارانتی: ' + p.warranty)}</td>
          <td>${fa(q)}</td><td>${toman(p.price)}</td><td class="num">${toman(p.price * q)}</td></tr>`; }), 'seller-deskonly')
        + mOnly(`<div class="seller-cards">${o.items.map(([id, q]) => { const p = sp(id); return mListCard({
            title: p.name, sub: 'گارانتی: ' + p.warranty, imgSrc: img(p.img),
            meta: [['تعداد', fa(q) + ' عدد'], ['قیمت واحد', toman(p.price)], ['جمع', toman(p.price * q)]],
          }); }).join('')}</div>`))}
      ${card('آماده‌سازی و ارسال این سفارش', `
        <div data-checklist>
          <div class="row row--between"><strong style="color:var(--navy)">چک‌لیست آماده‌سازی</strong><span class="small muted" data-ck-count>۱ از ۴</span></div>
          <div class="bar"><i data-ck-bar style="width:25%"></i></div>
          <ul>
            <li><button type="button" class="ck on" aria-pressed="true">بررسی سلامت و کامل بودن کالا</button></li>
            <li><button type="button" class="ck" aria-pressed="false">بسته‌بندی امن و گذاشتن برگه‌ی بسته‌بندی داخل بسته</button></li>
            <li><button type="button" class="ck" aria-pressed="false">چاپ و چسباندن برچسب ارسال روی بسته</button></li>
            <li><button type="button" class="ck" aria-pressed="false">تحویل به پیک و ثبت کد رهگیری</button></li>
          </ul>
        </div>
        <form id="seller-order-form" data-demo-form data-toast="کد رهگیری ثبت شد و وضعیت سفارش برای خریدار به‌روز شد." class="mt">
          <div class="grid grid--2">
            ${field('روش ارسال', sel(['پیک دوسر سود، تهران', 'پست پیشتاز', 'باربری برای کالای حجیم', 'تحویل حضوری با تأیید خریدار']))}
            ${field('کد رهگیری مرسوله', inp('', 'کد رهگیری را این‌جا بنویسید'))}
          </div>
          <div class="row seller-form-actions">
            <button class="btn btn--primary seller-deskonly-btn" type="submit">تأیید سفارش و شروع آماده‌سازی</button>
            <button class="btn btn--line" type="button" data-open-modal="modal-cancel">لغو سفارش با دلیل</button>
          </div>
          <p class="small muted mt-s">سفارش بدون کد رهگیری معتبر، ارسال‌شده حساب نمی‌شود. اگر با پیک یا روش حضوری می‌فرستید، روش تحویل و زمان آن را ثبت کنید و تأیید تحویل از خریدار گرفته می‌شود.</p>
        </form>`)}
      ${card('تاریخچه‌ی وضعیت سفارش', timeline([
        ['done', 'پرداخت خریدار انجام شد', '۲۱ آذر ۱۴۰۵ ساعت ۹:۴۰ · پرداخت قسطی با بانک تجارت'],
        ['now', 'در انتظار تأیید شما', 'مهلت تأیید تا امروز ساعت ۱۸'],
        ['', 'آماده‌سازی و بسته‌بندی', 'پس از تأیید شما'],
        ['', 'ارسال و ثبت کد رهگیری', 'وضعیت مرسوله برای خریدار به‌روز می‌شود'],
        ['', 'تحویل به خریدار', 'پس از تحویل، مهلت ۷ روزه‌ی مرجوعی شروع می‌شود'],
      ]))}
    </div>
    <div style="display:grid;gap:20px">
      ${card('گیرنده و نشانی ارسال', `<dl class="kv" style="grid-template-columns:120px 1fr">
        <dt>گیرنده</dt><dd>سارا محمدی</dd>
        <dt>شهر</dt><dd>تهران</dd>
        <dt>نشانی</dt><dd>خیابان شریعتی، بالاتر از پل رومی، کوچه‌ی بهار، پلاک ۸، واحد ۳</dd>
        <dt>کد پستی</dt><dd>۱۹۳۹۶۵۴۳۲۱</dd>
        <dt>تماس گیرنده</dt><dd>۰۹۱۲ ۳۴۵ ۶۷۸۹</dd>
        <dt>یادداشت خریدار</dt><dd>لطفاً پیش از ارسال تماس بگیرید.</dd></dl>
        <p class="small muted mt-s">شماره‌ی تماس خریدار فقط برای هماهنگی ارسال همین سفارش در دسترس است.</p>`)}
      ${card('ریز مالی این سفارش', `
        ${moneyLine('مبلغ کالاها', toman(total))}
        ${moneyLine('هزینه‌ی ارسال برای خریدار', '<span class="free-ship">رایگان</span>')}
        ${moneyLine('روش پرداخت', 'قسطی، بانک تجارت')}
        ${moneyLine('کمیسیون دوسر سود', toman(commission))}
        ${moneyLine('مبلغ خالص شما', toman(total - commission), true)}
        <p class="small muted mt-s" style="line-height:1.9">ارسال این سفارش رایگان است، چون مبلغ آن بالای ۵ میلیون تومان است. در خرید قسطی شما درگیر قسط‌های خریدار نیستید و پولتان طبق قرارداد همکاری تسویه می‌شود.</p>`)}
    </div>
  </div>
  ${modal('modal-cancel', 'لغو این سفارش', `
    <form data-demo-form data-toast="سفارش لغو شد و به خریدار خبر داده شد.">
      ${field('دلیل لغو', sel(['موجودی کالا تمام شده است', 'کالا آسیب دیده است', 'دلیل دیگر']))}
      ${field('توضیح برای خریدار', `<textarea class="input" rows="3" placeholder="با زبان روشن و مهربان برای خریدار بنویسید چه اتفاقی افتاده است."></textarea>`)}
      <p class="small muted" style="line-height:1.9">پول خریدار برگردانده می‌شود و لغو در شاخص فروشگاهتان ثبت می‌شود. لغو زودهنگام، اثر سبک‌تری از لغو دیرهنگام دارد.</p>
      <button class="btn btn--navy btn--block mt-s" type="submit">ثبت لغو سفارش</button>
    </form>`)}
  ${actionBar('مبلغ سفارش', toman(total),
    `<button class="btn btn--primary" type="submit" form="seller-order-form">تأیید سفارش</button>`)}`;
  return P('seller/orders/', 'جزئیات سفارش فروشنده', body, { nav: false, cls: 'seller-subpage' });
}

function invoicePrint() {
  const o = ORDERS_S[0];
  const total = orderTotal(o);
  const commission = o.items.reduce((s, [id, q]) => s + Math.round(sp(id).price * q * sp(id).rate / 100), 0);
  const body = `${FIX}<section class="page"><div class="wrap">
    <div class="row row--between mb no-print">
      <div><h1 style="font-size:26px">چاپ فاکتور سفارش ${faCode(o.id)}</h1>
      <p class="muted mt-s">برگه‌ی بسته‌بندی را داخل بسته بگذارید و نسخه‌ی فاکتور را برای حسابداری خودتان نگه دارید.</p></div>
      <div class="row"><a class="btn btn--line" href="${url('seller/order/')}">بازگشت به سفارش</a>
      <button class="btn btn--primary" type="button" onclick="window.print()">${icon('print')} چاپ فاکتور</button></div>
    </div>
    <div class="print-sheet">
      <div class="row row--between" style="align-items:flex-start;border-bottom:2px solid var(--navy);padding-bottom:20px">
        <div class="row"><img src="${root()}assets/logo/2sarsoud-logo.svg" alt="دوسر سود" width="110" height="42">
          <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:19px;display:block">فاکتور فروش</strong>
          <span class="small muted">بازار آنلاین کالای خانه و جهیزیه</span></div></div>
        <dl class="kv" style="grid-template-columns:110px auto;font-size:13.5px">
          <dt>شماره‌ی فاکتور</dt><dd>INV-۱۰۵۲۱</dd>
          <dt>شماره‌ی سفارش</dt><dd>${faCode(o.id)}</dd>
          <dt>تاریخ صدور</dt><dd>۲۱ آذر ۱۴۰۵</dd></dl>
      </div>
      <div class="grid grid--2 mt">
        <div><h2 style="font-size:16px;margin-bottom:10px">فروشنده</h2>
          <dl class="kv" style="grid-template-columns:110px 1fr;font-size:14px">
            <dt>نام فروشگاه</dt><dd>فروشگاه خانه‌ی سبز</dd>
            <dt>شهر</dt><dd>تهران</dd>
            <dt>نشانی</dt><dd>خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴</dd>
            <dt>کد اقتصادی</dt><dd>ثبت‌شده در پرونده‌ی فروشنده</dd></dl></div>
        <div><h2 style="font-size:16px;margin-bottom:10px">خریدار</h2>
          <dl class="kv" style="grid-template-columns:110px 1fr;font-size:14px">
            <dt>نام</dt><dd>سارا محمدی</dd>
            <dt>شهر</dt><dd>تهران</dd>
            <dt>نشانی</dt><dd>خیابان شریعتی، کوچه‌ی بهار، پلاک ۸، واحد ۳</dd>
            <dt>روش پرداخت</dt><dd>قسطی، بانک تجارت</dd></dl></div>
      </div>
      <div class="mt">${tbl(['ردیف', 'شرح کالا', 'تعداد', 'قیمت واحد (تومان)', 'جمع (تومان)'],
        o.items.map(([id, q], i) => { const p = sp(id); return `<tr><td>${fa(i + 1)}</td>
          <td><strong style="color:var(--navy)">${p.name}</strong><div class="small muted">گارانتی: ${p.warranty}</div></td>
          <td>${fa(q)}</td><td>${fa(p.price)}</td><td class="num">${fa(p.price * q)}</td></tr>`; }))}</div>
      <div style="max-width:420px;margin-right:auto" class="mt">
        ${moneyLine('جمع کالاها', toman(total))}
        ${moneyLine('هزینه‌ی ارسال', 'رایگان، بالای ۵ میلیون تومان')}
        ${moneyLine('مبلغ پرداختی خریدار', toman(total), true)}
        ${moneyLine('کمیسیون دوسر سود (نسخه‌ی فروشنده)', toman(commission))}
        ${moneyLine('مبلغ خالص فروشنده', toman(total - commission))}
      </div>
      <hr class="divider">
      <p class="small muted" style="line-height:1.95">خریدار تا ۷ روز پس از تحویل می‌تواند درخواست مرجوعی ثبت کند. پشتیبانی دوسر سود شبانه‌روزی پاسخ‌گوست: تلفن ۰۲۱-۸۲۸۰۴۹۸۰ تا ۸۴. این فاکتور نمونه‌ی نسخه‌ی بررسی طراحی است و داده‌های آن نمونه‌اند.</p>
      <div class="row row--between mt" style="align-items:flex-end">
        <span class="small muted">مهر و امضای فروشنده</span>
        <span class="small muted" dir="ltr">2sarsod.com</span>
      </div>
    </div>
  </div></section>`;
  return B('چاپ فاکتور', body, 'seller-print');
}

function shippingLabel() {
  const barcode = `<div aria-hidden="true" style="height:74px;border-radius:6px;background:repeating-linear-gradient(to left,#10151d 0 3px,#fff 3px 6px,#10151d 6px 7px,#fff 7px 12px,#10151d 12px 16px,#fff 16px 19px)"></div>`;
  const body = `${FIX}<section class="page"><div class="wrap">
    <div class="row row--between mb no-print">
      <div><h1 style="font-size:26px">برچسب ارسال سفارش DS-۱۰۵۱۸</h1>
      <p class="muted mt-s">برچسب با چاپگر معمولی و چاپگر لیبل هر دو چاپ می‌شود. برچسب چند سفارش را هم می‌توانید یکجا چاپ کنید.</p></div>
      <div class="row"><a class="btn btn--line" href="${url('seller/shipping/')}">بازگشت به ارسال و رهگیری</a>
      <button class="btn btn--primary" type="button" onclick="window.print()">${icon('print')} چاپ برچسب</button></div>
    </div>
    <div class="print-sheet" style="width:min(640px,100%)">
      <div class="row row--between" style="border-bottom:2px solid var(--navy);padding-bottom:16px">
        <img src="${root()}assets/logo/2sarsoud-logo.svg" alt="دوسر سود" width="96" height="37">
        <div style="text-align:left">${badge('کالای حجیم، پس‌کرایه', 'warn')}
          <div class="small muted mt-s">هزینه‌ی ارسال هنگام تحویل از گیرنده گرفته می‌شود</div></div>
      </div>
      <div class="mt">
        <p class="small muted">گیرنده</p>
        <h2 style="font-size:26px;margin:6px 0">مریم احمدی</h2>
        <p style="font-size:17px;line-height:2">اصفهان، خیابان مرداویج، کوچه‌ی گل‌ها، پلاک ۱۴، واحد ۲</p>
        <p class="muted">کد پستی: ۸۱۷۴۶۵۴۳۲۱ · تماس گیرنده: ۰۹۱۳ ۴۵۶ ۷۸۹۰</p>
      </div>
      <hr class="divider">
      <div class="grid grid--2">
        <div><p class="small muted">فرستنده</p>
          <strong style="color:var(--navy);display:block;margin:6px 0">فروشگاه خانه‌ی سبز</strong>
          <p class="muted" style="line-height:1.9">تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴</p></div>
        <dl class="kv" style="grid-template-columns:110px 1fr;font-size:14px">
          <dt>شماره‌ی سفارش</dt><dd>DS-۱۰۵۱۸</dd>
          <dt>کالا</dt><dd>مبل راحتی سه‌نفره، ۱ عدد</dd>
          <dt>وزن بسته</dt><dd>۴۸ کیلوگرم</dd>
          <dt>ابعاد بسته</dt><dd>۲۱۵ × ۹۵ × ۹۰ سانتی‌متر</dd>
          <dt>روش ارسال</dt><dd>باربری، تحویل در اصفهان</dd></dl>
      </div>
      <hr class="divider">
      ${barcode}
      <p class="num" style="text-align:center;margin-top:10px;letter-spacing:2px">کد رهگیری: ۲۴۸۱۰۵۱۸۹۶۳۲</p>
      <p class="small muted" style="text-align:center;margin-top:8px">برچسب نمونه‌ی نسخه‌ی بررسی طراحی است.</p>
    </div>
  </div></section>`;
  return B('برچسب ارسال', body, 'seller-print');
}

function shipping() {
  const shipments = [
    ['DS-۱۰۵۱۵', 'علی کریمی، تهران', 'پیک دوسر سود', '۲۴۸۱۰۵۱۵۷۷۱۰', 'آماده‌ی ارسال', 'تحویل به پیک امروز'],
    ['DS-۱۰۵۱۸', 'مریم احمدی، اصفهان', 'باربری، کالای حجیم پس‌کرایه', '۲۴۸۱۰۵۱۸۹۶۳۲', 'در حال آماده‌سازی', 'تعهد ارسال تا ۲۴ آذر'],
    ['DS-۱۰۵۱۱', 'زهرا حسینی، تهران', 'پست پیشتاز', '۲۴۸۱۰۵۱۱۲۰۴۵', 'در حال ارسال', 'در مرکز توزیع تهران'],
    ['DS-۱۰۵۰۷', 'رضا موسوی، اصفهان', 'باربری', '۲۴۸۱۰۵۰۷۶۶۱۸', 'تحویل‌شده', 'تحویل در ۲۰ آذر'],
    ['DS-۱۰۵۰۲', 'نگار صادقی، تهران', 'پیک دوسر سود', '۲۴۸۱۰۵۰۲۳۳۹۰', 'تحویل‌شده', 'تحویل در ۱۹ آذر'],
  ];
  const body = `
  ${intro('کالا را از انبار خودتان ارسال می‌کنید و وضعیت مرسوله از راه کد رهگیری در پنل شما و صفحه‌ی سفارش خریدار به‌روز می‌شود. محدوده‌ی ارسال پلتفرم تهران و اصفهان است.',
    `<a class="btn btn--primary" href="${url('seller/shipping-label/')}">${icon('print')} چاپ گروهی برچسب‌ها</a>`)}
  <div class="grid grid--4 mb">
    ${statCard('آماده‌ی ارسال', fa(3), 'برچسب و کد رهگیری می‌خواهد')}
    ${statCard('در راه', fa(6), 'وضعیتشان خودکار به‌روز می‌شود')}
    ${statCard('تحویل‌شده‌ی این هفته', fa(14), 'ارسال به‌موقع ' + pct(96))}
    ${statCard('نیازمند پیگیری', fa(1), 'پرونده‌ی پیگیری داخل همان سفارش باز است')}
  </div>
  ${card('مرسوله‌ها', tbl(['سفارش', 'گیرنده و شهر', 'روش ارسال', 'کد رهگیری', 'وضعیت', 'توضیح'],
    shipments.map(([a, b, c, d, e, f]) => `<tr><td><a class="link" href="${url('seller/order/')}">${a}</a></td>
      <td>${b}</td><td class="muted" style="min-width:170px">${c}</td><td class="num">${d}</td>
      <td>${stBadge(e)}</td><td class="muted">${f}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${shipments.map(([a, b, c, d, e, f]) => mListCard({
        title: 'سفارش ' + a, sub: b, badgeHtml: stBadge(e),
        meta: [['روش ارسال', c], ['کد رهگیری', d], ['توضیح', f]],
        actions: `<a class="btn btn--line" href="${url('seller/order/')}">جزئیات سفارش</a>
          <a class="btn btn--line" href="${url('seller/shipping-label/')}">${icon('print')} برچسب ارسال</a>`,
      })).join('')}</div>`))}
  <div style="${COLS}" class="mt">
    ${card('ثبت کد رهگیری سفارش آماده', `
      <form data-demo-form data-toast="کد رهگیری ثبت شد و سفارش ارسال‌شده حساب شد.">
        <div class="grid grid--2">
          ${field('سفارش', sel(['DS-۱۰۵۱۵، علی کریمی، تهران', 'DS-۱۰۵۱۸، مریم احمدی، اصفهان']))}
          ${field('روش ارسال', sel(['پیک دوسر سود', 'پست پیشتاز', 'باربری برای کالای حجیم', 'ارسال اکسپرس']))}
        </div>
        ${field('کد رهگیری', inp('', 'کد رهگیری مرسوله را بنویسید'), 'سفارش بدون کد رهگیری معتبر، ارسال‌شده حساب نمی‌شود.')}
        <button class="btn btn--navy" type="submit">ثبت کد رهگیری و اعلام ارسال</button>
      </form>`)}
    ${card('قواعد هزینه‌ی ارسال برای خریدار', `<ul class="muted" style="display:grid;gap:11px;line-height:1.95;font-size:14.5px">
      <li><strong style="color:var(--navy)">بالای ۵ میلیون تومان:</strong> ارسال برای خریدار رایگان است.</li>
      <li><strong style="color:var(--navy)">زیر ۵ میلیون تومان:</strong> پس‌کرایه است و خریدار هزینه را هنگام تحویل می‌پردازد.</li>
      <li><strong style="color:var(--navy)">کالای حجیم:</strong> همیشه پس‌کرایه است و جمع‌آوری و تحویل آن هماهنگ انجام می‌شود.</li>
      <li><strong style="color:var(--navy)">ارسال اکسپرس:</strong> برای مسیرهایی که پشتیبانی می‌کنید در دسترس است و هزینه و زمانش پیش از خرید به خریدار نشان داده می‌شود.</li>
      <li>تاریخ تعهد و تاریخ واقعی ارسال هر سفارش ثبت می‌شود و ارسال دیرتر از تعهد در شاخص ارسال به‌موقع شما اثر می‌گذارد.</li></ul>`)}
  </div>`;
  return P('seller/shipping/', 'ارسال و رهگیری', body);
}

function returns() {
  const reqs = [
    ['RT-۳۱۲', 'DS-۱۰۵۰۲', 'نگار صادقی', 'سرویس روتختی دونفره', 'پشیمانی از خرید', 'در حال بررسی', '۱۸ ساعت از مهلت پاسخ مانده'],
    ['RT-۳۰۸', 'DS-۱۰۴۹۵', 'امیر رضایی', 'قهوه‌ساز پارس خزر', 'خرابی یا نقص کالا', 'تأییدشده', 'در حال جمع‌آوری از خریدار'],
    ['RT-۳۰۱', 'DS-۱۰۴۸۸', 'زهرا حسینی', 'فرش ماشینی ۶ متری', 'مغایرت با توضیح و عکس', 'در حال بررسی', 'کالا رسیده و در مهلت ۷۲ ساعت بازرسی است'],
    ['RT-۲۹۴', 'DS-۱۰۴۷۰', 'علی کریمی', 'سرویس غذاخوری چینی', 'آسیب در ارسال', 'بسته‌شده', 'بازپرداخت انجام و رسیدش در پنل هست'],
  ];
  const body = `
  ${intro('خریدار تا ۷ روز پس از تحویل می‌تواند درخواست مرجوعی ثبت کند. شما ظرف ۴۸ ساعت از ثبت درخواست پاسخ می‌دهید و کالای برگشتی را ظرف ۷۲ ساعت پس از رسیدن بازرسی می‌کنید.')}
  <div class="grid grid--4 mb">
    ${statCard('منتظر پاسخ شما', fa(1), '۱۸ ساعت از مهلت ۴۸ ساعت مانده')}
    ${statCard('در حال جمع‌آوری', fa(1), 'برچسب برگشتی با کد رهگیری ساخته شده')}
    ${statCard('در بازرسی', fa(1), 'مهلت بازرسی ۷۲ ساعت')}
    ${statCard('نرخ مرجوعی ۳۰ روز', pct(3), 'از ' + fa(47) + ' سفارش')}
  </div>
  ${card('درخواست‌های مرجوعی و اختلاف', tbl(['کد پیگیری', 'سفارش', 'خریدار', 'کالا', 'دلیل مرجوعی', 'وضعیت', 'توضیح'],
    reqs.map(([a, b, c, d, e, f, g]) => `<tr><td class="num">${a}</td><td>${b}</td><td>${c}</td>
      <td style="min-width:170px">${d}</td><td class="muted">${e}</td><td>${stBadge(f)}</td>
      <td class="muted" style="min-width:190px">${g}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${reqs.map(([a, b, c, d, e, f, g]) => mListCard({
        title: 'درخواست ' + a, sub: `${c} · سفارش ${b}`, badgeHtml: stBadge(f),
        meta: [['کالا', d], ['دلیل مرجوعی', e], ['توضیح', g]],
      })).join('')}</div>`))}
  <div style="${COLS}" class="mt">
    ${card('پاسخ به درخواست RT-۳۱۲', `
      <div class="row" style="align-items:flex-start;flex-wrap:nowrap">
        <img src="${img('bedding.webp')}" alt="" style="width:92px;height:78px;object-fit:cover;border-radius:11px;flex:none">
        <div><strong style="color:var(--navy);display:block">سرویس روتختی دونفره خانه‌ی سبز، سفید</strong>
          <span class="small muted">خریدار: نگار صادقی، تهران · دلیل: پشیمانی از خرید · عکس و توضیح خریدار پیوست شده است</span>
          <p class="muted mt-s" style="line-height:1.9">«رنگ روتختی با اتاقمان هماهنگ نشد. کالا باز نشده و بسته‌بندی‌اش سالم است.»</p></div>
      </div>
      <div class="alert alert--warn mt"><span>از مهلت ۴۸ ساعت پاسخ شما <strong>۱۸ ساعت</strong> مانده است. هزینه‌ی برگشت در این درخواست با خریدار است، چون دلیل مرجوعی پشیمانی از خرید است.</span></div>
      <form data-demo-form data-toast="پاسختان ثبت شد و به خریدار خبر داده شد." class="mt">
        <div class="row" style="gap:8px 22px">${check('درخواست را تأیید می‌کنم', true, true, 'ret')}${check('با دلیل مستند پاسخ می‌دهم', false, true, 'ret')}</div>
        ${field('پیام شما برای خریدار', `<textarea class="input" rows="3">سلام، درخواستتان را تأیید کردیم. همکاران ما برای جمع‌آوری کالا با شما هماهنگ می‌کنند و برچسب برگشتی برایتان ساخته می‌شود.</textarea>`)}
        <button class="btn btn--primary" type="submit">ثبت پاسخ مرجوعی</button>
      </form>`)}
    <div style="display:grid;gap:20px">
      ${card('هزینه‌ی برگشت با کیست؟', `<ul class="muted" style="display:grid;gap:11px;line-height:1.95;font-size:14.5px">
        <li>اگر کالا خراب، اشتباه یا مغایر با توضیح رسیده باشد، هزینه‌ی جمع‌آوری با فروشنده و برای خریدار رایگان است.</li>
        <li>اگر دلیل پشیمانی خریدار باشد، هزینه‌ی برگشت با خریدار است.</li>
        <li>برای کالای حجیم، جمع‌آوری از نشانی خریدار هماهنگ می‌شود و زمان آن به هر دو طرف خبر داده می‌شود.</li>
        <li>پس از بازرسی سالم کالا، بازپرداخت کامل انجام می‌شود و رسیدش در پنل هر سه طرف دیده می‌شود.</li></ul>`)}
      ${card('اگر اختلاف پیش آمد', `<p class="muted" style="line-height:1.95">هر دو طرف مدارک خود را در همان پرونده می‌گذارند: عکس، کد رهگیری، پیام‌ها و فاکتور. دوسر سود داوری می‌کند و تصمیم با دلیل در پرونده نوشته می‌شود. در مهلت اعلام‌شده در پرونده می‌توانید اعتراض کنید و سند تازه بگذارید.</p>`)}
    </div>
  </div>`;
  return P('seller/returns/', 'مرجوعی و اختلاف', body);
}

/* ===== مالی ===== */
function finance() {
  const cats = CATS.map(c => [c.name, COMMISSION[c.slug],
    { appliances: 387, furniture: 168, carpet: 68, kitchen: 118, bedroom: 56, lighting: 12, tv: 21, small: 12 }[c.slug]]);
  const body = `
  ${intro('تصویر کامل پول فروشگاهتان این‌جا دیده می‌شود. هر مبلغی که از حسابتان کم می‌شود عنوان و دلیل دارد و به سفارش، مرجوعی، جریمه یا خدمتی مشخص وصل است.',
    `<a class="btn btn--primary" href="${url('seller/settlement/')}">درخواست تسویه</a>`)}
  <div class="grid grid--4 mb">
    ${statCard('جمع فروش ۳۰ روز', '۸۴۲ میلیون تومان', fa(47) + ' سفارش')}
    ${statCard('کمیسیون ۳۰ روز', '۸۸٫۳ میلیون تومان', 'میانگین ٪۱۰٫۵ فروش')}
    ${statCard('موجودی قابل برداشت', toman(128450000), 'آماده‌ی درخواست تسویه')}
    ${statCard('پول در دوره‌ی نگهداری', toman(96300000), 'پس از تحویل و پایان مهلت مرجوعی آزاد می‌شود')}
  </div>
  <div style="${COLS}" class="mb">
    ${card('فروش ماه‌های گذشته', chart([['شهریور', 512], ['مهر', 588], ['آبان', 641], ['آذر تا امروز', 842]], 3),
      seg(['ماهانه', 'هفتگی'], 0, 'seller/finance/'), 'میلیون تومان')}
    ${card('سهم دسته‌ها از فروش', donutLegend('آذر<br>۱۴۰۵', CATS_LEGEND))}
  </div>
  ${card('جدول کمیسیون دسته‌ها و فروش شما', tbl(['دسته‌ی کالا', 'نرخ کمیسیون', 'فروش ۳۰ روز شما', 'کمیسیون این دسته'],
    cats.map(([name, rate, sales]) => `<tr><td><strong style="color:var(--navy)">${name}</strong></td>
      <td>${pct(rate)}</td><td>${sales ? fa(sales) + ' میلیون تومان' : 'فروشی در این دسته نداشته‌اید'}</td>
      <td class="num">${sales ? fa(Math.round(sales * rate / 100 * 10) / 10) + ' میلیون تومان' : '۰'}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="m-rows seller-rows">${cats.map(([name, rate, sales]) => `<div class="m-row m-row--plain">
        <span class="m-row__tx"><strong>${name}</strong>
        <small>فروش ۳۰ روز: ${sales ? fa(sales) + ' میلیون تومان' : 'فروشی در این دسته نداشته‌اید'} · کمیسیون: ${sales ? fa(Math.round(sales * rate / 100 * 10) / 10) + ' میلیون تومان' : '۰'}</small></span>
        ${badge(pct(rate), 'info')}</div>`).join('')}</div>`),
    '', 'کمیسیون دوسر سود بین ۵ تا ۲۵ درصد است و به دسته‌ی کالا بستگی دارد. نرخ هر سفارش بر اساس نرخ روز ثبت همان سفارش محاسبه می‌شود.')}
  ${card('ریز مالی سفارش‌های اخیر', tbl(['سفارش', 'مبلغ کالا', 'ارسال', 'پرداخت', 'نرخ و مبلغ کمیسیون', 'مبلغ خالص شما'],
    ORDERS_S.slice(0, 5).map(o => { const t = orderTotal(o);
      const c = o.items.reduce((s, [id, q]) => s + Math.round(sp(id).price * q * sp(id).rate / 100), 0);
      return `<tr><td><a class="link" href="${url('seller/order/')}">${faCode(o.id)}</a><div class="small muted">${o.date}</div></td>
        <td>${toman(t)}</td><td>${t >= 5000000 ? '<span class="free-ship">رایگان</span>' : 'پس‌کرایه'}</td>
        <td>${o.pay}</td><td>${toman(c)}</td><td class="num">${toman(t - c)}</td></tr>`; }), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${ORDERS_S.slice(0, 5).map(o => { const t = orderTotal(o);
        const c = o.items.reduce((s, [id, q]) => s + Math.round(sp(id).price * q * sp(id).rate / 100), 0);
        return mListCard({ title: 'سفارش ' + faCode(o.id), sub: o.date + ' · ' + o.pay,
          meta: [['مبلغ کالا', toman(t)], ['ارسال برای خریدار', t >= 5000000 ? 'رایگان' : 'پس‌کرایه'],
            ['کمیسیون دوسر سود', toman(c)], ['مبلغ خالص شما', toman(t - c)]],
          actions: `<a class="btn btn--line" href="${url('seller/order/')}">جزئیات سفارش</a>` });
      }).join('')}</div>`),
    `<a class="link" href="${url('seller/statement/')}">صورتحساب کامل</a>`)}
  <div class="alert alert--info mt"><span>ثبت‌نام و فعال‌سازی فروشگاه رایگان است و هزینه‌ی ماهانه‌ی ثابت از شما گرفته نمی‌شود. تسویه طبق قرارداد همکاری انجام می‌شود و در فروش قسطی، منتظر پرداخت قسط‌های خریدار نمی‌مانید.</span></div>`;
  return P('seller/finance/', 'مالی و کمیسیون', body);
}

function settlement() {
  const history = [
    ['ST-۹۸۴', '۱۴ آذر ۱۴۰۵', 96000000, 'واریزشده', '۲۴۸۱۰۹۸۴۵۵۱۲'],
    ['ST-۹۷۱', '۷ آذر ۱۴۰۵', 112300000, 'واریزشده', '۲۴۸۱۰۹۷۱۲۰۸۷'],
    ['ST-۹۵۸', '۳۰ آبان ۱۴۰۵', 88450000, 'واریزشده', '۲۴۸۱۰۹۵۸۷۷۴۱'],
    ['ST-۹۹۲', '۲۱ آذر ۱۴۰۵', 50000000, 'در حال بررسی', 'پس از واریز ثبت می‌شود'],
  ];
  const body = `
  ${intro('تسویه طبق قرارداد همکاری انجام می‌شود و به شبای ثبت‌شده‌ی شما واریز می‌شود. هر وقت موجودی قابل برداشت داشته باشید، می‌توانید درخواست تسویه‌ی دستی هم ثبت کنید.')}
  <div class="grid grid--4 mb">
    ${statCard('موجودی قابل برداشت', toman(128450000), 'پس از کسر درخواست در حال بررسی')}
    ${statCard('پول در دوره‌ی نگهداری', toman(96300000), 'با پایان مهلت مرجوعی آزاد می‌شود')}
    ${statCard('درخواست در حال بررسی', toman(50000000), 'مبلغ آن رزرو شده است')}
    ${statCard('جمع تسویه‌های انجام‌شده', '۱٫۲۴ میلیارد تومان', 'از آغاز همکاری')}
  </div>
  <div style="${COLS}" class="mb">
    ${card('درخواست تسویه‌ی دستی', `
      <form data-demo-form data-toast="درخواست تسویه‌تان ثبت شد و مبلغ آن رزرو شد.">
        ${field('مبلغ درخواست (تومان)', inp('۱۰۰٬۰۰۰٬۰۰۰', '', 'inputmode="numeric"'),
          'مبلغ درخواست تا پایان بررسی رزرو می‌شود تا همان مبلغ دوبار درخواست داده نشود.')}
        ${field('حساب مقصد', inp('شبا IR۱۲ ۰۵۴۰ ۲۱۰۰ ۰۰۱۲ ۳۴۵۶ ۷۸۹۰ ۱ · رضا احمدی'))}
        <div class="alert alert--info"><span>تسویه طبق قرارداد همکاری و پس از بررسی درخواست انجام می‌شود. وضعیت هر تسویه و کد پیگیری بانکی واریز، همین‌جا در پنلتان دیده می‌شود.</span></div>
        <button class="btn btn--primary btn--block mt" type="submit">ثبت درخواست تسویه</button>
      </form>`)}
    ${card('شبای تسویه‌ی شما', `
      <dl class="kv" style="grid-template-columns:140px 1fr">
        <dt>شماره‌ی شبا</dt><dd dir="ltr" style="text-align:right">IR۱۲ ۰۵۴۰ ۲۱۰۰ ۰۰۱۲ ۳۴۵۶ ۷۸۹۰ ۱</dd>
        <dt>صاحب حساب</dt><dd>رضا احمدی</dd>
        <dt>بانک</dt><dd>بانک تجارت</dd>
        <dt>وضعیت</dt><dd>${badge('تأییدشده', 'ok')}</dd></dl>
      <p class="small muted mt-s" style="line-height:1.9">پول فقط به حسابی واریز می‌شود که به نام خودتان یا شرکتتان است. تغییر شبا با احراز دوباره انجام می‌شود و تا پایان بررسی، تسویه به شبای تازه انجام نمی‌شود. برای درخواست تسویه و تغییر شبا، ورود دومرحله‌ای مالک باید فعال باشد.</p>
      <button class="btn btn--line mt-s" type="button" data-open-modal="modal-iban">درخواست تغییر شبا</button>`)}
  </div>
  ${card('تسویه‌های شما', tbl(['کد تسویه', 'تاریخ ثبت', 'مبلغ', 'وضعیت', 'کد پیگیری بانکی'],
    history.map(([a, b, c, d, e]) => `<tr><td class="num">${a}</td><td>${b}</td>
      <td class="num">${toman(c)}</td><td>${stBadge(d)}</td><td class="muted">${e}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${history.map(([a, b, c, d, e]) => mListCard({
        title: 'تسویه‌ی ' + a, sub: 'تاریخ ثبت: ' + b, badgeHtml: stBadge(d),
        meta: [['مبلغ', toman(c)], ['کد پیگیری بانکی', e]],
      })).join('')}</div>`),
    '', 'کد پیگیری بانکی هر واریز را با صورت‌حساب بانکی خودتان تطابق دهید.')}
  ${modal('modal-iban', 'درخواست تغییر شبا', `
    <form data-demo-form data-toast="درخواست تغییر شبا ثبت شد و برای احراز دوباره رفت.">
      ${field('شبای تازه', inp('', 'IR', 'dir="ltr" style="text-align:left"'))}
      ${field('نام صاحب حساب', inp('رضا احمدی'), 'حساب تازه هم باید به نام خودتان یا شرکتتان باشد.')}
      <p class="small muted" style="line-height:1.9">تا پایان بررسی شبای تازه، تسویه‌ها به شبای فعلی انجام می‌شود.</p>
      <button class="btn btn--navy btn--block mt-s" type="submit">ثبت درخواست تغییر شبا</button>
    </form>`)}`;
  return P('seller/settlement/', 'تسویه‌حساب', body);
}

function statement() {
  const rows = [
    ['۲۱ آذر ۱۴۰۵', 'درخواست تسویه‌ی دستی ST-۹۹۲', 0, 50000000, 128450000],
    ['۲۱ آذر ۱۴۰۵', 'فروش سفارش DS-۱۰۵۲۱، پس از کسر کمیسیون', 9250000, 0, 178450000],
    ['۲۰ آذر ۱۴۰۵', 'آزاد شدن پول سفارش DS-۱۰۵۰۲ پس از پایان مهلت مرجوعی', 2924000, 0, 169200000],
    ['۱۹ آذر ۱۴۰۵', 'بازپرداخت مرجوعی RT-۲۹۴ به خریدار', 0, 5865000, 166276000],
    ['۱۸ آذر ۱۴۰۵', 'فروش سفارش DS-۱۰۵۰۷، پس از کسر کمیسیون', 86920000, 0, 172141000],
    ['۱۴ آذر ۱۴۰۵', 'تسویه‌ی خودکار دوره‌ای ST-۹۸۴', 0, 96000000, 85221000],
    ['۱۲ آذر ۱۴۰۵', 'هزینه‌ی تبلیغ جایگاه ویژه‌ی جست‌وجو', 0, 2400000, 181221000],
  ];
  const body = `
  ${intro('گردش حساب فروشگاهتان با دلیل هر مبلغ. روی هر ردیف می‌توانید کلیک کنید و سند آن را ببینید؛ هیچ مبلغی بدون عنوان و دلیل از حسابتان کم نمی‌شود.',
    `<button class="btn btn--primary" type="button" data-demo-toast="صورتحساب این بازه آماده شد.">${icon('download')} دانلود صورتحساب</button>`)}
  ${toolbar('جست‌وجو در شرح گردش حساب',
    `${seg(['آذر ۱۴۰۵', 'آبان ۱۴۰۵', 'بازه‌ی دلخواه'], 0, 'seller/statement/')}
     <button class="btn btn--line" type="button" data-demo-toast="خروجی Excel گردش حساب آماده شد.">خروجی Excel</button>
     <button class="btn btn--line" type="button" data-demo-toast="خروجی CSV گردش حساب آماده شد.">خروجی CSV</button>`)}
  <div class="grid grid--4 mb">
    ${statCard('جمع فروش این بازه', '۳۱۲ میلیون تومان', fa(19) + ' سفارش')}
    ${statCard('کمیسیون این بازه', '۲۷٫۸ میلیون تومان', 'با مالیات روی کمیسیون در فاکتور رسمی')}
    ${statCard('تسویه‌ی این بازه', '۱۴۶ میلیون تومان', 'خودکار و دستی')}
    ${statCard('مانده‌ی قابل برداشت', toman(128450000), 'هم‌اکنون')}
  </div>
  ${card('گردش حساب', tbl(['تاریخ', 'شرح', 'بستانکار (تومان)', 'بدهکار (تومان)', 'مانده (تومان)'],
    rows.map(([a, b, c, d, e]) => `<tr><td>${a}</td><td style="min-width:260px">${b}</td>
      <td class="num">${c ? fa(c) : '۰'}</td><td>${d ? fa(d) : '۰'}</td><td class="num">${fa(e)}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${rows.map(([a, b, c, d, e]) => mListCard({
        title: b, sub: a, badgeHtml: c ? badge('بستانکار', 'ok') : badge('بدهکار', 'warn'),
        meta: [['بستانکار', c ? toman(c) : '۰'], ['بدهکار', d ? toman(d) : '۰'], ['مانده', toman(e)]],
      })).join('')}</div>`))}
  <div style="${COLS}" class="mt">
    ${card('گزارش تسویه‌ی هر دوره', `<p class="muted" style="line-height:1.95">برای هر دوره، گزارشی ساخته می‌شود که سفارش‌های آن دوره، مرجوعی‌ها، کمیسیون، مالیات، جریمه‌ها، هزینه‌ی تبلیغ و مبلغ خالص واریزی را یکجا نشان می‌دهد.</p>
      <button class="btn btn--line mt-s" type="button" data-demo-toast="گزارش تسویه‌ی آذر آماده شد.">${icon('download')} گزارش تسویه‌ی آذر ۱۴۰۵</button>`)}
    ${card('فاکتور رسمی کمیسیون و خدمات', `<p class="muted" style="line-height:1.95">فاکتور رسمی کمیسیون و خدمات دوسر سود برای هر دوره صادر و در پنل گذاشته می‌شود تا در حسابداری خودتان ثبتش کنید. اطلاعات مالیاتی شما روی فاکتورها می‌آید.</p>
      <button class="btn btn--line mt-s" type="button" data-demo-toast="فاکتور رسمی آذر آماده شد.">${icon('download')} فاکتور رسمی آذر ۱۴۰۵</button>`)}
  </div>`;
  return P('seller/statement/', 'صورتحساب', body);
}

/* ===== رشد، ارتباط و تنظیمات ===== */
function ads() {
  const campaigns = [
    ['سرویس غذاخوری چینی ۶ نفره', 'جایگاه ویژه‌ی جست‌وجو', 'فعال', 3500000, 2180000, '۱۸٬۴۰۰', '۹۲۰', '۴۱ سفارش'],
    ['یخچال و فریزر ساید بای ساید اسنوا', 'صفحه‌ی دسته‌ی لوازم خانگی', 'فعال', 6000000, 4350000, '۱۲٬۷۰۰', '۵۱۰', '۹ سفارش'],
    ['فرش ماشینی ۶ متری سرمه‌ای', 'جایگاه ویژه‌ی جست‌وجو', 'در انتظار تأیید', 2800000, 0, '۰', '۰', '۰ سفارش'],
    ['بنر فروشگاه خانه‌ی سبز', 'بنر صفحه‌ی دسته‌ی آشپزخانه', 'پایان‌یافته', 5000000, 5000000, '۳۱٬۲۰۰', '۱٬۱۴۰', '۲۶ سفارش'],
  ];
  const body = `
  ${intro('دیده‌شدن کالا اول به کیفیت خودش بستگی دارد: عکس درست، مشخصات کامل، قیمت روشن و موجودی واقعی. تبلیغ پولی و جایگاه ویژه، این دیده‌شدن را بیشتر می‌کند و هزینه‌اش پیش از فعال‌سازی روشن نشان داده می‌شود.',
    `<button class="btn btn--line" type="button" data-open-modal="modal-wallet">شارژ کیف پول تبلیغاتی</button>`)}
  <div class="grid grid--4 mb">
    ${statCard('موجودی کیف پول تبلیغاتی', toman(7250000), 'جدا از درآمد فروش شماست')}
    ${statCard('نمایش تبلیغ‌ها، ۳۰ روز', fa(62300), 'در جست‌وجو و صفحه‌های دسته')}
    ${statCard('کلیک و نرخ کلیک', fa(2570), 'نرخ کلیک ' + '۴٫۱٪')}
    ${statCard('فروش حاصل از تبلیغ', '۹۸ میلیون تومان', fa(76) + ' سفارش')}
  </div>
  ${card('تبلیغ‌های شما', tbl(['کالا یا بنر', 'جایگاه', 'وضعیت', 'بودجه‌ی کل', 'خرج‌شده', 'نمایش', 'کلیک', 'نتیجه'],
    campaigns.map(([a, b, c, d, e, f, g, h]) => `<tr><td style="min-width:200px"><strong style="color:var(--navy)">${a}</strong></td>
      <td class="muted" style="min-width:170px">${b}</td><td>${stBadge(c)}</td>
      <td>${toman(d)}</td><td>${toman(e)}</td><td>${f}</td><td>${g}</td><td class="num">${h}</td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${campaigns.map(([a, b, c, d, e, f, g, h]) => mListCard({
        title: a, sub: b, badgeHtml: stBadge(c),
        meta: [['بودجه‌ی کل', toman(d)], ['خرج‌شده', toman(e)], ['نمایش', f], ['کلیک', g], ['نتیجه', h]],
      })).join('')}</div>`),
    '', 'تبلیغ پیش از نمایش بررسی می‌شود تا متن و عکس آن درست و بدون ادعای نادرست باشد. هر تبلیغ را هر لحظه می‌توانید متوقف کنید و بودجه‌ی خرج‌نشده در کیف پولتان می‌ماند.')}
  <div style="${COLS}" class="mt">
    ${card('ساخت تبلیغ تازه', `
      <form data-demo-form data-toast="تبلیغتان برای بررسی فرستاده شد.">
        ${field('کالا', sel(SHOP_PRODUCTS.slice(0, 6).map(p => p.name)))}
        ${field('جایگاه نمایش', sel(['جایگاه ویژه‌ی جست‌وجو', 'صفحه‌ی دسته‌بندی', 'بنر صفحه‌ی اصلی', 'بنر صفحه‌ی دسته']))}
        <div class="grid grid--2">
          ${field('بودجه‌ی روزانه (تومان)', inp('۳۵۰٬۰۰۰', '', 'inputmode="numeric"'))}
          ${field('بودجه‌ی کل (تومان)', inp('۳٬۵۰۰٬۰۰۰', '', 'inputmode="numeric"'))}
          ${field('تاریخ شروع', inp('۲۲ آذر ۱۴۰۵'))}
          ${field('تاریخ پایان', inp('۲ دی ۱۴۰۵'))}
        </div>
        ${field('محدوده‌ی نمایش', sel(['تهران و اصفهان', 'فقط تهران', 'فقط اصفهان']))}
        <p class="small muted" style="line-height:1.9">هزینه بر اساس کلیک یا نمایش، همان‌طور که در همین فرم روشن نوشته می‌شود، از کیف پول تبلیغاتی شما کم می‌شود. تبلیغ بدون موجودی کافی فعال نمی‌شود.</p>
        <button class="btn btn--primary mt-s" type="submit">فرستادن تبلیغ برای بررسی</button>
      </form>`)}
    <div style="display:grid;gap:20px">
      ${card('کمپین جهیزیه‌ی زمستانه', `
        <p class="muted" style="line-height:1.95">کمپین تازه‌ی دوسر سود به‌زودی شروع می‌شود. کالاهای مناسب کمپین را انتخاب کنید و قیمت کمپینی و موجودی تعهدشده را در همان فرم ثبت کنید. کالای شرکت‌کننده با نشان کمپین دیده می‌شود و گزارش فروش کمپینتان را جدا می‌بینید.</p>
        <button class="btn btn--navy mt-s" type="button" data-demo-toast="انتخاب کالای کمپین در نسخه‌ی بررسی طراحی نمونه است.">انتخاب کالای کمپین</button>`)}
      ${card('کامل بودن اطلاعات کالاها', `
        ${progressRow('سرویس غذاخوری چینی', 92, 'یک عکس نزدیک از لبه‌ی بشقاب، دیده‌شدن را بهتر می‌کند.')}
        ${progressRow('فرش ماشینی سرمه‌ای', 88, 'آریس فعال است و مدل سه‌بعدی تأیید شده.')}
        ${progressRow('مبل ال راحتی', 64, 'عکس اصلی نیازمند عکس روشن‌تر است.', true)}
        <a class="link mt-s" href="${url('seller/products/')}" style="display:inline-block">بهتر کردن کالاها</a>`)}
    </div>
  </div>
  ${modal('modal-wallet', 'شارژ کیف پول تبلیغاتی', `
    <form data-demo-form data-toast="کیف پول تبلیغاتی‌تان شارژ شد.">
      ${field('مبلغ شارژ (تومان)', inp('۵٬۰۰۰٬۰۰۰', '', 'inputmode="numeric"'))}
      <p class="small muted" style="line-height:1.9">کیف پول تبلیغاتی از درآمد فروش جداست. موجودی و خرج هر تبلیغ را در همین بخش می‌بینید.</p>
      <button class="btn btn--navy btn--block mt-s" type="submit">شارژ کیف پول</button>
    </form>`)}`;
  return P('seller/ads/', 'تبلیغات و دیده‌شدن', body);
}

function discountCodes() {
  const codes = [
    ['JAHIZIEH10', '۱۰٪ تخفیف', 'خرید بالای ۱۰ میلیون تومان', 'تا ۳۰ آذر ۱۴۰۵', '۱۴۲ از ۳۰۰', 'فعال'],
    ['KHANEH500', '۵۰۰ هزار تومان', 'خرید بالای ۵ میلیون تومان', 'تا ۱۵ دی ۱۴۰۵', '۸۷ از ۲۰۰', 'فعال'],
    ['WELCOME', '۵٪ تخفیف', 'خریداران قبلی فروشگاه', 'تا ۱ بهمن ۱۴۰۵', '۲۱۰ از ۵۰۰', 'فعال'],
    ['YALDA', '۱۵٪ تخفیف', 'دسته‌ی آشپزخانه و ظروف', 'پایان‌یافته', '۳۰۰ از ۳۰۰', 'بسته‌شده'],
  ];
  const body = `
  ${intro('برای کالاهایتان کد تخفیف بسازید؛ درصدی یا مبلغ ثابت، عمومی یا فقط برای خریداران قبلی فروشگاهتان. هزینه‌ی تخفیف با خود شماست و در ریز مالی هر سفارش جدا دیده می‌شود.')}
  <div class="grid grid--4 mb">
    ${statCard('کد فعال', fa(3), 'یک کد در انتظار تأیید هم دارید')}
    ${statCard('استفاده از کدها، ۳۰ روز', fa(439), 'در ' + fa(47) + ' سفارش فروشگاه')}
    ${statCard('فروش با کد تخفیف', '۲۱۴ میلیون تومان', '۲۵٪ فروش این ماه')}
    ${statCard('هزینه‌ی تخفیف شما', '۱۸٫۶ میلیون تومان', 'در ریز مالی سفارش‌ها جدا دیده می‌شود')}
  </div>
  ${card('کدهای تخفیف شما', tbl(['کد', 'میزان تخفیف', 'شرط استفاده', 'اعتبار', 'تعداد استفاده', 'وضعیت', 'اقدام'],
    codes.map(([a, b, c, d, e, f]) => `<tr><td class="num" dir="ltr" style="text-align:right">${a}</td>
      <td>${b}</td><td class="muted" style="min-width:190px">${c}</td><td>${d}</td><td>${e}</td>
      <td>${stBadge(f)}</td>
      <td><button class="btn btn--line" type="button" data-demo-toast="متوقف کردن کد در نسخه‌ی بررسی طراحی نمونه است.">متوقف کردن</button></td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${codes.map(([a, b, c, d, e, f]) => mListCard({
        title: a, sub: b, badgeHtml: stBadge(f),
        meta: [['شرط استفاده', c], ['اعتبار', d], ['تعداد استفاده', e]],
        actions: `<button class="btn btn--line" type="button" data-demo-toast="متوقف کردن کد در نسخه‌ی بررسی طراحی نمونه است.">متوقف کردن کد</button>`,
      })).join('')}</div>`))}
  <div style="${COLS}" class="mt">
    ${card('ساخت کد تخفیف تازه', `
      <form data-demo-form data-toast="کد تخفیفتان برای بررسی و تأیید فرستاده شد.">
        <div class="grid grid--2">
          ${field('نام کد', inp('ZEMESTAN', '', 'dir="ltr" style="text-align:left"'))}
          ${field('نوع تخفیف', sel(['درصدی', 'مبلغ ثابت']))}
          ${field('میزان تخفیف', inp('۱۰٪'))}
          ${field('سقف مبلغ تخفیف (تومان)', inp('۲٬۰۰۰٬۰۰۰', '', 'inputmode="numeric"'))}
          ${field('حداقل مبلغ خرید (تومان)', inp('۱۰٬۰۰۰٬۰۰۰', '', 'inputmode="numeric"'))}
          ${field('سقف تعداد استفاده', inp('۳۰۰', '', 'inputmode="numeric"'))}
          ${field('تاریخ شروع', inp('۲۲ آذر ۱۴۰۵'))}
          ${field('تاریخ پایان', inp('۱۵ دی ۱۴۰۵'))}
        </div>
        ${field('کالاها یا دسته‌های هدف', sel(['همه‌ی کالاهای فروشگاه', 'آشپزخانه و ظروف', 'کالای خواب', 'فقط خریداران قبلی فروشگاه']))}
        <button class="btn btn--primary" type="submit">ساخت کد و فرستادن برای تأیید</button>
      </form>`)}
    ${alertBox('info', 'کد تخفیف پس از بررسی و تأیید فعال می‌شود و هر وقت خواستید آن را متوقف می‌کنید؛ سفارش‌های انجام‌شده با آن کد سر جای خود می‌مانند. قیمت ویژه‌ی زمان‌دار هر کالا را هم در بخش <a class="link" href="' + url('seller/pricing-stock/') + '">قیمت و موجودی</a> می‌گذارید.')}
  </div>`;
  return P('seller/discount-codes/', 'کد تخفیف فروشنده', body);
}

function reports() {
  const body = `
  ${intro('گزارش‌ها شما را از حدس بی‌نیاز می‌کند: کدام کالا واقعاً می‌فروشد، خریدار از کجا می‌آید و کجای مسیر خرید، کالا در سبد می‌ماند.',
    `<button class="btn btn--primary" type="button" data-demo-toast="گزارش این بازه آماده شد.">${icon('download')} دانلود گزارش</button>`)}
  ${toolbar('جست‌وجو در گزارش‌ها', seg(['۷ روز', '۳۰ روز', '۳ ماه', 'بازه‌ی دلخواه'], 1, 'seller/reports/') +
    `<button class="btn btn--line" type="button" data-demo-toast="خروجی Excel گزارش آماده شد.">خروجی Excel</button>
     <button class="btn btn--line" type="button" data-demo-toast="خروجی CSV گزارش آماده شد.">خروجی CSV</button>`)}
  <div class="grid grid--4 mb">
    ${statCard('فروش ۳۰ روز', '۸۴۲ میلیون تومان', '<span class="up">۱۴٪ بیشتر</span> از بازه‌ی پیش')}
    ${statCard('سفارش', fa(47), 'میانگین هر سفارش ۱۷٫۹ میلیون تومان')}
    ${statCard('بازدید کالاها', fa(14860), 'از جست‌وجو و دسته‌بندی')}
    ${statCard('نرخ تبدیل بازدید به خرید', '۰٫۳۲٪', 'برای کالاهای بزرگ جهیزیه طبیعی است')}
  </div>
  <div style="${COLS}" class="mb">
    ${card('فروش روزانه‌ی ۷ روز گذشته', chart([['شنبه', 24], ['یکشنبه', 31], ['دوشنبه', 27], ['سه‌شنبه', 38], ['چهارشنبه', 34], ['پنجشنبه', 46], ['امروز', 52]], 6),
      '', 'میلیون تومان، با مقایسه با بازه‌ی پیش در کارت‌های بالا')}
    ${card('روش پرداخت خریداران', donutLegend('۳۰ روز<br>گذشته',
      [['نقدی', 46, 'var(--navy)'], ['قسطی، بانک تجارت و مهر', 28, 'var(--steel)'], ['قسطی، دیجی‌پی', 14, 'var(--orange)'], ['قسطی، تارا', 12, '#D8DEE6']]),
      '', 'در فروش قسطی، تأمین‌کننده‌ی اعتبار طرف خریدار است و شما منتظر قسط‌ها نمی‌مانید.')}
  </div>
  ${card('عملکرد هر کالا', tbl(['کالا', 'بازدید', 'افزودن به سبد', 'خرید', 'نرخ تبدیل', 'فروش'],
    SHOP_PRODUCTS.slice(0, 6).map(p => `<tr><td>${thumbCell(p)}</td><td>${fa(p.views)}</td>
      <td>${fa(Math.round(p.views * 0.09))}</td><td>${fa(p.sales)}</td>
      <td>${p.views ? fa(Math.round(p.sales / p.views * 1000) / 10) + '٪' : '۰'}</td>
      <td class="num">${fa(Math.round(p.price * p.sales / 1000000))} میلیون تومان</td></tr>`)))}
  <div style="${COLS}" class="mt">
    ${card('شهر خریداران و کلمه‌های جست‌وجو', `
      ${progressRow('تهران', 68)}${progressRow('اصفهان', 32)}
      <p class="small muted mt-s">کلمه‌هایی که خریدار با آن‌ها کالای شما را پیدا کرده: «سرویس غذاخوری چینی»، «روتختی دونفره»، «یخچال ساید»، «فرش سرمه‌ای». اطلاعات شخصی خریدار بیرون از سفارش خودش داده نمی‌شود.</p>`)}
    ${card('سفارش، ارسال و مرجوعی', `
      ${progressRow('ارسال به‌موقع', 96, 'میانگین زمان آماده‌سازی: ۱٫۸ روز کاری')}
      ${progressRow('لغو از سوی فروشنده', 2, 'یک سفارش در ۳۰ روز، به دلیل تمام شدن موجودی', true)}
      ${progressRow('مرجوعی به دلیل فروشنده', 1, 'دلیل‌های مرجوعی به تفکیک کالا در گزارش مرجوعی آمده است.')}
      <div class="row mt-s" style="gap:8px 22px">${check('گزارش هفتگی خودکار در پنل و ایمیل', true)}${check('گزارش ماهانه‌ی عملکرد', true)}</div>`)}
  </div>`;
  return P('seller/reports/', 'گزارش و آمار فروشنده', body);
}

function performance() {
  const indicators = [
    ['ارسال به‌موقع', 96, 'هدف: ۹۵٪ به بالا', false],
    ['پاسخ به پیام و پرسش در مهلت', 92, 'هدف: ۹۰٪ به بالا', false],
    ['پاسخ به مرجوعی در مهلت ۴۸ ساعت', 100, 'همه‌ی درخواست‌ها به‌موقع پاسخ گرفته‌اند', false],
    ['رهگیری معتبر مرسوله‌ها', 98, 'هدف: ۹۸٪ به بالا', false],
    ['کیفیت موجودی', 94, 'لغو و تأخیر به دلیل نبود کالای ثبت‌شده کم است', false],
    ['امتیاز خریداران', 94, 'میانگین ' + fa(SHOP.rating) + ' از ۵ در ' + fa(SHOP.reviews) + ' نظر', false],
  ];
  const body = `
  ${intro('داشبورد سلامت حساب، شاخص‌های عملکرد فروشگاهتان را با مقدار فعلی و هدف نشان می‌دهد. بازه‌ی هر شاخص روی همان کارت نوشته شده و با کلیک روی شاخص، سفارش‌های اثرگذار بر آن را می‌بینید.')}
  <div style="${COLS}" class="mb">
    <section class="card" style="background:var(--navy);color:#fff">
      <p class="eyebrow eyebrow--light">سطح فروشنده‌ی شما</p>
      <h2 style="color:#fff;font-size:30px">فروشنده‌ی خوب</h2>
      <p style="color:#C9D6E8;line-height:1.95;margin-top:10px">نشان فروشنده‌ی خوب در صفحه‌ی فروشگاه و کنار پیشنهاد شما به خریدار دیده می‌شود. فروشنده‌ی خوش‌سابقه در پیشنهادهای هم‌قیمت جایگاه بهتری دارد و تسویه‌ی دستی او سریع‌تر انجام می‌شود.</p>
      <div class="row mt" style="gap:10px">${badge('امتیاز ' + fa(SHOP.rating) + ' از ۵', 'ok')}${badge('از سال ' + SHOP.since + ' در دوسر سود', 'info')}</div>
    </section>
    ${card('راه بهتر شدن این هفته', `<ul class="muted" style="display:grid;gap:11px;line-height:1.95;font-size:14.5px">
      <li>موجودی قهوه‌ساز پارس خزر به ۲ عدد رسیده؛ شارژش کنید تا لغو به دلیل نبود کالا پیش نیاید.</li>
      <li>۴ پرسش خریدار بی‌پاسخ مانده؛ پاسخ امروز، شاخص پاسخ‌گویی را بهتر می‌کند.</li>
      <li>عکس اصلی مبل ال را روشن‌تر کنید تا هم کالا تأیید شود و هم بهتر دیده شود.</li></ul>
      <a class="btn btn--primary mt-s" href="${url('seller/messages/')}">پاسخ دادن به پرسش‌های خریدار</a>`)}
  </div>
  ${card('شاخص‌های عملکرد، ۳۰ روز گذشته', `
    <div class="grid grid--2">${indicators.map(([t, v, note, orange]) => `<div>${progressRow(t, v, note, orange)}</div>`).join('')}</div>`)}
  <div style="${COLS}" class="mt">
    ${card('جریمه و راه اعتراض', `<p class="muted" style="line-height:1.95">جریمه‌ها در جدول روشن قوانین فروشندگان آمده است: اختلاف قیمت، لغو از سوی فروشنده، ارسال دیر، کالای تقلبی یا ممنوعه و پاسخ ندادن به مرجوعی. جریمه‌ی ثبت‌شده با دلیل، سفارش مربوط و راه اعتراض در پنل دیده می‌شود و تا پایان مهلت اعتراض از موجودی قابل برداشت کم نمی‌شود.</p>
      <p class="mt-s">${badge('جریمه‌ی ثبت‌شده‌ای ندارید', 'ok')}</p>`)}
    ${card('نظرهای تازه‌ی خریداران', `
      ${[['مریم از تهران', 5, 'سرویس غذاخوری دقیقاً همان چیزی بود که در عکس دیدم و بسته‌بندی‌اش عالی بود.'],
         ['علی از اصفهان', 4, 'ارسال چهار روز طول کشید ولی خود کالا و پاسخ‌گویی فروشنده خوب بود.']]
        .map(([n, r, t]) => `<div class="review" style="padding:14px 0">
          <div class="review__head"><span class="avatar" style="width:40px;height:40px;font-size:15px">${n[0]}</span>
          <div><strong style="color:var(--navy)">${n}</strong><div class="small muted">خرید تأییدشده</div></div>
          <span style="margin-right:auto">${stars(r)}</span></div>
          <p class="muted" style="line-height:1.9">${t}</p></div>`).join('')}
      <a class="link" href="${url('seller/messages/')}">پاسخ دادن به نظرها</a>`)}
  </div>`;
  return P('seller/performance/', 'عملکرد و امتیاز فروشنده', body);
}

function messages() {
  const chats = [
    ['سارا محمدی', 'سرویس غذاخوری چینی', 'سلام، این سرویس برای ماشین ظرفشویی مناسب است؟', '۲', true],
    ['امیر رضایی', 'ماشین لباسشویی دوو', 'زمان ارسال به تهران چند روز است؟', '۲', false],
    ['زهرا حسینی', 'فرش ماشینی سرمه‌ای', 'با آریس دیدمش، رنگش دقیقاً سرمه‌ای است؟', '', false],
    ['نگار صادقی', 'سفارش DS-۱۰۵۰۲', 'ممنون، کالا رسید و خیلی راضی هستم.', '', false],
  ];
  const body = `
  ${intro('پرسش پیش از خرید و پیام پس از خرید، همه داخل پنل و با تاریخچه‌ی کامل نگه داشته می‌شود. هر گفت‌وگو به کالا یا سفارش مربوط وصل است و گفت‌وگوهای بی‌پاسخ جلوتر دیده می‌شوند.')}
  ${mOnly(`<div class="m-sec"><h2>گفت‌وگوهای شما</h2><span class="seller-sec-note">۴ پیام خوانده‌نشده</span></div>
  <div class="m-rows seller-chats">
    ${chats.map(([n, topic, text, unread, on]) => `<a class="m-row${on ? ' on' : ''}" href="${url('seller/messages/')}">
      <span class="avatar seller-chat__avatar">${n[0]}</span>
      <span class="m-row__tx"><strong>${n}</strong><small>${topic} · ${text}</small></span>
      ${unread ? `<span class="m-row__n" aria-label="${unread} پیام خوانده‌نشده">${unread}</span>` : ''}</a>`).join('')}
  </div>
  <div class="m-sec seller-chat-sec"><h2>گفت‌وگوی جاری</h2></div>`, 'seller-monly--block')}
  <div class="chat-layout mb seller-chat-layout">
    <div class="chat-list" aria-label="فهرست گفت‌وگوها">
      ${chats.map(([n, topic, text, unread, on]) => `<a href="${url('seller/messages/')}" class="${on ? 'on' : ''}">
        <span class="avatar" style="width:44px;height:44px;font-size:17px">${n[0]}</span>
        <div style="flex:1;min-width:0"><strong>${n}</strong>
          <span class="small muted">${topic}</span><p>${text}</p></div>
        ${unread ? `<span class="badge badge--orange">${unread}</span>` : ''}</a>`).join('')}
    </div>
    <div class="chat-pane">
      <div class="row row--between" style="padding:16px 20px;border-bottom:1px solid var(--line)">
        <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)">سارا محمدی</strong>
          <span class="small muted" style="display:block">درباره‌ی سرویس غذاخوری چینی ۶ نفره · مهلت پاسخ تا امروز ساعت ۲۱</span></div>
        <a class="btn btn--line" href="${url('product/')}">دیدن کالا</a>
      </div>
      <div class="chat-pane__body">
        <p class="bubble">سلام، وقت بخیر. این سرویس غذاخوری برای ماشین ظرفشویی مناسب است؟ لبه‌ی طلایی‌اش در شست‌وشو آسیب نمی‌بیند؟</p>
        <p class="bubble bubble--me">سلام، خوش آمدید. بله، این سرویس برای ماشین ظرفشویی و مایکروویو مناسب است و لعاب آن در شست‌وشوی روزانه ثابت می‌ماند. اگر خواستید، عکس نزدیک لبه‌ی بشقاب را هم برایتان می‌فرستیم.</p>
        <p class="bubble">ممنونم. برای جهیزیه می‌خواهم و ارسال به تهران چقدر طول می‌کشد؟</p>
      </div>
      <form class="chat-box__foot" data-demo-form data-toast="پاسختان برای خریدار فرستاده شد.">
        <input class="input" placeholder="پاسختان را بنویسید" aria-label="پاسخ به خریدار">
        <button class="btn btn--line" type="button" data-demo-toast="فرستادن عکس و فایل در نسخه‌ی بررسی طراحی نمونه است." aria-label="پیوست عکس">${icon('upload')}</button>
        <button class="btn btn--primary" type="submit" style="min-height:44px">ارسال پاسخ</button>
      </form>
    </div>
  </div>
  <div style="${COLS}">
    ${card('پرسش‌های کالاها', tbl(['خریدار', 'کالا', 'پرسش', 'وضعیت'],
      [['امیر رضایی', 'ماشین لباسشویی دوو', 'برنامه‌ی شست‌وشوی سریع چند دقیقه است؟', 'منتظر پاسخ'],
       ['زهرا حسینی', 'فرش ماشینی سرمه‌ای', 'برای اتاق ۱۲ متری اندازه‌ی ۶ متری مناسب است؟', 'پاسخ‌داده‌شده'],
       ['مریم احمدی', 'مبل راحتی سه‌نفره', 'پارچه‌اش ضدلک است؟', 'پاسخ‌داده‌شده']]
      .map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td class="muted" style="min-width:220px">${c}</td><td>${stBadge(d)}</td></tr>`), 'seller-deskonly')
      + mOnly(`<div class="seller-cards">${[['امیر رضایی', 'ماشین لباسشویی دوو', 'برنامه‌ی شست‌وشوی سریع چند دقیقه است؟', 'منتظر پاسخ'],
       ['زهرا حسینی', 'فرش ماشینی سرمه‌ای', 'برای اتاق ۱۲ متری اندازه‌ی ۶ متری مناسب است؟', 'پاسخ‌داده‌شده'],
       ['مریم احمدی', 'مبل راحتی سه‌نفره', 'پارچه‌اش ضدلک است؟', 'پاسخ‌داده‌شده']]
        .map(([a, b, c, d]) => mListCard({ title: a, sub: b, badgeHtml: stBadge(d), meta: [['پرسش', c]] })).join('')}</div>`))}
    ${card('نظر خریداران و پاسخ عمومی شما', `
      <div class="review" style="padding-top:0">
        <div class="review__head"><span class="avatar" style="width:40px;height:40px;font-size:15px">م</span>
          <div><strong style="color:var(--navy)">مریم از تهران</strong><div class="small muted">سرویس غذاخوری چینی · خرید تأییدشده</div></div>
          <span style="margin-right:auto">${stars(5)}</span></div>
        <p class="muted" style="line-height:1.9">بسته‌بندی عالی بود و هیچ‌کدام از بشقاب‌ها آسیب ندیده بود. رنگ و لبه‌ی طلایی دقیقاً مثل عکس است.</p>
      </div>
      <form data-demo-form data-toast="پاسخ عمومی شما زیر همین نظر منتشر شد.">
        ${field('پاسخ عمومی شما', `<textarea class="input" rows="2">مریم عزیز، از اعتمادتان ممنونیم. خانه‌تان همیشه گرم و سفره‌تان پربرکت باشد.</textarea>`)}
        <button class="btn btn--navy" type="submit">انتشار پاسخ</button>
      </form>
      <p class="small muted mt-s" style="line-height:1.9">حذف نظر دست فروشنده نیست؛ نظر نامناسب را گزارش می‌کنید و دوسر سود پس از بررسی تصمیم می‌گیرد. این قاعده برای اعتماد خریدار است.</p>`)}
  </div>`;
  return P('seller/messages/', 'پیام و پرسش خریدار', body);
}

function academy() {
  const courses = [
    ['shop.webp', 'دوره‌ی آشنایی فروشندگان تازه', 'ثبت کالا، قیمت و کمیسیون، بسته‌بندی، ارسال و مرجوعی', 'گذرانده‌شده', 100],
    ['cat-dishes.webp', 'عکاسی از کالا با گوشی', 'نور، پس‌زمینه و عکس‌هایی که کالا را درست نشان می‌دهند', 'در حال گذراندن', 60],
    ['aris-room.webp', 'آریس و مدل سه‌بعدی کالا', 'تصویر مدل فرش، فایل GLB و پیش‌نمایش نتیجه', 'شروع نشده', 0],
    ['room-5.webp', 'درمانگری مالی برای فروشندگان', 'خرید قسطی و راهنمایی خریدار به خرید درست', 'شروع نشده', 0],
    ['cat-appliances.webp', 'بسته‌بندی و ارسال کالای حجیم', 'بسته‌بندی امن یخچال، مبل و فرش و هماهنگی باربری', 'گذرانده‌شده', 100],
    ['room-living.webp', 'تبلیغ، کمپین و خواندن گزارش‌ها', 'جایگاه ویژه، کد تخفیف و فهمیدن عددهای فروش', 'در حال گذراندن', 35],
  ];
  const body = `
  ${intro('آموزش از پیش از فعال‌سازی شروع می‌شود و در آکادمی ادامه پیدا می‌کند: مقاله، ویدئو و راهنمای قدم‌به‌قدم برای هر بخش پنل، با پیوند مستقیم به محل انجام کار.')}
  <div style="${COLS}" class="mb">
    ${card('پیشرفت آموزش شما و همکارانتان', `
      ${progressRow('رضا احمدی، مالک فروشگاه', 78, 'دوره‌ی آشنایی و آزمون پایان آن گذرانده شده است.')}
      ${progressRow('سارا کریمی، مسئول سفارش', 65)}
      ${progressRow('محمد حسینی، انباردار', 45)}
      <a class="btn btn--primary mt-s" href="${url('seller/academy/')}">ادامه‌ی دوره‌ی عکاسی از کالا</a>`)}
    ${card('وبینار و جلسه‌ی پرسش و پاسخ', `
      <p class="muted" style="line-height:1.95"><strong style="color:var(--navy)">فروش بهتر در کمپین جهیزیه</strong><br>
      پنجشنبه ۲۷ آذر، ساعت ۱۸ تا ۱۹:۳۰، آنلاین. شرایط کمپین، انتخاب کالا و قیمت‌گذاری کمپینی را قدم‌به‌قدم مرور می‌کنیم و به پرسش‌های شما پاسخ می‌دهیم.</p>
      <button class="btn btn--navy mt-s" type="button" data-demo-toast="ثبت‌نامتان در وبینار انجام شد و یادآوری آن پیامک می‌شود.">ثبت‌نام در وبینار</button>`)}
  </div>
  ${toolbar('جست‌وجو در آموزش‌ها و راهنماها', seg(['همه‌ی دوره‌ها', 'ثبت کالا', 'ارسال', 'مالی', 'رشد فروش'], 0, 'seller/academy/'))}
  <div class="grid grid--3 mb">
    ${courses.map(([im, t, s, status, done]) => `<article class="post-card">
      <img src="${img(im)}" alt="" loading="lazy">
      <div class="post-card__body">
        <span class="badge ${done === 100 ? 'badge--ok' : done ? 'badge--warn' : ''}" style="align-self:flex-start">${status}</span>
        <h3>${t}</h3><p>${s}</p>
        <div class="progress"><i style="width:${done}%"></i></div>
        <div class="post-card__meta"><span>پیشرفت شما: ${pct(done)}</span></div>
        <button class="btn btn--line" type="button" data-demo-toast="این دوره در نسخه‌ی بررسی طراحی نمونه است.">${done === 100 ? 'مرور دوباره' : done ? 'ادامه‌ی دوره' : 'شروع دوره'}</button>
      </div></article>`).join('')}
  </div>
  ${card('پرسش‌های پرتکرار فروشندگان', `<div class="acc">
    ${[['کمیسیون کالای من چقدر است؟', 'کمیسیون بین ۵ تا ۲۵ درصد و بر اساس دسته‌ی کالاست. نرخ دقیق دسته و مبلغ خالص فروش هر کالا را پیش از انتشار در فرم کالا و در بخش مالی می‌بینید.'],
       ['پول سفارش قسطی کی به من می‌رسد؟', 'تسویه طبق قرارداد همکاری انجام می‌شود و قاعده‌اش برای فروش قسطی و نقدی یکی است: پس از تحویل کالا و پایان مهلت مرجوعی، پول آزاد می‌شود و منتظر قسط‌های خریدار نمی‌مانید.'],
       ['برای مرجوعی چقدر وقت دارم؟', 'ظرف ۴۸ ساعت از ثبت درخواست در پنل پاسخ می‌دهید و کالای برگشتی را ظرف ۷۲ ساعت پس از رسیدن بازرسی می‌کنید. زمان باقی‌مانده روی هر درخواست دیده می‌شود.'],
       ['کالای حجیم چطور ارسال می‌شود؟', 'کالای حجیم همیشه پس‌کرایه است و جمع‌آوری و تحویل آن هماهنگ انجام می‌شود. حجیم بودن از ابعاد و وزن بسته‌بندی که ثبت کرده‌اید مشخص می‌شود و پنل هنگام ثبت کالا نشانش می‌دهد.']]
      .map(([q, a], i) => `<div class="acc__item${i === 0 ? ' open' : ''}">
        <button class="acc__btn" type="button">${q}<span class="chev">${icon('chev')}</span></button>
        <div class="acc__body">${a}</div></div>`).join('')}</div>`)}`;
  return P('seller/academy/', 'آموزش و آکادمی فروشندگان', body);
}

function support() {
  const tickets = [
    ['TK-۸۴۱', 'پرسش درباره‌ی تسویه‌ی سفارش قسطی', 'مالی و تسویه', 'در حال بررسی', '۲۱ آذر ۱۴۰۵'],
    ['TK-۸۳۶', 'اصلاح عکس کالای مبل ال', 'کالا و انتشار', 'پاسخ‌داده‌شده', '۲۰ آذر ۱۴۰۵'],
    ['TK-۸۲۹', 'پیگیری مرسوله‌ی اصفهان', 'ارسال و رهگیری', 'بسته‌شده', '۱۸ آذر ۱۴۰۵'],
  ];
  const body = `
  ${intro('پشتیبانی دوسر سود شبانه‌روزی و در همه‌ی روزهای هفته پاسخ‌گوی شماست: تلفن، گفت‌وگوی آنلاین و تیکت داخل پنل. تیکت را به سفارش، کالا یا تسویه‌ی مربوط وصل کنید تا کارشناس بدون پرسش دوباره موضوع را ببیند.')}
  <div class="grid grid--4 mb">
    ${statCard('تیکت باز', fa(1), 'در حال بررسی کارشناس مالی')}
    ${statCard('پاسخ‌داده‌شده', fa(1), 'منتظر خواندن شما')}
    ${statCard('پشتیبانی تلفنی', '۰۲۱-۸۲۸۰۴۹۸۰', 'تا ۸۴، شبانه‌روزی')}
    ${statCard('گفت‌وگوی آنلاین', 'همین حالا', 'از داخل پنل فروشنده')}
  </div>
  <div style="${COLS}" class="mb">
    ${card('ثبت تیکت تازه', `
      <form data-demo-form data-toast="تیکتتان ثبت شد و کد پیگیری آن پیامک می‌شود.">
        ${field('موضوع', inp('', 'مثلاً: پرسش درباره‌ی کمیسیون دسته‌ی فرش'))}
        <div class="grid grid--2">
          ${field('دسته‌ی مشکل', sel(['مالی و تسویه', 'کالا و انتشار', 'سفارش و ارسال', 'مرجوعی و اختلاف', 'حساب و امنیت', 'موضوع دیگر']))}
          ${field('اولویت', sel(['معمولی', 'مهم', 'فوری']))}
          ${field('مربوط به', sel(['سفارش DS-۱۰۵۲۱', 'تسویه‌ی ST-۹۹۲', 'کالای مبل ال راحتی', 'موضوع عمومی']))}
          ${field('پیوست', uploadBox('فایل را انتخاب کنید', 'عکس یا سند مربوط به موضوع'))}
        </div>
        ${field('توضیح شما', `<textarea class="input" rows="4" placeholder="موضوع را روشن بنویسید تا کارشناس سریع‌تر کمکتان کند."></textarea>`)}
        <button class="btn btn--primary" type="submit">ثبت تیکت</button>
      </form>`)}
    <div style="display:grid;gap:20px">
      ${card('راه‌های تماس با پشتیبانی', `<ul class="muted" style="display:grid;gap:12px;line-height:1.95;font-size:14.5px">
        <li>${icon('phone')} تلفن: <strong class="num">۰۲۱-۸۲۸۰۴۹۸۰</strong> تا <strong class="num">۸۴</strong></li>
        <li>${icon('msg')} گفت‌وگوی آنلاین داخل پنل، شبانه‌روزی</li>
        <li>${icon('mail')} ایمیل: <span dir="ltr">info@2sarsod.com</span></li>
        <li>${icon('book')} مرکز راهنما و آکادمی فروشندگان، با جست‌وجو</li></ul>
        <a class="btn btn--navy mt-s" href="${url('seller/academy/')}">رفتن به آکادمی و راهنما</a>`)}
      ${alertBox('ok', 'هر پاسخ تیکت با اعلان پنل و پیامک خبر داده می‌شود و تاریخچه‌ی کامل تیکت می‌ماند. تیکت بسته‌شده را هم می‌توانید دوباره باز کنید.')}
    </div>
  </div>
  ${card('تیکت‌های شما', tbl(['کد تیکت', 'موضوع', 'دسته', 'وضعیت', 'تاریخ ثبت', 'اقدام'],
    tickets.map(([a, b, c, d, e]) => `<tr><td class="num">${a}</td><td style="min-width:220px">${b}</td>
      <td>${c}</td><td>${stBadge(d)}</td><td>${e}</td>
      <td><button class="btn btn--line" type="button" data-demo-toast="گفت‌وگوی تیکت در نسخه‌ی بررسی طراحی نمونه است.">دیدن گفت‌وگو</button></td></tr>`), 'seller-deskonly')
    + mOnly(`<div class="seller-cards">${tickets.map(([a, b, c, d, e]) => mListCard({
        title: b, sub: 'کد تیکت: ' + a + ' · ' + e, badgeHtml: stBadge(d),
        meta: [['دسته', c]],
        actions: `<button class="btn btn--line" type="button" data-demo-toast="گفت‌وگوی تیکت در نسخه‌ی بررسی طراحی نمونه است.">دیدن گفت‌وگو</button>`,
      })).join('')}</div>`))}`;
  return P('seller/support/', 'پشتیبانی و تیکت فروشنده', body);
}

function notifications() {
  const items = [
    ['امروز', 'cart', '۵ سفارش تازه دارید', 'نزدیک‌ترین مهلت تأیید تا امروز ساعت ۱۸ است.', 'seller/orders/', true],
    ['امروز', 'refresh', 'درخواست مرجوعی RT-۳۱۲ منتظر پاسخ شماست', '۱۸ ساعت از مهلت ۴۸ ساعت پاسخ مانده است.', 'seller/returns/', true],
    ['امروز', 'msg', '۴ پیام و پرسش خریدار بی‌پاسخ مانده', 'پاسخ سریع به امتیاز فروشگاهتان کمک می‌کند.', 'seller/messages/', false],
    ['دیروز', 'wallet', 'پول سفارش DS-۱۰۵۰۲ آزاد شد', 'پس از پایان مهلت مرجوعی به موجودی قابل برداشت اضافه شد.', 'seller/finance/', false],
    ['دیروز', 'box', 'موجودی قهوه‌ساز پارس خزر کم شده است', 'موجودی به ۲ عدد رسیده و به آستانه‌ی هشدار نزدیک است.', 'seller/pricing-stock/', false],
    ['این هفته', 'check', 'کالای سرویس روتختی تأیید و منتشر شد', 'هم‌اکنون برای خریداران تهران و اصفهان قابل خرید است.', 'seller/products/', false],
    ['این هفته', 'chart', 'کمپین جهیزیه‌ی زمستانه اعلام شد', 'کالاهای مناسب کمپین را از بخش تبلیغات انتخاب کنید.', 'seller/ads/', false],
    ['این هفته', 'file', 'اطلاعیه‌ی تغییر قانون', 'متن تغییر، تاریخ اجرا و اثر آن بر فروشگاهتان را در داشبورد ببینید.', 'seller/', false],
  ];
  const body = `
  ${intro('همه‌ی اتفاق‌های مهم فروشگاهتان این‌جا می‌آید و هر اعلان به صفحه‌ی مربوط وصل است تا با یک کلیک به محل انجام کار برسید.',
    `<button class="btn btn--primary" type="button" data-demo-toast="همه‌ی اعلان‌ها خوانده‌شده علامت خوردند.">خوانده‌شده علامت بزن همه را</button>`)}
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${['امروز', 'دیروز', 'این هفته'].map(group => card(group, items.filter(i => i[0] === group)
        .map(([, ic, t, s, href, unread]) => `<a href="${url(href)}" class="row" style="flex-wrap:nowrap;align-items:flex-start;padding:14px 0;border-bottom:1px solid var(--line)">
          <span class="avatar" style="width:44px;height:44px;font-size:16px;border-radius:12px">${icon(ic)}</span>
          <span style="flex:1;min-width:0"><strong style="color:var(--navy);display:block">${t}</strong>
          <span class="small muted">${s}</span></span>
          ${unread ? badge('خوانده‌نشده', 'orange') : ''}</a>`).join(''))).join('')}
    </div>
    ${card('تنظیم راه دریافت اعلان', `
      ${switchRow('سفارش تازه و مهلت مرجوعی', 'اعلان حیاتی است و همیشه با پیامک و پنل فرستاده می‌شود', true)}
      ${switchRow('پیام و پرسش خریدار', 'پنل و پیامک', true)}
      ${switchRow('تأیید یا اصلاح کالا و مدرک', 'پنل و ایمیل', true)}
      ${switchRow('آزاد شدن پول و واریز تسویه', 'پنل و پیامک', true)}
      ${switchRow('موجودی کم و افت شاخص عملکرد', 'فقط پنل', true)}
      ${switchRow('کمپین تازه و اطلاعیه‌ی عمومی', 'فقط پنل', false)}
      <p class="small muted mt-s" style="line-height:1.9">اطلاعیه‌ی تغییر قانون تا پذیرش نسخه‌ی تازه در داشبورد دیده می‌شود. خوانده‌شده‌ها را می‌توانید کنار بگذارید.</p>
      <form data-demo-form data-toast="تنظیم اعلان‌هایتان ذخیره شد." class="mt">
        <button class="btn btn--navy" type="submit">ذخیره‌ی تنظیم اعلان</button></form>`)}
  </div>`;
  return P('seller/notifications/', 'اعلان‌های فروشنده', body);
}

function settings() {
  const body = `
  ${intro('تنظیمات ارسال، مرجوعی و تعطیلات فروشگاهتان را این‌جا مدیریت کنید. وضعیت فروشگاه همیشه روشن است: فعال، موقتاً غیرفعال یا در حالت تعطیلی.')}
  <form data-demo-form data-toast="تنظیمات فروشگاهتان ذخیره شد.">
  <div style="${COLS}">
    <div style="display:grid;gap:20px">
      ${card('تنظیمات ارسال', `
        ${field('محدوده‌ی ارسال شما', `<div class="row" style="gap:8px 22px">${check('تهران', true)}${check('اصفهان', true)}</div>`,
          'محدوده‌ی ارسال پلتفرم تهران و اصفهان است.')}
        <div class="grid grid--2">
          ${field('زمان آماده‌سازی پیش‌فرض', sel(['۱ تا ۳ روز کاری', 'همان روز', '۳ تا ۵ روز کاری']))}
          ${field('روش ارسال پیش‌فرض', sel(['پیک دوسر سود', 'پست پیشتاز', 'باربری برای کالای حجیم']))}
        </div>
        ${switchRow('ارسال اکسپرس', 'برای مسیرهایی که پشتیبانی می‌کنید؛ هزینه و زمانش پیش از خرید به خریدار نشان داده می‌شود', true)}
        <div class="alert alert--info mt-s"><span>سفارش بالای ۵ میلیون تومان برای خریدار رایگان ارسال می‌شود، زیر آن پس‌کرایه است و کالای حجیم همیشه پس‌کرایه ارسال می‌شود.</span></div>`)}
      ${card('تنظیمات مرجوعی', `
        ${field('نشانی برگشت کالا', inp('تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴'))}
        <div class="grid grid--2">
          ${field('ساعت جمع‌آوری کالای برگشتی', sel(['۹ تا ۱۳', '۱۳ تا ۱۷', '۱۷ تا ۲۱']))}
          ${field('مسئول پاسخ به مرجوعی', sel(['مریم رضایی، پشتیبان مشتری', 'سارا کریمی، مسئول سفارش', 'رضا احمدی، مالک']))}
        </div>
        <p class="small muted" style="line-height:1.9">پاسخ به درخواست مرجوعی تا ۴۸ ساعت و بازرسی کالای برگشتی تا ۷۲ ساعت انجام می‌شود. پیش از پایان مهلت، هشدار می‌آید.</p>`)}
      ${card('پیام و پاسخ خودکار', `
        ${field('ساعت پاسخ‌گویی فروشگاه', inp('هر روز از ۹ صبح تا ۹ شب'), 'در صفحه‌ی عمومی فروشگاهتان دیده می‌شود.')}
        ${field('متن پاسخ خودکار بیرون از ساعت پاسخ‌گویی', `<textarea class="input" rows="3">سلام، پیامتان رسید. در ساعت پاسخ‌گویی فروشگاه، پاسخ کامل را برایتان می‌فرستیم. ممنون که صبور هستید.</textarea>`)}`)}
    </div>
    <div style="display:grid;gap:20px">
      ${card('وضعیت و تعطیلات فروشگاه', `
        <div class="row row--between"><span>وضعیت کنونی فروشگاه</span>${badge('فعال', 'ok')}</div>
        ${switchRow('حالت تعطیلی فروشگاه', 'کالاها از فروش خارج می‌شوند اما حذف نمی‌شوند و سفارش‌های قبلی تا پایان انجام می‌شوند', false)}
        <div class="grid grid--2 mt-s">
          ${field('از تاریخ', inp('۱ فروردین ۱۴۰۶'))}
          ${field('تاریخ برگشت از تعطیلی', inp('۱۴ فروردین ۱۴۰۶'), 'خریدار در صفحه‌ی فروشگاه می‌بیند تا چه تاریخی سفارش نمی‌گیرید.')}
        </div>
        ${switchRow('غیرفعال کردن موقت فروشگاه', 'هر وقت خواستید دوباره فعالش می‌کنید', false)}`)}
      ${card('اعلان‌ها', `
        ${switchRow('سفارش تازه با پیامک و پنل', 'اعلان حیاتی است و خاموش نمی‌شود', true)}
        ${switchRow('نزدیک شدن مهلت ارسال و مرجوعی', 'پیش از پایان مهلت هشدار می‌آید', true)}
        ${switchRow('گزارش هفتگی فروش در ایمیل', 'خلاصه‌ی فروش و عملکرد هر هفته', true)}`)}
      ${card('قطع همکاری', `<p class="muted" style="line-height:1.95">درخواست قطع همکاری از داخل پنل داده می‌شود. تسویه‌ی پول سفارش‌های تمام‌شده و پاسخ‌گویی به مرجوعی و گارانتی سفارش‌های قبلی پس از قطع همکاری هم باقی می‌ماند.</p>
        <button class="btn btn--line mt-s" type="button" data-demo-toast="درخواست قطع همکاری در نسخه‌ی بررسی طراحی نمونه است.">درخواست قطع همکاری</button>`)}
      <button class="btn btn--primary btn--block seller-deskonly-btn" type="submit">ذخیره‌ی همه‌ی تنظیمات</button>
    </div>
  </div>
  ${actionBar('تنظیمات فروشگاه', 'ارسال و مرجوعی',
    `<button class="btn btn--primary" type="submit">ذخیره‌ی تنظیمات</button>`)}
  </form>`;
  return P('seller/settings/', 'تنظیمات ارسال و مرجوعی', body);
}

export default {
  'seller/register/': register,
  'seller/verification/': verification,
  'seller/verification-status/': verificationStatus,
  'seller/contract/': contract,
  'seller/': dashboard,
  'seller/shop-profile/': shopProfile,
  'seller/staff/': staff,
  'seller/products/': products,
  'seller/product-new/': productNew,
  'seller/product-edit/': productEdit,
  'seller/bulk-upload/': bulkUpload,
  'seller/bulk-result/': bulkResult,
  'seller/pricing-stock/': pricingStock,
  'seller/orders/': orders,
  'seller/order/': orderDetail,
  'seller/invoice-print/': invoicePrint,
  'seller/shipping-label/': shippingLabel,
  'seller/shipping/': shipping,
  'seller/returns/': returns,
  'seller/finance/': finance,
  'seller/settlement/': settlement,
  'seller/statement/': statement,
  'seller/ads/': ads,
  'seller/discount-codes/': discountCodes,
  'seller/reports/': reports,
  'seller/performance/': performance,
  'seller/messages/': messages,
  'seller/academy/': academy,
  'seller/support/': support,
  'seller/notifications/': notifications,
  'seller/settings/': settings,
};
