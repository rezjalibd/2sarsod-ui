// پنل مدیریت دوسر سود (۳۳ صفحه) بر پایه‌ی بخش ۵ سند مرجع پلتفرم
// همه‌ی عددها و نام‌های این فایل داده‌ی نمونه برای بررسی طراحی‌اند.
import { panelShell, bareShell, url, img, icon, statCard, badge, pager, stars, root, subhead } from '../lib.mjs';
import { CATS, BRANDS, SELLERS, PRODUCTS, POSTS, ORDERS, fa, toman, sellerById, productById, catBySlug } from '../data.mjs';

/* ===== ابزارهای مشترک همین فایل ===== */
const P = (active, title, body) => panelShell({ kind: 'admin', active, title, body: `<div class="adm">${body}</div>` });
const admBar = inner => `<div class="m-actionbar adm-bar">${inner}</div>`;
const pct = n => '٪' + fa(n);
const sample = (t = 'عددها و نام‌های این صفحه داده‌ی نمونه برای بررسی طراحی‌اند.') =>
  `<div class="alert alert--info mb">${icon('info')}<span><strong>داده‌ی نمونه:</strong> ${t}</span></div>`;
const intro = (desc, actions = '', cls = '') => `<style>.panel__body .grid>*{min-width:0}.panel__body .card{min-width:0}
  .tbl-wrap{max-width:100%}.seg{flex-wrap:wrap}.seg a{white-space:nowrap}
  .num,.stat strong{word-spacing:.16em}
  @media(max-width:820px){.panel__user div{display:none}.panel__top h1{font-size:17px}}</style>
  <div class="row row--between mb adm-intro ${cls}" style="align-items:flex-start">
  <p class="muted adm-intro__desc" style="max-width:62ch;line-height:1.95">${desc}</p>
  <div class="row adm-intro__acts">${badge('داده‌ی نمونه', 'orange')}${actions}</div></div>`;
const card = (title, sub, inner, action = '', cls = '') => `<section class="card mb adm-card ${cls}">
  <div class="row row--between adm-card__head" style="align-items:flex-start;margin-bottom:16px">
    <div><h2 style="font-size:18px">${title}</h2>${sub ? `<p class="small muted mt-s">${sub}</p>` : ''}</div>
    ${action}</div>${inner}</section>`;
const tbl = (heads, rows, mode = 'cards') => {
  const mainIdx = heads.findIndex(h => h);
  const labelled = rows.map(row => {
    let i = -1;
    return row.replace(/<td(\s[^>]*)?>/g, (m, attrs = '') => {
      i += 1;
      const cls = [i === mainIdx ? 'adm-cell-main' : '', heads[i] === '' && i === 0 ? 'adm-cell-check' : '',
        heads[i] === '' && i > 0 ? 'adm-cell-act' : ''].filter(Boolean).join(' ');
      const old = /class="([^"]*)"/.exec(attrs || '');
      const rest = (attrs || '').replace(/\s*class="[^"]*"/, '');
      const all = [old ? old[1] : '', cls].filter(Boolean).join(' ');
      return `<td${rest}${all ? ` class="${all}"` : ''} data-label="${heads[i] || ''}">`;
    });
  });
  return `<div class="tbl-wrap adm-tblwrap adm-tblwrap--${mode}"><table class="tbl adm-tbl adm-tbl--${mode}">
  <thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${labelled.join('')}</tbody></table></div>`;
};
const td = (inner, cls = '') => `<td${cls ? ` class="${cls}"` : ''}>${inner}</td>`;
const who = (name, sub, initial) => `<div class="row adm-who" style="flex-wrap:nowrap">
  <span class="avatar" style="width:42px;height:42px;font-size:16px;border-radius:11px">${initial || name[0]}</span>
  <div style="min-width:0"><strong style="color:var(--navy);display:block;line-height:1.6">${name}</strong>
  <span class="small muted">${sub}</span></div></div>`;
const toolbar = (ph, segs = [], extra = '') => `<div class="toolbar adm-toolbar">
  <label class="panel__search adm-search" style="display:flex;flex:1;min-width:220px;max-width:420px;background:#fff;border:1px solid var(--line)">
    ${icon('search')}<input type="search" placeholder="${ph}" aria-label="${ph}"></label>
  ${segs.length ? `<nav class="seg adm-seg" aria-label="پالایه‌ی وضعیت">${segs.map((s, i) =>
    `<a href="#" class="${i === 0 ? 'on' : ''}">${s}</a>`).join('')}</nav>` : ''}
  <span class="spacer"></span>${extra}
  <button class="btn btn--line" type="button" data-demo-toast="خروجی اکسل در نسخه‌ی بررسی طراحی نمونه است.">${icon('download')} خروجی اکسل</button>
</div>`;
const field = (label, control, hint = '') => `<div class="field adm-field"><label>${label}</label>${control}
  ${hint ? `<p class="hint">${hint}</p>` : ''}</div>`;
const inp = (ph, val = '', extra = '') => `<input class="input" placeholder="${ph}" value="${val}" ${extra}>`;
const sel = (opts, val = '') => `<select class="input">${opts.map(o =>
  `<option${o === val ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
const area = (ph, val = '', rows = 3) => `<textarea class="input" rows="${rows}" placeholder="${ph}">${val}</textarea>`;
const sw = (label, sub, on = true) => `<div class="row row--between adm-sw" style="padding:12px 0;border-bottom:1px solid var(--line);flex-wrap:nowrap">
  <div style="min-width:0"><strong style="color:var(--navy);display:block;font-size:14.5px">${label}</strong>
  ${sub ? `<span class="small muted">${sub}</span>` : ''}</div>
  <label class="switch"><input type="checkbox" ${on ? 'checked' : ''} aria-label="${label}"><span class="tr"></span></label></div>`;
const chk = (label, on = false) => `<label class="check adm-check"><input type="checkbox" ${on ? 'checked' : ''}><span class="box"></span>${label}</label>`;
const formGrid = inner => `<div class="grid grid--2 adm-formgrid">${inner}</div>`;
const kv = pairs => `<dl class="kv adm-kv">${pairs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const prog = (label, val, note, orange = false) => `<div class="adm-prog" style="margin-bottom:16px">
  <div class="row row--between" style="margin-bottom:7px"><span style="font-size:14px">${label}</span>
  <strong class="num" style="font-size:14px">${note}</strong></div>
  <div class="progress"><i class="${orange ? 'orange' : ''}" style="width:${val}%"></i></div></div>`;
const chart = cols => `<div class="chart adm-chart" role="img" aria-label="نمودار ستونی نمونه">
  ${cols.map(([label, h, hot]) => `<div class="col${hot ? ' hot' : ''}">
    <div class="bar-v" style="height:${h}%"><i style="height:100%"></i></div><span>${label}</span></div>`).join('')}</div>`;
const donutBox = (center, legend) => `<div class="adm-donutbox"><div class="donut"><i>${center}</i></div>
  <ul class="legend">${legend.map(([c, l, v]) =>
    `<li><span class="sw" style="background:${c}"></span>${l}<b>${v}</b></li>`).join('')}</ul></div>`;
const logLine = (time, text, kind = '') => `<div class="log-line adm-log"><time>${time}</time>
  <div style="flex:1">${text}</div>${kind ? badge(kind[0], kind[1]) : ''}</div>`;
const modal = (id, title, inner, submit, toast) => `<div class="modal adm-modal" id="${id}" role="dialog" aria-modal="true" aria-label="${title}">
  <div class="modal__box">
    <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
    <h2 style="font-size:20px;margin-bottom:18px">${title}</h2>
    <form data-demo-form data-toast="${toast}">${inner}
      <div class="row mt adm-modal__foot" style="justify-content:flex-start">
        <button class="btn btn--navy adm-modal__submit" type="submit">${submit}</button>
        <button class="btn btn--line" type="button" data-close>انصراف</button>
      </div></form></div></div>`;
const tabs = (items, panels) => `<div class="tabs mb adm-tabs" role="tablist" style="flex-wrap:wrap">
  ${items.map(([id, label], i) => `<button type="button" role="tab" class="tab${i === 0 ? ' on' : ''}" data-panel="${id}">${label}</button>`).join('')}</div>
  ${panels.map(([id, html], i) => `<div data-tab-panel="${id}" ${i ? 'hidden' : ''}>${html}</div>`).join('')}`;
const acc = items => `<div class="acc adm-acc">${items.map(([t, b], i) => `<div class="acc__item${i === 0 ? ' open' : ''}">
  <button class="acc__btn" type="button">${t}<span class="chev">${icon('chev')}</span></button>
  <div class="acc__body">${b}</div></div>`).join('')}</div>`;
const acts = (...btns) => `<div class="row adm-acts" style="flex-wrap:nowrap;gap:6px">${btns.join('')}</div>`;
const abtn = (label, href) => `<a class="btn btn--line adm-abtn" style="min-height:38px;padding:0 13px" href="${url(href)}">${label}</a>`;
const tbtn = (label, toast) => `<button class="btn btn--line" type="button" style="min-height:38px;padding:0 13px" data-demo-toast="${toast}">${label}</button>`;
const mbtn = (label, id) => `<button class="btn btn--line" type="button" style="min-height:38px;padding:0 13px" data-open-modal="${id}">${label}</button>`;
const statusBadge = s => badge(s, { 'فعال': 'ok', 'تحویل شده': 'ok', 'تایید شده': 'ok', 'منتشر شده': 'ok', 'پرداخت شده': 'ok',
  'در حال ارسال': 'warn', 'در انتظار بررسی': 'warn', 'نیازمند اصلاح': 'warn', 'در حال آماده‌سازی': 'info',
  'در حال بررسی': 'info', 'محدود': 'warn', 'مسدود': 'err', 'تعلیق موقت': 'err', 'بسته شده': '' }[s] ?? '');

/* ===== داده‌ی نمونه‌ی مدیریت ===== */
const USERS = [
  ['سارا محمدی', '۰۹۱۲ ـــ ۴۸۳۱', 'تهران', '۳ آذر ۱۴۰۵', 4, 156500000, 185, 'نقره‌ای', 'فعال'],
  ['امیر رضایی', '۰۹۳۵ ـــ ۲۱۰۴', 'اصفهان', '۲۸ آبان ۱۴۰۵', 3, 96200000, 640, 'نقره‌ای', 'فعال'],
  ['مریم کریمی', '۰۹۱۹ ـــ ۷۷۵۰', 'تهران', '۲۱ آبان ۱۴۰۵', 9, 312800000, 2180, 'طلایی', 'فعال'],
  ['علی حسینی', '۰۹۱۳ ـــ ۹۰۲۲', 'اصفهان', '۱۴ آبان ۱۴۰۵', 1, 6900000, 69, 'عادی', 'فعال'],
  ['زهرا احمدی', '۰۹۲۱ ـــ ۳۳۱۸', 'تهران', '۵ آبان ۱۴۰۵', 4, 128400000, 905, 'نقره‌ای', 'فعال'],
  ['حسین موسوی', '۰۹۱۰ ـــ ۵۵۶۷', 'تهران', '۲۹ مهر ۱۴۰۵', 2, 47300000, 320, 'عادی', 'محدود'],
  ['فاطمه نجفی', '۰۹۳۸ ـــ ۱۱۴۵', 'اصفهان', '۱۸ مهر ۱۴۰۵', 5, 156900000, 1310, 'طلایی', 'فعال'],
  ['رضا صادقی', '۰۹۱۲ ـــ ۸۸۰۹', 'تهران', '۹ مهر ۱۴۰۵', 0, 0, 0, 'عادی', 'مسدود'],
];
const PENDING_SELLERS = [
  ['مبلمان آریا', 'حقوقی', 'تهران', 'مبلمان', '۱۲ آذر ۱۴۰۵', 'مدارک کامل', 'در انتظار بررسی'],
  ['لوازم خانگی بهار', 'حقیقی', 'اصفهان', 'لوازم خانگی بزرگ', '۱۲ آذر ۱۴۰۵', 'مجوز کسب نیازمند اصلاح', 'نیازمند اصلاح'],
  ['فرش دستباف اصفهان', 'حقوقی', 'اصفهان', 'فرش و گلیم', '۱۱ آذر ۱۴۰۵', 'مدارک کامل', 'در انتظار بررسی'],
  ['روشنایی مهر', 'حقیقی', 'تهران', 'روشنایی', '۱۱ آذر ۱۴۰۵', 'شبا در حال احراز', 'در حال بررسی'],
  ['آشپزخانه‌ی نیلوفر', 'حقوقی', 'تهران', 'آشپزخانه و ظروف', '۱۰ آذر ۱۴۰۵', 'مدارک کامل', 'در انتظار بررسی'],
  ['کالای خواب آرام', 'حقیقی', 'اصفهان', 'کالای خواب', '۱۰ آذر ۱۴۰۵', 'قرارداد پذیرفته شده', 'در حال بررسی'],
  ['صوتی تصویری پارسا', 'حقوقی', 'تهران', 'صوتی و تصویری', '۹ آذر ۱۴۰۵', 'مدارک کامل', 'در انتظار بررسی'],
];
const ADMIN_ORDERS = [
  ['DS-10518', 'سارا محمدی', 'لوازم خانگی پارس', 92000000, 'اقساطی، بانک تجارت', 'در حال آماده‌سازی', '۱۲ آذر ۱۴۰۵', 'تهران'],
  ['DS-10517', 'امیر رضایی', 'خانه‌ی سبز و پارس', 12700000, 'نقدی', 'در حال ارسال', '۱۲ آذر ۱۴۰۵', 'اصفهان'],
  ['DS-10515', 'مریم کریمی', 'مبلمان چوبینه', 28500000, 'اقساطی، دیجی‌پی', 'در حال آماده‌سازی', '۱۲ آذر ۱۴۰۵', 'تهران'],
  ['DS-10512', 'زهرا احمدی', 'فرش‌سرای نقش جهان', 21500000, 'نقدی', 'تحویل شده', '۱۱ آذر ۱۴۰۵', 'اصفهان'],
  ['DS-10509', 'علی حسینی', 'خانه‌ی سبز', 6900000, 'اقساطی، تارا', 'در حال ارسال', '۱۱ آذر ۱۴۰۵', 'تهران'],
  ['DS-10504', 'فاطمه نجفی', 'لوازم خانگی پارس', 68500000, 'اقساطی، بانک مهر', 'تحویل شده', '۱۰ آذر ۱۴۰۵', 'اصفهان'],
  ['DS-10501', 'حسین موسوی', 'نور و روشنایی آوا', 9800000, 'نقدی', 'تحویل شده', '۱۰ آذر ۱۴۰۵', 'تهران'],
  ['DS-10498', 'سارا محمدی', 'کالای خانه‌ی اصفهان', 34900000, 'اقساطی، بانک تجارت', 'تحویل شده', '۹ آذر ۱۴۰۵', 'تهران'],
];
const orderRow = ([id, buyer, seller, total, pay, status, date, city]) => `<tr>
  ${td(`<a class="link lat" dir="ltr" href="${url('admin/order/')}">${id}</a><div class="small muted">${date}</div>`)}
  ${td(who(buyer, city))}${td(seller)}${td(`<strong class="num">${toman(total)}</strong>`)}
  ${td(pay)}${td(statusBadge(status))}${td(abtn('جزئیات', 'admin/order/'))}</tr>`;
const RETURNS = [
  ['RT-2081', 'DS-10491', 'سرویس روتختی دونفره', 'زهرا احمدی', 'خانه‌ی سبز', 'تغییر نظر خریدار', 'در انتظار پاسخ فروشنده', '۳۱ ساعت مانده'],
  ['RT-2079', 'DS-10482', 'یخچال و فریزر ساید بای ساید', 'سارا محمدی', 'لوازم خانگی پارس', 'آسیب در حمل', 'در حال بررسی کالا', '۴۸ ساعت مانده'],
  ['RT-2074', 'DS-10377', 'فرش ماشینی ۶ متری', 'امیر رضایی', 'فرش‌سرای نقش جهان', 'مغایرت رنگ با عکس', 'تایید شده', 'بازگشت پول در جریان'],
  ['RT-2070', 'DS-10360', 'قهوه‌ساز پارس خزر', 'علی حسینی', 'لوازم خانگی پارس', 'نقص فنی', 'در حال بررسی', '۶۰ ساعت مانده'],
  ['RT-2065', 'DS-10341', 'لوستر مدرن نورا', 'مریم کریمی', 'نور و روشنایی آوا', 'مغایرت اندازه', 'تایید شده', 'بازگشت پول انجام شد'],
];
const TICKETS = [
  ['TK-4418', 'زمان تحویل یخچال چه روزی است؟', 'سارا محمدی', 'سفارش', 'بالا', 'در حال بررسی', 'کارشناس پشتیبانی', '۱۲ آذر، ۱۰:۲۴'],
  ['TK-4415', 'امتیاز باشگاهم ثبت نشده است', 'امیر رضایی', 'باشگاه مشتریان', 'متوسط', 'در انتظار بررسی', 'تخصیص خودکار', '۱۲ آذر، ۰۹:۱۰'],
  ['TK-4411', 'برای مرجوعی فرش راهنمایی می‌خواهم', 'زهرا احمدی', 'مرجوعی', 'بالا', 'در حال بررسی', 'کارشناس پشتیبانی', '۱۱ آذر، ۱۸:۴۰'],
  ['TK-4406', 'قسط دیجی‌پی چطور پرداخت می‌شود؟', 'علی حسینی', 'خرید اقساطی', 'متوسط', 'در انتظار بررسی', 'تخصیص خودکار', '۱۱ آذر، ۱۶:۰۵'],
  ['TK-4398', 'نشانی تحویل را می‌خواهم عوض کنم', 'فاطمه نجفی', 'سفارش', 'بالا', 'در حال بررسی', 'مدیر تجربه‌ی مشتری', '۱۱ آذر، ۱۱:۳۲'],
  ['TK-4390', 'کد تخفیف جهیزیه اعمال نشد', 'حسین موسوی', 'کد تخفیف', 'کم', 'در انتظار بررسی', 'تخصیص خودکار', '۱۰ آذر، ۲۰:۱۵'],
];
const LOGS = [
  ['۱۲ آذر ۱۴۰۵، ۱۴:۰۲', '<strong>مدیر ارشد سامانه</strong> جدول کمیسیون دسته‌ی روشنایی را از ٪۱۶ به ٪۱۴ تغییر داد. تاریخ اثر: ۱ دی ۱۴۰۵.', ['قواعد مالی', 'warn']],
  ['۱۲ آذر ۱۴۰۵، ۱۲:۴۷', '<strong>مدیر فروشندگان</strong> مدارک فروشگاه «مبلمان چوبینه» را تایید کرد.', ['فروشنده', 'ok']],
  ['۱۲ آذر ۱۴۰۵، ۱۱:۱۹', '<strong>کارشناس بررسی کالا</strong> کالای «ماشین لباسشویی دوو» را برای اصلاح عکس برگرداند.', ['کالا', '']],
  ['۱۲ آذر ۱۴۰۵، ۱۰:۰۵', '<strong>مدیر مالی</strong> تسویه‌ی دوره‌ی ۱ تا ۷ آذر را با تایید دوم صادر کرد.', ['تسویه', 'ok']],
  ['۱۲ آذر ۱۴۰۵، ۰۹:۳۱', '<strong>کارشناس پشتیبانی</strong> به تیکت TK-4418 پاسخ داد.', ['پشتیبانی', 'info']],
  ['۱۱ آذر ۱۴۰۵، ۲۳:۵۸', 'ورود موفق <strong>مدیر عملیات</strong> با احراز هویت دومرحله‌ای ثبت شد.', ['امنیت', 'navy']],
  ['۱۱ آذر ۱۴۰۵، ۲۱:۱۴', 'مشاهده‌ی اطلاعات حساس کاربر توسط <strong>مدیر تجربه‌ی مشتری</strong> در لاگ ثبت شد.', ['دسترسی حساس', 'warn']],
];
const COMMISSION = [
  ['لوازم خانگی بزرگ', 8, 'یخچال، لباسشویی، اجاق، ظرفشویی'],
  ['مبلمان', 12, 'مبل، میز ناهارخوری، کمد'],
  ['فرش و گلیم', 10, 'فرش ماشینی و دستباف، گلیم'],
  ['آشپزخانه و ظروف', 15, 'سرویس قابلمه و غذاخوری'],
  ['کالای خواب', 14, 'تخت، تشک، روتختی'],
  ['روشنایی', 16, 'لوستر، آباژور'],
  ['صوتی و تصویری', 7, 'تلویزیون، ساندبار'],
  ['لوازم برقی کوچک', 12, 'جاروی رباتیک، قهوه‌ساز'],
];

/* ===== ۱. ورود مدیر ===== */
function login() {
  const body = `<style>.otp{gap:8px}.otp input{width:min(54px,12.5vw);height:min(60px,15vw)}</style>
  <section class="adm-login" style="min-height:100dvh;display:grid;grid-template-columns:minmax(0,460px);justify-content:center;align-content:center;padding:32px 18px;
      background:linear-gradient(150deg,var(--navy) 0%,var(--steel) 78%)">
    <div style="width:min(460px,100%)">
      <div style="text-align:center;margin-bottom:26px">
        <img src="${root()}assets/logo/2sarsoud-logo-white.svg" alt="دوسر سود" width="132" style="margin:0 auto 12px">
        <p style="color:#C9D6E8;font-size:14px">پنل مدیریت دوسر سود</p>
      </div>
      <div class="card adm-login__card" style="padding:32px">
        <h1 style="font-size:22px;margin-bottom:8px">ورود همکاران دوسر سود</h1>
        <p class="muted" style="margin-bottom:24px;line-height:1.95">با حساب داخلی خودتان وارد شوید. بعد از رمز عبور، کد احراز هویت دومرحله‌ای از شما پرسیده می‌شود.</p>
        <form data-demo-form data-toast="در نسخه‌ی بررسی طراحی، ورود مدیر نمونه است." data-goto="${url('admin/')}">
          ${field('نام کاربری یا ایمیل سازمانی', inp('مثلاً: ops@2sarsod.com', '', 'dir="ltr" style="text-align:left" autocomplete="username"'))}
          ${field('رمز عبور', inp('رمز عبور شما', '', 'type="password" autocomplete="current-password"'))}
          ${field('کد احراز هویت دومرحله‌ای', `<div class="otp" dir="ltr">
            ${'<input inputmode="numeric" maxlength="1" aria-label="رقم کد">'.repeat(6)}</div>`,
            'کد شش‌رقمی برنامه‌ی احراز هویت را وارد کنید.')}
          <div class="row row--between mb adm-login__row">
            ${chk('مرا در این دستگاه به یاد بسپار')}
            <a class="link" href="#" data-demo-toast="بازیابی رمز از مسیر مدیر ارشد سامانه انجام می‌شود.">رمز را فراموش کرده‌ام</a>
          </div>
          <button class="btn btn--primary btn--block" type="submit">ورود به پنل مدیریت</button>
        </form>
        <div class="alert alert--info mt">${icon('shield')}<span>این نشانی مخصوص همکاران داخلی است و در موتورهای جست‌وجو نمایه نمی‌شود. همه‌ی ورودها در لاگ امنیتی ثبت می‌شوند.</span></div>
      </div>
      <p class="small" style="text-align:center;color:#AFC0D6;margin-top:18px">
        خریدار هستید؟ <a class="link link--light" href="${url('login/')}">ورود خریداران</a>
        · فروشنده هستید؟ <a class="link link--light" href="${url('seller/')}">پنل فروشنده</a></p>
    </div></section>`;
  return bareShell({ title: 'ورود مدیر', body });
}

/* ===== ۲. داشبورد ===== */
function dashboard() {
  const queues = [
    ['فروشنده‌ی منتظر تایید مدارک', 7, 'قدیمی‌ترین: ۹ آذر', 'admin/sellers/', 'shop'],
    ['کالای منتظر بررسی و انتشار', 12, 'قدیمی‌ترین: ۱۱ آذر', 'admin/products/', 'box'],
    ['مرجوعی منتظر تصمیم', 5, 'یک مورد نزدیک پایان مهلت', 'admin/returns/', 'refresh'],
    ['تسویه‌ی منتظر تایید دوم', 3, 'دوره‌ی ۸ تا ۱۲ آذر', 'admin/finance/', 'wallet'],
    ['تیکت بی‌پاسخ', 9, 'سه تیکت با اولویت بالا', 'admin/support/', 'ticket'],
    ['درخواست خرید اقساطی در بررسی', 14, 'نزد چهار ارائه‌دهنده', 'admin/instalments/', 'card'],
  ];
  const body = `
  ${intro('تصویر امروز کسب‌وکار در یک نگاه: فروش، سفارش‌ها، صف‌های کاری و هشدارهای عملیاتی. روی هر کارت یا ردیف بزنید تا به فهرست همان داده برسید.',
    `<span class="small muted">آخرین به‌روزرسانی نمونه: ۱۲ آذر ۱۴۰۵، ساعت ۱۴:۳۰</span>`)}
  <div class="grid grid--4 mb">
    ${statCard('فروش امروز (نمونه)', toman(486500000), '<span class="up">٪۱۲ بیشتر</span> از دیروز')}
    ${statCard('سفارش‌های امروز (نمونه)', fa(38) + ' سفارش', fa(6) + ' سفارش اقساطی، ' + fa(32) + ' سفارش نقدی')}
    ${statCard('درآمد کمیسیون این ماه (نمونه)', toman(312400000), 'نرخ کمیسیون دسته‌ها: ٪۵ تا ٪۲۵')}
    ${statCard('کاربر و فروشنده‌ی تازه‌ی امروز', fa(124) + ' خریدار', fa(3) + ' فروشنده‌ی تازه در صف تایید')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('روند فروش هفت روز گذشته', 'مبلغ فروش روزانه به تومان، داده‌ی نمونه',
      chart([['شنبه', 52], ['یکشنبه', 64], ['دوشنبه', 58], ['سه‌شنبه', 72], ['چهارشنبه', 69], ['پنجشنبه', 88, true], ['جمعه', 79]]),
      `<nav class="seg"><a href="#" class="on">روزانه</a><a href="#">هفتگی</a><a href="#">ماهانه</a></nav>`)}
    ${card('سفارش‌ها بر اساس وضعیت', 'سهم هر وضعیت از سفارش‌های باز، داده‌ی نمونه',
      donutBox(fa(96) + '<br><small>سفارش باز</small>', [
        ['var(--navy)', 'در حال آماده‌سازی', pct(46)], ['var(--steel)', 'در حال ارسال', pct(28)],
        ['var(--orange)', 'منتظر پرداخت', pct(14)], ['#D8DEE6', 'مرجوعی و لغو', pct(12)]]))}
  </div>
  ${card('صف‌های کاری نیازمند اقدام', 'هر صف، مسئول مشخص و مهلت کاری دارد تا هیچ کاری بی‌صاحب نماند',
    `<div class="grid grid--3 adm-queues">${queues.map(([t, n, sub, href, ic]) => `
      <a class="card adm-queue" href="${url(href)}" style="padding:18px;display:block">
        <div class="row row--between"><span style="color:var(--steel)">${icon(ic)}</span>${badge(fa(n) + ' کار باز', 'warn')}</div>
        <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block;margin:12px 0 4px;font-size:15.5px">${t}</strong>
        <span class="small muted">${sub}</span></a>`).join('')}</div>`)}
  <div class="grid grid--2" style="align-items:start">
    <div>
      ${card('سفارش‌های اخیر', 'آخرین سفارش‌های ثبت‌شده در تهران و اصفهان',
        tbl(['سفارش', 'خریدار', 'مبلغ', 'وضعیت', ''],
          ADMIN_ORDERS.slice(0, 5).map(([id, buyer, , total, , status, date]) => `<tr>
            ${td(`<a class="link lat" dir="ltr" href="${url('admin/order/')}">${id}</a><div class="small muted">${date}</div>`)}
            ${td(buyer)}${td(`<strong class="num">${toman(total)}</strong>`)}
            ${td(statusBadge(status))}${td(abtn('جزئیات', 'admin/order/'))}</tr>`)),
        abtn('همه‌ی سفارش‌ها', 'admin/orders/'))}
    </div>
    <div>
      ${card('هشدارهای عملیاتی', 'مواردی که بهتر است امروز به آن‌ها رسیدگی شود', `
        <div class="alert alert--warn mb">${icon('clock')}<span><strong>یک سفارش</strong> از مهلت آماده‌سازی گذشته است. <a class="link" href="${url('admin/orders/')}">پیگیری سفارش</a></span></div>
        <div class="alert alert--info mb">${icon('box')}<span>موجودی «جاروی رباتیک پارس خزر» رو به پایان است و کالا پرفروش است. <a class="link" href="${url('admin/products/')}">دیدن کالا</a></span></div>
        <div class="alert alert--ok">${icon('check')}<span>تسویه‌ی دوره‌ی گذشته با موفقیت به حساب فروشندگان نشست. <a class="link" href="${url('admin/finance/')}">گزارش تسویه</a></span></div>`)}
      ${card('برترین فروشندگان دوره', 'بر اساس فروش نمونه‌ی این ماه',
        SELLERS.slice(0, 4).map((s, i) => prog(`${fa(i + 1)}. ${s.name}`, 92 - i * 14,
          toman([1240000000, 980000000, 760000000, 610000000][i]))).join(''))}
    </div>
  </div>`;
  return P('admin/', 'داشبورد مدیریت', body);
}

/* ===== ۳. کاربران ===== */
function users() {
  const body = `
  ${intro('همه‌ی حساب‌های خریداران این‌جا دیده می‌شوند. با نام، موبایل، ایمیل یا کد ملی جست‌وجو کنید و بر اساس شهر، وضعیت حساب و سطح باشگاه پالایه بگذارید.')}
  <div class="grid grid--4 mb">
    ${statCard('خریداران ثبت‌نامی (نمونه)', fa(18420), fa(124) + ' نفر امروز')}
    ${statCard('خریدار فعال این ماه', fa(3260), 'دست‌کم یک سفارش')}
    ${statCard('عضو باشگاه مشتریان', fa(12940), 'سطح طلایی: ' + fa(860) + ' نفر')}
    ${statCard('حساب محدود یا مسدود', fa(17), 'با دلیل و مدت مشخص')}
  </div>
  ${toolbar('جست‌وجو با نام، موبایل، ایمیل یا کد ملی', ['همه', 'فعال', 'محدود', 'مسدود', 'تهران', 'اصفهان'])}
  ${card('فهرست خریداران', 'اطلاعات حساس مثل کد ملی پوشیده دیده می‌شود و نمایش کامل آن در لاگ ثبت می‌شود',
    tbl(['خریدار', 'شهر و ثبت‌نام', 'سفارش', 'مجموع خرید', 'امتیاز باشگاه', 'وضعیت', ''],
      USERS.map(([name, phone, city, date, orders, total, points, level, status]) => `<tr>
        ${td(who(name, phone))}${td(`${city}<div class="small muted">${date}</div>`)}
        ${td(fa(orders))}${td(total ? `<strong class="num">${toman(total)}</strong>` : 'هنوز خریدی ندارد')}
        ${td(`${fa(points)} امتیاز<div class="small muted">سطح ${level}</div>`)}
        ${td(statusBadge(status))}${td(abtn('پرونده', 'admin/user/'))}</tr>`)))}
  ${pager(1, 6)}`;
  return P('admin/users/', 'کاربران (خریداران)', body);
}

/* ===== ۴. جزئیات کاربر ===== */
function userDetail() {
  const u = USERS[0];
  const orders = ADMIN_ORDERS.filter(o => o[1] === u[0]).concat([ADMIN_ORDERS[3]]);
  const body = `
  ${subhead('جزئیات کاربر', 'admin/users/')}
  ${intro('پرونده‌ی کامل خریدار: مشخصات، سفارش‌ها، کیف پول، باشگاه، تیکت‌ها و تاریخچه‌ی تغییرات حساب.',
    abtn('بازگشت به فهرست کاربران', 'admin/users/'), 'adm-intro--detail')}
  <div class="grid grid--2" style="align-items:start">
    <div>
      ${card('مشخصات خریدار', '', `
        <div class="row mb"><span class="avatar" style="width:60px;height:60px;font-size:24px">س</span>
          <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:19px;display:block">سارا محمدی</strong>
          ${statusBadge('فعال')} ${badge('سطح نقره‌ای باشگاه')}</div></div>
        ${kv([['شماره‌ی موبایل', '۰۹۱۲ ـــ ۴۸۳۱'], ['ایمیل', 'sara.m@example.com'],
          ['کد ملی', '۰۰۱ ـــ ـــ ۴۵ (پوشیده)'], ['شهر', 'تهران'],
          ['تاریخ ثبت‌نام', '۳ آذر ۱۴۰۵'], ['آخرین ورود', '۱۲ آذر ۱۴۰۵، ساعت ۰۹:۴۱'],
          ['نشانی پیش‌فرض', 'تهران، سعادت‌آباد، خیابان سرو غربی (نشانی کامل پوشیده است)']])}
        <div class="row mt">
          ${mbtn('ارسال پیام به کاربر', 'modal-user-msg')}
          ${tbtn('نمایش اطلاعات حساس', 'نمایش اطلاعات حساس در لاگ امنیتی ثبت می‌شود.')}
        </div>`)}
      ${card('کیف پول و باشگاه', 'موجودی و امتیاز نمونه‌ی این خریدار', `
        <div class="grid grid--2 mb">
          ${statCard('موجودی کیف پول', toman(680000), 'شامل کش‌بک سفارش‌های قبلی')}
          ${statCard('امتیاز باشگاه', fa(185) + ' امتیاز', 'معادل ' + toman(185000) + '، سقف موجودی ' + fa(5000) + ' امتیاز')}
        </div>
        ${prog('پیشرفت تا سقف موجودی امتیاز', 4, fa(185) + ' از ' + fa(5000))}
        <p class="small muted">قاعده‌ی باشگاه: هر ۱۰۰ هزار تومان خرید، ۱ امتیاز؛ هر امتیاز ۱ هزار تومان؛ استفاده تا ۲۰٪ مبلغ سفارش؛ کش‌بک ۲٪ با سقف ۵۰۰ هزار تومان در هر سفارش.</p>
        <div class="row mt">${mbtn('شارژ یا کسر دستی کیف پول', 'modal-wallet')}
        ${mbtn('افزودن یا کسر امتیاز', 'modal-points')}</div>`)}
    </div>
    <div>
      ${card('سفارش‌های خریدار', '',
        tbl(['سفارش', 'مبلغ', 'پرداخت', 'وضعیت', ''],
          orders.map(([id, , , total, pay, status, date]) => `<tr>
            ${td(`<a class="link lat" dir="ltr" href="${url('admin/order/')}">${id}</a><div class="small muted">${date}</div>`)}
            ${td(`<strong class="num">${toman(total)}</strong>`)}${td(pay)}
            ${td(statusBadge(status))}${td(abtn('جزئیات', 'admin/order/'))}</tr>`)))}
      ${card('تیکت‌ها و نظرها', '', `
        ${logLine('۱۲ آذر، ۱۰:۲۴', 'تیکت <span class="lat" dir="ltr">TK-4418</span>: زمان تحویل یخچال چه روزی است؟', ['در حال بررسی', 'info'])}
        ${logLine('۹ آذر، ۱۹:۰۲', 'نظر خریدار برای «فرش ماشینی فرش مشهد» با امتیاز ۵ ثبت و منتشر شد.', ['منتشر شده', 'ok'])}
        ${logLine('۵ آذر، ۱۳:۴۷', 'پرسش درباره‌ی گارانتی ماشین لباسشویی پاسخ داده شد.', ['پاسخ داده شد', 'ok'])}`)}
      ${card('محدودیت و مسدودسازی حساب', 'هر اقدام با دلیل و مدت ثبت و به خریدار اعلام می‌شود؛ سفارش‌های پرداخت‌شده سر جایشان می‌مانند', `
        <form data-demo-form data-toast="در نسخه‌ی بررسی طراحی، این اقدام نمونه است و روی حساب واقعی اعمال نمی‌شود.">
          ${formGrid(field('نوع اقدام', sel(['محدود کردن خرید و ثبت نظر', 'مسدود کردن ورود به حساب', 'رفع محدودیت و مسدودیت'])) +
            field('مدت', sel(['۷ روز', '۳۰ روز', 'تا بررسی کامل پرونده'])))}
          ${field('دلیل اقدام', area('دلیل را روشن بنویسید؛ همین متن برای خریدار هم ارسال می‌شود.'))}
          <button class="btn btn--navy" type="submit">ثبت اقدام با دلیل</button>
        </form>`)}
    </div>
  </div>
  ${card('یادداشت داخلی و تاریخچه‌ی حساب', 'یادداشت‌ها فقط برای تیم داخلی دیده می‌شوند و تاریخچه قابل حذف و ویرایش نیست', `
    ${logLine('۱۲ آذر، ۱۰:۳۰', '<strong>کارشناس پشتیبانی:</strong> خریدار برای تحویل یخچال بازه‌ی عصر را ترجیح می‌دهد.')}
    ${logLine('۹ آذر، ۱۶:۱۲', 'کش‌بک سفارش DS-10498 به مبلغ ' + toman(500000) + ' به کیف پول برگشت.', ['کش‌بک', 'ok'])}
    ${logLine('۳ آذر، ۱۱:۰۵', 'حساب خریدار با شماره‌ی موبایل ساخته شد.')}`)}
  ${modal('modal-user-msg', 'ارسال پیام به سارا محمدی', `
    ${field('کانال ارسال', sel(['پیامک', 'ایمیل', 'اعلان داخل حساب']))}
    ${field('قالب آماده', sel(['متن آزاد', 'پیگیری سفارش', 'یادآوری امتیاز نزدیک انقضا', 'جبران و عذرخواهی']))}
    ${field('متن پیام', area('سلام سارا محمدی عزیز، ...'))}`,
    'ارسال پیام', 'پیام نمونه ثبت شد و در تاریخچه‌ی کاربر قرار گرفت.')}
  ${modal('modal-wallet', 'شارژ یا کسر دستی کیف پول', `
    <div class="alert alert--warn mb">${icon('alert')}<span>این اقدام فقط برای نقش مالی است، تایید دوم می‌خواهد و با سند جدا در دفتر مالی ثبت می‌شود.</span></div>
    ${formGrid(field('نوع', sel(['شارژ کیف پول', 'کسر از کیف پول'])) + field('مبلغ (تومان)', inp('مثلاً ۵۰۰۰۰۰')))}
    ${field('دلیل', area('دلیل این تغییر را بنویسید.'))}`,
    'ثبت برای تایید دوم', 'درخواست نمونه برای تایید دوم ثبت شد.')}
  ${modal('modal-points', 'افزودن یا کسر امتیاز باشگاه', `
    ${formGrid(field('نوع', sel(['افزودن امتیاز', 'کسر امتیاز'])) + field('تعداد امتیاز', inp('مثلاً ۱۰۰')))}
    ${field('دلیل', area('مثلاً: جبران تاخیر در ارسال سفارش. این دلیل در تاریخچه‌ی امتیاز خریدار دیده می‌شود.'))}`,
    'ثبت تغییر امتیاز', 'تغییر امتیاز نمونه ثبت شد.')}
  ${admBar(`<button class="btn btn--line" type="button" data-demo-toast="نمایش اطلاعات حساس در لاگ امنیتی ثبت می‌شود.">اطلاعات حساس</button>
    <button class="btn btn--primary" type="button" data-open-modal="modal-user-msg">ارسال پیام به کاربر</button>`)}`;
  return P('admin/users/', 'جزئیات کاربر', body);
}

/* ===== ۵. نقش‌ها و دسترسی ===== */
function roles() {
  const roleRows = [
    ['مدیر ارشد سامانه', 'همه‌ی بخش‌ها و اقدام‌ها', 2], ['مدیر عملیات', 'سفارش، ارسال، مرجوعی، نصب و مونتاژ', 3],
    ['کارشناس عملیات', 'پیشبرد سفارش و ارسال', 6], ['مدیر فروشندگان و تامین', 'تایید فروشنده، کالا و کاتالوگ', 2],
    ['کارشناس بررسی کالا و محتوا', 'بررسی کالا، نظر و محتوا', 5], ['مدیر مالی و خدمات اعتباری', 'تسویه، کمیسیون، بازپرداخت', 2],
    ['کارشناس مالی', 'آماده‌سازی تسویه و گزارش مالی', 3], ['مدیر بازاریابی و رشد', 'بنر، کمپین، کد تخفیف، باشگاه', 2],
    ['کارشناس محتوا و سئو', 'وبلاگ و صفحه‌های محتوایی', 4], ['مدیر تجربه‌ی مشتری', 'پشتیبانی، تیکت و شکایت', 2],
    ['کارشناس پشتیبانی', 'پاسخ تیکت و چت آنلاین', 9], ['مدیر شبکه‌ی نمایندگان', 'نمایندگان و کمیسیون آن‌ها', 1],
    ['کارشناس درمانگری مالی و اثر اجتماعی', 'پرونده‌های درمانگری و صندوق اثر', 2],
    ['مدیر فناوری', 'تنظیمات فنی و یکپارچه‌سازی', 2], ['ناظر ریسک و انطباق', 'مشاهده‌ی فقط‌خواندنی و ممیزی', 1],
    ['تحلیل‌گر داده و هوش تجاری', 'گزارش و خروجی، بدون داده‌ی شخصی', 2],
  ];
  const staff = [
    ['مدیر ارشد سامانه', 'admin@2sarsod.com', 'مدیر ارشد سامانه', 'فعال', 'امروز، ۰۸:۵۷'],
    ['مدیر عملیات', 'ops@2sarsod.com', 'مدیر عملیات', 'فعال', 'امروز، ۰۹:۱۲'],
    ['مدیر مالی', 'finance@2sarsod.com', 'مدیر مالی و خدمات اعتباری', 'فعال', 'دیروز، ۱۷:۴۰'],
    ['کارشناس پشتیبانی', 'support@2sarsod.com', 'کارشناس پشتیبانی', 'فعال', 'امروز، ۱۰:۰۳'],
    ['کارشناس محتوا', 'content@2sarsod.com', 'کارشناس محتوا و سئو', 'محدود', '۱۰ آذر، ۱۵:۲۶'],
  ];
  const body = `
  ${intro('دسترسی پنل بر اساس نقش است و هر نقش فقط همان چیزی را می‌بیند که برای کارش لازم است. اقدام‌های مالی حساس به دو نفر نیاز دارند: یک نفر آماده می‌کند و نفر دوم تایید می‌کند.',
    mbtn('ساخت حساب داخلی تازه', 'modal-staff'))}
  <div class="grid grid--4 mb">
    ${statCard('حساب‌های داخلی فعال (نمونه)', fa(48), 'همه با احراز هویت دومرحله‌ای')}
    ${statCard('نقش‌های تعریف‌شده', fa(16), 'بر اساس ساختار سازمانی دوسر سود')}
    ${statCard('اقدام‌های نیازمند تایید دوم', fa(6) + ' نوع', 'تسویه، بازپرداخت، کمیسیون و مانند آن')}
    ${statCard('تغییر نقش در این ماه', fa(3), 'همه در لاگ امنیتی ثبت شده‌اند')}
  </div>
  ${card('نقش‌های سازمان', 'مجوزها در سطح بخش و اقدام تعریف می‌شوند: مشاهده، ایجاد، ویرایش، تایید، حذف، خروجی و مشاهده‌ی اطلاعات حساس',
    tbl(['نقش', 'دامنه‌ی کار در پنل', 'تعداد همکار', ''],
      roleRows.map(([r, scope, n]) => `<tr>${td(`<strong style="color:var(--navy)">${r}</strong>`)}
        ${td(scope)}${td(fa(n) + ' نفر')}${td(tbtn('مجوزها', 'ویرایش مجوز نقش در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('حساب‌های داخلی', 'غیرفعال کردن حساب همکار، همه‌ی نشست‌های او را همان لحظه می‌بندد و تاریخچه‌ی کارهایش می‌ماند',
      tbl(['همکار', 'نقش', 'وضعیت', 'آخرین ورود', ''],
        staff.map(([name, mail, role, status, last]) => `<tr>
          ${td(who(name, mail))}${td(role)}${td(statusBadge(status))}${td(last)}
          ${td(tbtn('مدیریت', 'مدیریت حساب همکار در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}
    ${card('ماتریس مجوز یک نقش نمونه', 'نقش کارشناس پشتیبانی؛ هر خانه را می‌شود جداگانه تنظیم کرد', `
      ${[['مشاهده‌ی سفارش و کاربر', true], ['پاسخ تیکت و چت آنلاین', true],
         ['جبران محدود برای خریدار', true], ['لغو سفارش پرداخت‌شده', false],
         ['بازپرداخت و تسویه', false], ['مشاهده‌ی اطلاعات حساس', false],
         ['خروجی گرفتن از داده‌ی کاربران', false]].map(([l, on]) => sw(l, '', on)).join('')}
      <p class="small muted mt">تغییر نقش و مجوزها فقط کار مدیر ارشد است و به ناظر ریسک و انطباق اطلاع داده می‌شود.</p>`)}
  </div>
  ${modal('modal-staff', 'ساخت حساب داخلی تازه', `
    ${formGrid(field('نام و نام خانوادگی', inp('نام همکار')) + field('ایمیل سازمانی', inp('name@2sarsod.com', '', 'dir="ltr" style="text-align:left"')))}
    ${formGrid(field('شماره‌ی موبایل', inp('۰۹۱۲ ـــ ـــ ـــ')) + field('نقش', sel(roleRows.map(r => r[0]))))}
    <p class="small muted">دعوت‌نامه‌ی فعال‌سازی، تنظیم رمز و احراز هویت دومرحله‌ای برای همکار ارسال می‌شود.</p>`,
    'ارسال دعوت‌نامه', 'دعوت‌نامه‌ی نمونه ثبت شد.')}`;
  return P('admin/roles/', 'نقش‌ها و دسترسی‌های داخلی', body);
}

/* ===== ۶. فروشندگان و صف تایید ===== */
function sellers() {
  const body = `
  ${intro('هیچ فروشنده‌ای بدون بررسی مدارک و تایید تیم فروشندگان فعال نمی‌شود. درخواست‌های تازه در صف بررسی‌اند و هر مدرک جداگانه تایید یا برای اصلاح برگردانده می‌شود.')}
  <div class="grid grid--4 mb">
    ${statCard('فروشندگان فعال (نمونه)', fa(142), 'تهران و اصفهان')}
    ${statCard('در صف تایید مدارک', fa(7), 'قدیمی‌ترین درخواست: ۹ آذر')}
    ${statCard('نیازمند توجه', fa(4), 'شاخص عملکرد پایین‌تر از حد مجاز')}
    ${statCard('محدود یا تعلیق موقت', fa(3), 'با دلیل، مدت و اطلاع به فروشنده')}
  </div>
  ${toolbar('جست‌وجو با نام فروشگاه، شهر یا دسته‌بندی', ['صف تایید مدارک', 'همه‌ی فروشندگان', 'فعال', 'نیازمند توجه', 'محدود'])}
  ${card('صف تایید مدارک فروشندگان', 'تصمیم نهایی: تایید و فعال‌سازی، برگرداندن برای اصلاح، یا درخواست اطلاعات بیشتر؛ در هر حالت پیام خودکار برای فروشنده ارسال می‌شود',
    tbl(['فروشگاه', 'نوع و شهر', 'دسته‌ی درخواستی', 'تاریخ درخواست', 'وضعیت مدارک', 'وضعیت', ''],
      PENDING_SELLERS.map(([name, type, city, cat, date, docs, status]) => `<tr>
        ${td(who(name, type + '، ' + city))}${td(type + '، ' + city)}${td(cat)}${td(date)}
        ${td(docs)}${td(statusBadge(status))}
        ${td(acts(abtn('بررسی پرونده', 'admin/seller/'), tbtn('تایید', 'تایید فروشنده در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${card('فروشندگان فعال', 'امتیاز عملکرد از ارسال به‌موقع، لغو، مرجوعی، پاسخ‌گویی و نظر خریداران ساخته می‌شود',
    tbl(['فروشگاه', 'شهر', 'کالا', 'فروش این ماه', 'امتیاز خریداران', 'وضعیت', ''],
      SELLERS.map((s, i) => `<tr>${td(who(s.name, 'از سال ' + s.since, s.initial))}${td(s.city)}
        ${td(fa(48 + i * 17) + ' کالا')}${td(`<strong class="num">${toman(1240000000 - i * 130000000)}</strong>`)}
        ${td(`${stars(s.rating)} ${fa(s.rating)}`)}${td(statusBadge('فعال'))}
        ${td(abtn('نظارت', 'admin/seller/'))}</tr>`)))}
  ${pager(1, 4)}`;
  return P('admin/sellers/', 'فروشندگان و صف تایید', body);
}

/* ===== ۷. جزئیات و نظارت فروشنده ===== */
function sellerDetail() {
  const s = SELLERS[0];
  const docs = [
    ['کارت ملی و شناسنامه‌ی صاحب فروشگاه', 'تایید شده'], ['مجوز کسب و پروانه‌ی فعالیت', 'تایید شده'],
    ['شماره‌ی شبای بانکی به نام صاحب حساب', 'تایید شده'], ['نشانی و تلفن ثابت محل فعالیت', 'تایید شده'],
    ['قرارداد همکاری، نسخه‌ی ۲، پذیرفته‌شده در ۴ آبان ۱۴۰۵', 'تایید شده'],
    ['آموزش اجباری فروشندگان', 'در حال بررسی'],
  ];
  const body = `
  ${subhead('جزئیات فروشنده', 'admin/sellers/')}
  ${intro('تصویر کامل فروشنده در یک صفحه: مدارک، قرارداد، کالاها، سفارش‌ها، شاخص‌های عملکرد، تسویه‌ها و اقدام‌های نظارتی.',
    abtn('بازگشت به فهرست فروشندگان', 'admin/sellers/'), 'adm-intro--detail')}
  <div class="grid grid--4 mb">
    ${statCard('فروش این ماه (نمونه)', toman(1240000000), fa(212) + ' سفارش')}
    ${statCard('امتیاز خریداران', fa(s.rating) + ' از ۵', fa(s.reviews) + ' نظر خریداران')}
    ${statCard('مانده‌ی قابل تسویه', toman(386400000), 'پس از کسر کمیسیون و جریمه‌ها')}
    ${statCard('کالاهای منتشرشده', fa(86) + ' کالا', fa(3) + ' کالا در صف بررسی')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    <div>
      ${card('مشخصات و مدارک', '', `
        <div class="row mb"><span class="avatar" style="width:60px;height:60px;font-size:24px">${s.initial}</span>
          <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:19px;display:block">${s.name}</strong>
          ${statusBadge('فعال')} ${badge(s.city)} ${badge('از سال ' + s.since)}</div></div>
        ${kv([['نوع فروشنده', 'حقوقی'], ['دسته‌بندی‌ها', 'کالای خواب، آشپزخانه و ظروف، لوازم خانگی'],
          ['نشانی محل فعالیت', 'تهران، خیابان جمهوری (نشانی کامل پوشیده است)'],
          ['شبای تسویه', 'IR ـــ ـــ ـــ ۴۸۲۱ (پوشیده)'], ['قرارداد همکاری', 'نسخه‌ی ۲، پذیرفته‌شده']])}
        <hr class="divider">
        ${docs.map(([d, st]) => `<div class="row row--between" style="padding:10px 0;border-bottom:1px solid var(--line)">
          <span style="font-size:14.5px">${icon('file')} ${d}</span>${statusBadge(st)}</div>`).join('')}
        <div class="row mt">${tbtn('تغییر شبا با احراز دوباره', 'تغییر شبا نیازمند احراز دوباره‌ی مالکیت حساب و مکث امنیتی پیش از اولین تسویه است.')}</div>`)}
      ${card('شاخص‌های عملکرد', 'برای هر شاخص حد مجاز در تنظیمات تعریف شده است', `
        ${prog('ارسال به‌موقع', 96, pct(96))}
        ${prog('پاسخ به پرسش و تیکت در مهلت', 91, pct(91))}
        ${prog('سفارش بدون لغو از سوی فروشنده', 98, pct(98))}
        ${prog('مرجوعی به دلیل مغایرت کالا', 4, pct(4), true)}
        <p class="small muted">اگر شاخصی از حد مجاز پایین‌تر بیاید، فروشنده هشدار می‌گیرد و در فهرست «نیازمند توجه» قرار می‌گیرد.</p>`)}
    </div>
    <div>
      ${card('سفارش‌های اخیر فروشنده', '',
        tbl(['سفارش', 'خریدار', 'مبلغ', 'وضعیت', ''],
          ADMIN_ORDERS.slice(0, 4).map(([id, buyer, , total, , status]) => `<tr>
            ${td(`<a class="link lat" dir="ltr" href="${url('admin/order/')}">${id}</a>`)}
            ${td(buyer)}${td(`<strong class="num">${toman(total)}</strong>`)}
            ${td(statusBadge(status))}${td(abtn('جزئیات', 'admin/order/'))}</tr>`)))}
      ${card('تسویه‌ها و جریمه‌ها', 'جریمه طبق جدول مصوب در تسویه کسر می‌شود و فروشنده حق اعتراض دارد', `
        ${logLine('۸ آذر ۱۴۰۵', 'تسویه‌ی دوره‌ی ۱ تا ۷ آذر: ' + toman(412800000) + ' به شبای فروشنده نشست.', ['پرداخت شده', 'ok'])}
        ${logLine('۵ آذر ۱۴۰۵', 'جریمه‌ی تاخیر در ارسال یک سفارش: ' + toman(850000) + '، با شرح روشن در صورتحساب فروشنده.', ['جریمه', 'warn'])}
        ${logLine('۱ آذر ۱۴۰۵', 'اعتراض فروشنده به جریمه‌ی آبان بررسی و نتیجه به او اعلام شد.', ['رسیدگی شد', 'info'])}`)}
      ${card('اقدام نظارتی پلکانی', 'هر پله با دلیل، مدت و اطلاع به فروشنده ثبت می‌شود', `
        <form data-demo-form data-toast="در نسخه‌ی بررسی طراحی، این اقدام نمونه است.">
          ${formGrid(field('پله‌ی اقدام', sel(['اخطار کتبی در پنل فروشنده', 'محدودیت ثبت کالای تازه', 'محدودیت شرکت در کمپین و تبلیغ', 'تعلیق موقت فروشگاه', 'بستن دائمی فروشگاه'])) +
            field('مدت', sel(['۱۴ روز', '۳۰ روز', 'تا رفع دلیل اقدام'])))}
          ${field('دلیل و توضیح برای فروشنده', area('دلیل را روشن و محترمانه بنویسید تا فروشنده بداند چطور آن را برطرف کند.'))}
          <button class="btn btn--navy" type="submit">ثبت اقدام نظارتی</button>
        </form>`)}
    </div>
  </div>
  ${admBar(`<button class="btn btn--line" type="button" data-demo-toast="برگرداندن پرونده برای اصلاح در نسخه‌ی بررسی طراحی نمونه است.">برگرداندن برای اصلاح</button>
    <button class="btn btn--primary" type="button" data-demo-toast="تایید مدارک فروشنده در نسخه‌ی بررسی طراحی نمونه است.">تایید مدارک</button>`)}`;
  return P('admin/sellers/', 'جزئیات و نظارت فروشنده', body);
}

/* ===== ۸. عملکرد فروشندگان ===== */
function sellerPerformance() {
  const rows = SELLERS.map((s, i) => [s, 96 - i * 3, 1 + (i % 3), 3 + i, 2 + i, 212 - i * 24]);
  const body = `
  ${intro('رتبه‌بندی فروشندگان بر اساس فروش و شاخص‌های عملکرد، برای شناختن فروشنده‌ی برتر و فروشنده‌ای که به همراهی و مداخله نیاز دارد.')}
  <div class="grid grid--4 mb">
    ${statCard('میانگین ارسال به‌موقع (نمونه)', pct(93), 'حد مجاز: دست‌کم ' + pct(90))}
    ${statCard('میانگین نرخ لغو فروشنده', pct(2), 'حد مجاز: حداکثر ' + pct(5))}
    ${statCard('میانگین نرخ مرجوعی', pct(6), 'بیشترین دلیل: مغایرت با توضیحات')}
    ${statCard('فروشنده‌ی نیازمند توجه', fa(4) + ' فروشگاه', 'هشدار خودکار برای آن‌ها ارسال شده است')}
  </div>
  ${toolbar('جست‌وجوی فروشگاه', ['همه', 'برترها', 'نیازمند توجه', 'تهران', 'اصفهان'])}
  ${card('جدول عملکرد فروشندگان', 'شاخص‌ها پیوسته محاسبه می‌شوند و مبنای اخطار و اقدام نظارتی‌اند',
    tbl(['رتبه و فروشگاه', 'ارسال به‌موقع', 'لغو فروشنده', 'مرجوعی', 'پاسخ‌گویی (ساعت)', 'سفارش دوره', 'امتیاز', ''],
      rows.map(([s, ship, cancel, ret, resp, orders], i) => `<tr>
        ${td(who(fa(i + 1) + '. ' + s.name, s.city, s.initial))}
        ${td(`${pct(ship)}<div class="progress" style="width:90px;margin-top:6px"><i style="width:${ship}%"></i></div>`)}
        ${td(pct(cancel))}${td(pct(ret))}${td(fa(resp) + ' ساعت')}${td(fa(orders))}
        ${td(`${stars(s.rating)} ${fa(s.rating)}`)}
        ${td(i > 3 ? badge('نیازمند توجه', 'warn') : abtn('پرونده', 'admin/seller/'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('توزیع امتیاز عملکرد', 'سهم فروشندگان در هر بازه، داده‌ی نمونه',
      donutBox(fa(142) + '<br><small>فروشنده‌ی فعال</small>', [
        ['var(--navy)', 'عالی، بالای ۹۰', pct(46)], ['var(--steel)', 'خوب، ۷۵ تا ۹۰', pct(28)],
        ['var(--orange)', 'نیازمند همراهی، زیر ۷۵', pct(14)], ['#D8DEE6', 'تازه‌وارد، بدون سابقه‌ی کافی', pct(12)]]))}
    ${card('حد مجاز شاخص‌ها', 'این حدها در تنظیمات پلتفرم قابل تغییرند و تغییرشان در تاریخچه ثبت می‌شود', `
      ${kv([['ارسال به‌موقع', 'دست‌کم ' + pct(90)], ['لغو از سوی فروشنده', 'حداکثر ' + pct(5)],
        ['پاسخ به پرسش خریدار', 'حداکثر ۲۴ ساعت'], ['پاسخ به درخواست مرجوعی', 'حداکثر ۴۸ ساعت'],
        ['نرخ شکایت', 'حداکثر ' + pct(3)], ['امتیاز نظر خریداران', 'دست‌کم ۴ از ۵']])}
      <div class="row mt">${abtn('تنظیم حد مجازها', 'admin/settings/')}</div>`)}
  </div>`;
  return P('admin/seller-performance/', 'عملکرد فروشندگان', body);
}

/* ===== ۹. صف تایید کالا ===== */
function products() {
  const queue = PRODUCTS.slice(0, 8);
  const body = `
  ${intro('هر کالای تازه و هر ویرایش مهم، پیش از نمایش عمومی این‌جا بررسی می‌شود: عنوان، توضیحات، مشخصات، عکس‌ها، قیمت، دسته‌بندی، برند و گارانتی کنار هم دیده می‌شوند.')}
  <div class="grid grid--4 mb">
    ${statCard('کالای منتظر بررسی (نمونه)', fa(12), 'قدیمی‌ترین: ۱۱ آذر')}
    ${statCard('کالاهای منتشرشده', fa(8640), 'از ' + fa(142) + ' فروشنده‌ی فعال')}
    ${statCard('در صف نظارت قیمت', fa(5), 'تغییر ناگهانی یا تخفیف غیرواقعی')}
    ${statCard('نظر و پرسش منتظر نظارت', fa(23), 'نظر منفی درست حذف نمی‌شود')}
  </div>
  ${toolbar('جست‌وجو با عنوان کالا، فروشنده یا برند', ['صف بررسی', 'منتشرشده', 'نظارت قیمت', 'بدون عکس', 'بدون موجودی'],
    tbtn('تایید گروهی انتخاب‌شده‌ها', 'پیش از اقدام گروهی، تعداد ردیف‌های اثرپذیر نشان داده و تایید گرفته می‌شود.'))}
  ${card('صف بررسی و انتشار کالا', 'تصمیم بررسی: تایید و انتشار، برگرداندن برای اصلاح با دلیل روشن، یا درخواست اطلاعات بیشتر',
    tbl(['', 'کالا', 'فروشنده', 'دسته و برند', 'قیمت', 'وضعیت', ''],
      queue.map((p, i) => `<tr>
        ${td(chk('', i < 2))}
        ${td(`<div class="row" style="flex-wrap:nowrap"><img class="thumb" src="${img(p.img)}" alt="">
          <div><strong style="color:var(--navy);display:block;line-height:1.6">${p.name}</strong>
          <span class="small muted">${p.offers.length > 1 ? fa(p.offers.length) + ' پیشنهاد فروشنده' : 'یک پیشنهاد فروشنده'} · ${p.tag || 'بدون برچسب'}</span></div></div>`)}
        ${td(sellerById(p.offers[0].seller).name)}
        ${td(`${catBySlug(p.cat).name}<div class="small muted">برند ${p.brand}</div>`)}
        ${td(`<strong class="num">${toman(p.price)}</strong>`)}
        ${td(statusBadge(i % 3 === 2 ? 'نیازمند اصلاح' : 'در انتظار بررسی'))}
        ${td(acts(mbtn('بررسی', 'modal-product'), tbtn('تایید و انتشار', 'انتشار کالا در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('نظارت بر قیمت', 'قیمت بسیار پایین‌تر یا بالاتر از پیشنهادهای همان کالا و بالا بردن قیمت پیش از تخفیف، خودکار علامت می‌خورد', `
      ${logLine('۱۲ آذر، ۰۹:۴۴', 'قیمت «جاروی رباتیک پارس خزر» در یک پیشنهاد، ٪۳۸ پایین‌تر از بقیه‌ی پیشنهادهای همان کالا ثبت شده است.', ['بررسی قیمت', 'warn'])}
      ${logLine('۱۱ آذر، ۱۷:۲۰', 'تخفیف «سرویس غذاخوری چینی» پس از بالا رفتن قیمت پایه ثبت شده و برای بررسی نگه داشته شد.', ['تخفیف غیرواقعی', 'warn'])}
      ${logLine('۱۱ آذر، ۱۲:۰۸', 'قیمت «تلویزیون سامسونگ ۵۵ اینچ» اصلاح و کالا دوباره منتشر شد.', ['رسیدگی شد', 'ok'])}`)}
    ${card('گروه‌بندی کالای چندفروشنده', 'کالای یکسان چند فروشنده زیر یک صفحه‌ی اصلی گروه می‌شود تا خریدار پیشنهادها را کنار هم ببیند', `
      ${prog('کالاهای گروه‌بندی‌شده', 82, pct(82) + ' کاتالوگ')}
      ${prog('پیشنهادهای جداافتاده‌ی نیازمند ادغام', 12, fa(34) + ' پیشنهاد', true)}
      <div class="row mt">${tbtn('ادغام کالای تکراری', 'ادغام در کالای اصلی در نسخه‌ی بررسی طراحی نمونه است.')}
      ${tbtn('جدا کردن پیشنهاد اشتباه', 'جدا کردن پیشنهاد در نسخه‌ی بررسی طراحی نمونه است.')}</div>`)}
  </div>
  ${modal('modal-product', 'بررسی کالا پیش از انتشار', `
    <div class="row mb"><img src="${img(PRODUCTS[0].img)}" alt="" style="width:96px;height:84px;object-fit:cover;border-radius:12px">
      <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block">${PRODUCTS[0].name}</strong>
      <span class="small muted">${sellerById('s5').name} · ${toman(PRODUCTS[0].price)}</span></div></div>
    ${chk('عنوان و توضیحات روشن و درست است', true)}
    ${chk('عکس‌ها واقعی و باکیفیت‌اند', true)}
    ${chk('مشخصات فنی کامل است', true)}
    ${chk('قیمت با پیشنهادهای همان کالا هم‌خوان است')}
    ${field('دلیل برگرداندن برای اصلاح (در صورت نیاز)', sel(['عکس نیازمند اصلاح است', 'مشخصات فنی ناقص است', 'قیمت نیازمند بازبینی است', 'دسته‌بندی یا برند درست نیست']))}
    ${field('توضیح برای فروشنده', area('توضیح روشن شما برای فروشنده ارسال می‌شود.'))}`,
    'ثبت تصمیم بررسی', 'تصمیم بررسی نمونه ثبت و برای فروشنده ارسال شد.')}`;
  return P('admin/products/', 'صف تایید کالا', body);
}

/* ===== ۱۰. درخت دسته‌بندی ===== */
function categories() {
  const tree = CATS.map(c => `<li><div class="row row--between">
      <span><strong style="color:var(--navy)">${c.name}</strong>
      <span class="small muted"> · ${fa(c.subs.length)} زیردسته · کمیسیون ${pct((COMMISSION.find(x => x[0] === c.name) || [, 10])[1])}</span></span>
      <span class="row" style="gap:6px">${badge('فعال', 'ok')}${tbtn('ویرایش', 'ویرایش دسته در نسخه‌ی بررسی طراحی نمونه است.')}</span></div></li>
    ${c.subs.slice(0, 3).map(s => `<li class="lvl2"><div class="row row--between"><span>${s}</span>
      <span class="small muted">${fa(120 + s.length * 9)} کالا</span></div></li>`).join('')}`).join('');
  const body = `
  ${intro('درخت دسته‌بندی این‌جا ساخته و ویرایش می‌شود: زیردسته، ترتیب نمایش، عکس و آیکن، متن سئو و فعال یا غیرفعال بودن هر دسته. دسته‌ای که کالا دارد حذف نمی‌شود؛ اول کالاها منتقل می‌شوند.',
    mbtn('افزودن دسته‌ی تازه', 'modal-cat'))}
  <div class="grid grid--4 mb">
    ${statCard('دسته‌های اصلی (نمونه)', fa(8), 'جهیزیه، محور شروع کار است')}
    ${statCard('زیردسته‌ها', fa(41), 'در تهران و اصفهان فعال‌اند')}
    ${statCard('کالاهای دسته‌بندی‌شده', fa(8640), pct(98) + ' کاتالوگ')}
    ${statCard('دسته‌ی بدون کالا', fa(2), 'برای گسترش بعدی نگه داشته شده‌اند')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('درخت دسته‌بندی', 'نرخ کمیسیون هر دسته کنار آن دیده می‌شود و در بخش مالی تنظیم می‌شود',
      `<ul class="tree adm-tree">${tree}</ul>`)}
    <div>
      ${card('تنظیمات دسته‌ی انتخاب‌شده', 'لوازم خانگی بزرگ', `
        <form data-demo-form data-toast="تنظیمات دسته در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
          ${field('نام دسته', inp('', 'لوازم خانگی بزرگ'))}
          ${formGrid(field('دسته‌ی بالاتر', sel(['ندارد، دسته‌ی اصلی است'].concat(CATS.map(c => c.name)))) +
            field('ترتیب نمایش', inp('', '۱')))}
          ${field('توضیح و متن سئوی دسته', area('', 'یخچال، لباسشویی، اجاق و ظرفشویی از چند فروشنده، با امکان خرید اقساطی و ارسال در تهران و اصفهان.'))}
          ${sw('نمایش در سایت و اپ', 'با خاموش کردن، دسته از دید خریدار بیرون می‌رود و کالاهایش می‌مانند.', true)}
          ${sw('نمایش در فهرست جهیزیه', 'در چک‌لیست جهیزیه‌ی اتاق به اتاق دیده شود.', true)}
          <button class="btn btn--navy mt" type="submit">ذخیره‌ی تنظیمات دسته</button>
        </form>`)}
      ${card('ویژگی و فیلتر هر دسته', 'ویژگی‌های اجباری و اختیاری، فیلترهای فهرست و گارانتی‌های مجاز', `
        ${kv([['ویژگی اجباری', 'برند، مدل، گنجایش یا ظرفیت، رنگ'],
          ['فیلترهای فهرست', 'برند، قیمت، فروشنده، خرید اقساطی، امتیاز'],
          ['گارانتی مجاز', 'گارانتی رسمی ۲۴ ماهه و بالاتر'],
          ['واحد اندازه‌گیری', 'لیتر، کیلوگرم، سانتی‌متر']])}
        <div class="row mt">${abtn('مدیریت ویژگی‌ها', 'admin/attributes/')}</div>`)}
    </div>
  </div>
  ${modal('modal-cat', 'افزودن دسته‌ی تازه', `
    ${field('نام دسته', inp('مثلاً: سرویس خواب کودک'))}
    ${formGrid(field('دسته‌ی بالاتر', sel(CATS.map(c => c.name))) + field('نرخ کمیسیون (درصد)', inp('بین ۵ تا ۲۵')))}
    ${field('توضیح کوتاه دسته', area('این دسته چه کالاهایی را در بر می‌گیرد؟'))}`,
    'ساختن دسته', 'دسته‌ی نمونه ساخته شد.')}`;
  return P('admin/categories/', 'درخت دسته‌بندی', body);
}

/* ===== ۱۱. برندها ===== */
function brands() {
  const body = `
  ${intro('برندها متمرکز تعریف می‌شوند تا نامشان یکدست بماند. فروشنده برند تازه را درخواست می‌دهد و پس از تایید شما، برند در فهرست انتخاب همه‌ی فروشندگان قرار می‌گیرد.',
    mbtn('افزودن برند تازه', 'modal-brand'))}
  <div class="grid grid--4 mb">
    ${statCard('برندهای فعال (نمونه)', fa(96), 'با صفحه‌ی اختصاصی برند')}
    ${statCard('درخواست برند تازه', fa(4), 'از سوی فروشندگان')}
    ${statCard('برند بدون کالا', fa(6), 'برای گسترش کاتالوگ')}
    ${statCard('پرفروش‌ترین برند دوره', 'اسنوا', 'در لوازم خانگی بزرگ')}
  </div>
  ${toolbar('جست‌وجو با نام فارسی یا لاتین برند', ['همه', 'فعال', 'درخواست تازه', 'بدون کالا'])}
  ${card('فهرست برندها', '',
    tbl(['برند', 'دسته‌ی اصلی', 'کالا', 'فروشنده', 'فروش این ماه', 'وضعیت', ''],
      BRANDS.map((b, i) => `<tr>
        ${td(who(b.name, b.slug, b.name[0]))}${td(b.cat)}${td(fa(240 - i * 13) + ' کالا')}
        ${td(fa(18 - (i % 7)) + ' فروشنده')}${td(`<strong class="num">${toman(860000000 - i * 42000000)}</strong>`)}
        ${td(statusBadge(i === 10 ? 'در انتظار بررسی' : 'فعال'))}
        ${td(acts(tbtn('ویرایش', 'ویرایش برند در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('صفحه‌ی برند', 'پیش‌نمایش صفحه‌ی برند در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${pager(1, 5)}
  ${modal('modal-brand', 'افزودن برند تازه', `
    ${formGrid(field('نام فارسی برند', inp('مثلاً: اسنوا')) + field('نام لاتین برند', inp('Snowa', '', 'dir="ltr" style="text-align:left"')))}
    ${field('دسته‌ی اصلی', sel(CATS.map(c => c.name)))}
    ${field('توضیح برند برای صفحه‌ی برند', area('درباره‌ی این برند و کالاهایش بنویسید.'))}
    <div class="upload"><strong>لوگوی برند را این‌جا رها کنید</strong><p>فایل شفاف با پس‌زمینه‌ی روشن، حداکثر ۲ مگابایت</p></div>`,
    'ثبت برند', 'برند نمونه ثبت شد.')}`;
  return P('admin/brands/', 'مدیریت برندها', body);
}

/* ===== ۱۲. ویژگی‌های کالا ===== */
function attributes() {
  const attrs = [
    ['رنگ', 'همه‌ی دسته‌ها', 'نقره‌ای، سفید، طوسی، سرمه‌ای، سبز یشمی', 24, 'فیلتر و تنوع کالا'],
    ['جنس بدنه و پارچه', 'مبلمان، کالای خواب', 'چوب راش، مخمل، پنبه، استیل', 31, 'فیلتر و مقایسه'],
    ['ابعاد', 'مبلمان، فرش، کالای خواب', 'سانتی‌متر و متر، با قالب یکدست', 18, 'مشخصات فنی'],
    ['گنجایش و ظرفیت', 'لوازم خانگی بزرگ', 'لیتر، کیلوگرم، نفر', 14, 'فیلتر و مقایسه'],
    ['مصرف انرژی', 'لوازم خانگی', 'A+، A++، B', 6, 'مشخصات فنی'],
    ['گارانتی و ضمانت', 'همه‌ی دسته‌ها', 'گارانتی رسمی، ضمانت ساخت، ضمانت اصالت', 9, 'اعتماد خریدار'],
    ['قابل دیدن با آریس', 'فرش و مبلمان', 'عکس اتاق، مدل سه‌بعدی', 2, 'تجربه‌ی خرید'],
  ];
  const body = `
  ${intro('ویژگی‌ها و مقدارهایشان متمرکز تعریف می‌شوند تا فیلتر و مقایسه‌ی کالاها درست کار کند. مقدار تازه‌ی فروشنده پس از تایید شما به فهرست اضافه می‌شود.',
    mbtn('افزودن ویژگی تازه', 'modal-attr'))}
  ${toolbar('جست‌وجوی ویژگی یا مقدار', ['همه', 'اجباری', 'اختیاری', 'در انتظار تایید مقدار'])}
  ${card('ویژگی‌های تعریف‌شده', '',
    tbl(['ویژگی', 'دسته‌های مشمول', 'مقدارهای نمونه', 'تعداد مقدار', 'کاربرد', ''],
      attrs.map(([name, cats, vals, n, use]) => `<tr>
        ${td(`<strong style="color:var(--navy)">${name}</strong>`)}${td(cats)}${td(vals)}
        ${td(fa(n))}${td(badge(use))}${td(tbtn('مدیریت مقدارها', 'مدیریت مقدارهای ویژگی در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('مقدارهای در انتظار تایید', 'پیشنهاد فروشندگان برای مقدار تازه', `
      ${logLine('۱۲ آذر، ۱۱:۰۲', 'رنگ «کرم صدفی» برای مبل راحتی، پیشنهاد مبلمان چوبینه.', ['در انتظار بررسی', 'warn'])}
      ${logLine('۱۱ آذر، ۱۶:۴۸', 'جنس «پارچه‌ی ضدلک نانو» برای کالای خواب، پیشنهاد خانه‌ی سبز.', ['در انتظار بررسی', 'warn'])}
      ${logLine('۱۰ آذر، ۱۳:۱۵', 'ظرفیت «۹ کیلوگرم» برای لباسشویی تایید و به فهرست اضافه شد.', ['تایید شده', 'ok'])}
      <div class="row mt">${tbtn('تایید مقدارهای انتخاب‌شده', 'تایید مقدار در نسخه‌ی بررسی طراحی نمونه است.')}</div>`)}
    ${card('قواعد ویژگی‌ها', '', `
      ${sw('ویژگی اجباری پیش از انتشار بررسی شود', 'کالای بدون ویژگی اجباری منتشر نمی‌شود.', true)}
      ${sw('مقدار تازه نیازمند تایید مدیر باشد', 'برای یکدست ماندن فیلترها.', true)}
      ${sw('واحد اندازه‌گیری یکدست باشد', 'ابعاد همیشه به سانتی‌متر و گنجایش به لیتر ثبت شود.', true)}`)}
  </div>
  ${modal('modal-attr', 'افزودن ویژگی تازه', `
    ${field('نام ویژگی', inp('مثلاً: نوع کمپرسور'))}
    ${formGrid(field('دسته‌ی مشمول', sel(CATS.map(c => c.name))) + field('نوع مقدار', sel(['فهرست انتخابی', 'عدد با واحد', 'متن آزاد', 'بله و خیر'])))}
    ${chk('این ویژگی برای انتشار کالا اجباری است')}
    ${chk('در فیلترهای صفحه‌ی فهرست دیده شود', true)}`,
    'ثبت ویژگی', 'ویژگی نمونه ثبت شد.')}`;
  return P('admin/attributes/', 'ویژگی‌های کالا', body);
}

/* ===== ۱۳. سفارش‌ها ===== */
function orders() {
  const body = `
  ${intro('همه‌ی سفارش‌های پلتفرم در یک فهرست دیده می‌شوند. سفارش چندفروشنده‌ای به زیرسفارش هر فروشنده شکسته می‌شود و هر دو را جداگانه می‌توانید پیگیری کنید.')}
  <div class="grid grid--4 mb">
    ${statCard('سفارش‌های امروز (نمونه)', fa(38), fa(6) + ' سفارش اقساطی')}
    ${statCard('در حال آماده‌سازی', fa(44), 'یک سفارش از مهلت گذشته است')}
    ${statCard('در حال ارسال', fa(27), 'تهران و اصفهان')}
    ${statCard('تحویل‌شده‌ی این هفته', fa(186), 'میانگین تحویل: ۳ روز کاری')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی سفارش، خریدار یا فروشنده',
    ['همه', 'منتظر پرداخت', 'در حال آماده‌سازی', 'در حال ارسال', 'تحویل شده', 'مرجوعی'],
    mbtn('ثبت سفارش دستی', 'modal-manual-order'))}
  ${card('فهرست سفارش‌ها', 'ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است؛ بقیه پس‌کرایه‌اند و کالای حجیم همیشه پس‌کرایه است',
    tbl(['سفارش', 'خریدار', 'فروشنده', 'مبلغ', 'پرداخت', 'وضعیت', ''],
      ADMIN_ORDERS.map(orderRow)))}
  ${pager(1, 8)}
  ${modal('modal-manual-order', 'ثبت سفارش دستی', `
    <p class="small muted mb">برای خرید تلفنی یا سازمانی، با همان قواعد قیمت، تخفیف و پرداخت سفارش عادی. سفارش دستی در گزارش‌ها با برچسب مشخص جدا دیده می‌شود.</p>
    ${formGrid(field('نام خریدار', inp('نام و نام خانوادگی')) + field('شماره‌ی موبایل', inp('۰۹۱۲ ـــ ـــ ـــ')))}
    ${field('کالا و فروشنده', sel(PRODUCTS.slice(0, 6).map(p => p.name)))}
    ${formGrid(field('شهر مقصد', sel(['تهران', 'اصفهان'])) + field('روش پرداخت', sel(['نقدی', 'اقساطی با بانک تجارت', 'اقساطی با بانک مهر', 'اقساطی با دیجی‌پی', 'اقساطی با تارا'])))}`,
    'ثبت سفارش دستی', 'سفارش دستی نمونه ثبت شد.')}`;
  return P('admin/orders/', 'سفارش‌ها', body);
}

/* ===== ۱۴. جزئیات سفارش ===== */
function orderDetail() {
  const items = [PRODUCTS[10], PRODUCTS[13], PRODUCTS[19]];
  const body = `
  ${subhead('جزئیات سفارش', 'admin/orders/')}
  ${intro('همه‌چیز یک سفارش در یک صفحه: اقلام، پرداخت، ارسال و رهگیری، خط زمانی وضعیت‌ها، مرجوعی و تیکت مرتبط و یادداشت داخلی.',
    abtn('بازگشت به فهرست سفارش‌ها', 'admin/orders/'), 'adm-intro--detail')}
  <div class="row mb">${badge('سفارش DS-10517', 'navy')}${statusBadge('در حال ارسال')}
    ${badge('دو فروشنده')}${badge('ارسال رایگان، بالای ۵ میلیون تومان', 'ok')}
    <span class="small muted">ثبت‌شده در ۱۲ آذر ۱۴۰۵، ساعت ۰۹:۱۸، مقصد اصفهان</span></div>
  <div class="grid grid--2" style="align-items:start">
    <div>
      ${card('اقلام سفارش و زیرسفارش فروشندگان', '',
        tbl(['کالا', 'فروشنده', 'تعداد', 'قیمت', 'وضعیت زیرسفارش'],
          items.map((p, i) => `<tr>
            ${td(`<div class="row" style="flex-wrap:nowrap"><img class="thumb" src="${img(p.img)}" alt="">
              <strong style="color:var(--navy);line-height:1.6">${p.name}</strong></div>`)}
            ${td(sellerById(p.offers[0].seller).name)}${td(fa(1))}
            ${td(`<strong class="num">${toman(p.price)}</strong>`)}
            ${td(statusBadge(i === 2 ? 'در حال آماده‌سازی' : 'در حال ارسال'))}</tr>`)))}
      ${card('خط زمانی سفارش', '', `<ul class="timeline">
        <li class="done"><strong>سفارش ثبت و پرداخت شد</strong><span>۱۲ آذر، ۰۹:۱۸ · پرداخت نقدی، کد رهگیری بانکی پوشیده</span></li>
        <li class="done"><strong>فروشندگان سفارش را پذیرفتند</strong><span>۱۲ آذر، ۱۱:۰۲ · خانه‌ی سبز و لوازم خانگی پارس</span></li>
        <li class="done"><strong>بسته‌ی خانه‌ی سبز تحویل پیک شد</strong><span>۱۲ آذر، ۱۵:۴۰ · کد رهگیری برای خریدار پیامک شد</span></li>
        <li class="now"><strong>در مسیر تحویل به خریدار</strong><span>تحویل پیش‌بینی‌شده: ۱۴ آذر، بازه‌ی صبح</span></li>
        <li><strong>تحویل و شروع مهلت ۷ روزه‌ی بازگشت</strong><span>پس از تحویل، خریدار تا ۷ روز می‌تواند درخواست مرجوعی بدهد</span></li>
      </ul>`)}
    </div>
    <div>
      ${card('خلاصه‌ی مالی سفارش', '', `
        <div class="price-line"><span>جمع کالاها</span><span>${toman(12700000)}</span></div>
        <div class="price-line"><span>کد تخفیف جهیزیه</span><span>− ${toman(500000)}</span></div>
        <div class="price-line"><span>امتیاز باشگاه مصرف‌شده (${fa(200)} امتیاز)</span><span>− ${toman(200000)}</span></div>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
        <div class="price-line total"><span>مبلغ پرداخت‌شده</span><span>${toman(12000000)}</span></div>
        <p class="small muted mt-s">امتیاز این سفارش: ${fa(120)} امتیاز. کش‌بک ۲٪ تا سقف ۵۰۰ هزار تومان، پس از تحویل به کیف پول خریدار برمی‌گردد.</p>`)}
      ${card('خریدار و نشانی تحویل', '', kv([
        ['خریدار', 'امیر رضایی، ۰۹۳۵ ـــ ۲۱۰۴'], ['گیرنده', 'امیر رضایی'],
        ['شهر و نشانی', 'اصفهان، خیابان مرداویج (نشانی کامل پوشیده است)'],
        ['روش ارسال', 'ارسال عادی، ۲ تا ۴ روز کاری'], ['کد رهگیری', 'پوشیده، برای خریدار پیامک شده است']]))}
      ${card('اقدام‌های مدیر روی سفارش', 'تغییر دستی وضعیت و لغو سفارش پرداخت‌شده با دلیل اجباری ثبت و به خریدار و فروشنده اعلام می‌شود', `
        <div class="row">
          ${mbtn('تغییر وضعیت با دلیل', 'modal-order-status')}
          ${mbtn('ویرایش نشانی پیش از ارسال', 'modal-order-address')}
          ${tbtn('صدور برچسب ارسال', 'برچسب ارسال و بارنامه در نسخه‌ی بررسی طراحی نمونه است.')}
        </div>`)}
    </div>
  </div>
  ${modal('modal-order-status', 'تغییر وضعیت سفارش', `
    ${field('وضعیت تازه', sel(['در حال آماده‌سازی', 'در حال ارسال', 'تحویل شده', 'لغو سفارش و شروع بازپرداخت']))}
    ${field('دلیل تغییر (اجباری)', area('دلیل در خط زمانی سفارش ثبت و به خریدار و فروشنده اعلام می‌شود.'))}
    <div class="alert alert--warn">${icon('alert')}<span>اگر سفارش پرداخت شده باشد، لغو آن فرایند بازپرداخت را خودکار آغاز می‌کند و موجودی کالا برمی‌گردد.</span></div>`,
    'ثبت تغییر وضعیت', 'تغییر وضعیت نمونه ثبت شد.')}
  ${modal('modal-order-address', 'ویرایش نشانی گیرنده', `
    <p class="small muted mb">ویرایش نشانی فقط پیش از ارسال و پس از احراز هویت خریدار انجام می‌شود و در تاریخچه ثبت می‌شود.</p>
    ${formGrid(field('شهر', sel(['تهران', 'اصفهان'])) + field('کد پستی', inp('کد پستی ده‌رقمی')))}
    ${field('نشانی کامل', area('نشانی تازه‌ی تحویل را بنویسید.'))}`,
    'ثبت نشانی تازه', 'نشانی نمونه ثبت شد.')}
  ${admBar(`<button class="btn btn--line" type="button" data-open-modal="modal-order-address">ویرایش نشانی</button>
    <button class="btn btn--primary" type="button" data-open-modal="modal-order-status">تغییر وضعیت سفارش</button>`)}`;
  return P('admin/orders/', 'جزئیات سفارش', body);
}

/* ===== ۱۵. مرجوعی و اختلاف ===== */
function returns() {
  const body = `
  ${intro('قواعد مرجوعی: خریدار تا ۷ روز پس از تحویل درخواست می‌دهد، فروشنده تا ۴۸ ساعت پاسخ می‌دهد، بررسی کالای برگشتی تا ۷۲ ساعت انجام می‌شود و بازگشت پول تا ۷ روز کاری پس از تایید نهایی است.')}
  <div class="grid grid--4 mb">
    ${statCard('درخواست مرجوعی باز (نمونه)', fa(5), 'یک مورد نزدیک پایان مهلت پاسخ')}
    ${statCard('منتظر پاسخ فروشنده', fa(2), 'مهلت پاسخ: ۴۸ ساعت')}
    ${statCard('در حال بررسی کالا', fa(2), 'مهلت بررسی: ۷۲ ساعت')}
    ${statCard('بازگشت پول این هفته', toman(48600000), 'تا ۷ روز کاری پس از تایید نهایی')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی مرجوعی، سفارش یا خریدار',
    ['همه', 'منتظر پاسخ فروشنده', 'در حال بررسی کالا', 'تایید شده', 'اختلاف خریدار و فروشنده'])}
  ${card('صف رسیدگی مرجوعی', 'اگر فروشنده در ۴۸ ساعت پاسخ ندهد، پرونده خودکار به تیم عملیات می‌رسد و مدیر می‌تواند به‌جای فروشنده تصمیم بگیرد',
    tbl(['مرجوعی', 'کالا و سفارش', 'خریدار و فروشنده', 'دلیل', 'وضعیت', 'مهلت مرحله', ''],
      RETURNS.map(([id, order, item, buyer, seller, reason, status, due]) => `<tr>
        ${td(`<span class="lat" dir="ltr">${id}</span>`)}
        ${td(`<strong style="color:var(--navy)">${item}</strong><div class="small muted">سفارش <span class="lat" dir="ltr">${order}</span></div>`)}
        ${td(`${buyer}<div class="small muted">${seller}</div>`)}${td(reason)}
        ${td(badge(status, status === 'تایید شده' ? 'ok' : 'warn'))}${td(due)}
        ${td(mbtn('رسیدگی', 'modal-return'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('قواعد هزینه‌ی برگشت کالا', '', kv([
      ['کالای معیوب یا اشتباه ارسال‌شده', 'هزینه‌ی برگشت با فروشنده است'],
      ['تغییر نظر خریدار', 'هزینه‌ی برگشت با خریدار است'],
      ['کالای سالم برگشتی', 'خودکار به موجودی فروشنده برمی‌گردد'],
      ['خرید اقساطی', 'مبلغ به ارائه‌دهنده‌ی اعتبار برمی‌گردد و اقساط طبق قواعد او اصلاح می‌شود'],
      ['امتیاز و کش‌بک', 'امتیاز و کش‌بک همان سفارش برگردانده یا کسر می‌شود']]))}
    ${card('اختلاف‌های باز', 'پیام خریدار و فروشنده در همان پرونده ردوبدل می‌شود', `
      ${logLine('۱۲ آذر، ۱۳:۰۵', 'اختلاف بر سر رنگ فرش ماشینی؛ عکس‌های خریدار و فروشنده در پرونده است و منتظر تصمیم مدیر عملیات است.', ['اختلاف', 'warn'])}
      ${logLine('۱۱ آذر، ۱۹:۴۲', 'اختلاف هزینه‌ی برگشت لوستر با توافق دو طرف بسته شد.', ['بسته شد', 'ok'])}`)}
  </div>
  ${modal('modal-return', 'رسیدگی به درخواست مرجوعی', `
    ${field('تصمیم شما', sel(['تایید مرجوعی و شروع بازگشت پول', 'درخواست اطلاعات بیشتر از خریدار', 'برگرداندن درخواست با دلیل روشن']))}
    ${field('نتیجه‌ی بررسی کالا', sel(['هنوز بررسی نشده است', 'سالم است', 'معیوب است', 'با توضیحات مغایرت دارد']))}
    ${field('پیام برای خریدار و فروشنده', area('نتیجه و قدم بعدی را روشن و محترمانه بنویسید.'))}`,
    'ثبت تصمیم', 'تصمیم مرجوعی نمونه ثبت شد.')}`;
  return P('admin/returns/', 'مرجوعی و اختلاف', body);
}

/* ===== ۱۶. مالی و تسویه و کمیسیون ===== */
function finance() {
  const settlements = SELLERS.slice(0, 5).map((s, i) => [s, 412800000 - i * 58000000, 8 + i, i === 0 ? 'منتظر تایید دوم' : i < 3 ? 'آماده‌ی پرداخت' : 'پرداخت شده']);
  const body = `
  ${intro('تسویه با فروشندگان، جدول کمیسیون دسته‌ها، تراکنش‌ها و بازپرداخت‌ها این‌جا مدیریت می‌شود. اقدام‌های مالی حساس با تایید دوم انجام می‌شوند و هیچ‌کس اقدام خودش را تایید نمی‌کند.')}
  <div class="grid grid--4 mb">
    ${statCard('درآمد کمیسیون این ماه (نمونه)', toman(312400000), 'نرخ دسته‌ها: ٪۵ تا ٪۲۵')}
    ${statCard('تسویه‌ی منتظر تایید دوم', fa(3) + ' فروشنده', toman(986000000))}
    ${statCard('بازپرداخت در جریان', fa(7) + ' مورد', toman(48600000) + '، تا ۷ روز کاری')}
    ${statCard('موجودی کل کیف پول خریداران', toman(1840000000), 'شامل کش‌بک و شارژها')}
  </div>
  ${card('صف تسویه‌ی فروشندگان', 'کارشناس مالی فهرست دوره را آماده می‌کند و مدیر مالی با تایید دوم دستور پرداخت به شبای فروشنده را صادر می‌کند',
    tbl(['فروشنده', 'خالص قابل تسویه', 'کمیسیون دوره', 'وضعیت', ''],
      settlements.map(([s, net, rate, status]) => `<tr>
        ${td(who(s.name, s.city + ' · شبای پوشیده', s.initial))}
        ${td(`<strong class="num">${toman(net)}</strong>`)}${td(pct(rate) + ' میانگین دسته‌ها')}
        ${td(badge(status, status === 'پرداخت شده' ? 'ok' : 'warn'))}
        ${td(acts(tbtn('ریز تسویه', 'ریز سفارش‌ها، مرجوعی‌ها، کمیسیون و جریمه در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('تایید دوم و پرداخت', 'دستور پرداخت در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('جدول کمیسیون دسته‌بندی‌ها', 'نرخ هر دسته بین ۵ تا ۲۵ درصد است؛ تغییر نرخ تاریخ اثر دارد و فقط روی سفارش‌های بعد از آن اعمال می‌شود',
      tbl(['دسته‌بندی', 'نمونه کالاها', 'نرخ کمیسیون', ''],
        COMMISSION.map(([cat, rate, ex]) => `<tr>
          ${td(`<strong style="color:var(--navy)">${cat}</strong>`)}${td(ex)}
          ${td(`<strong class="num">${pct(rate)}</strong>`)}
          ${td(mbtn('تغییر نرخ', 'modal-commission'))}</tr>`)))}
    <div>
      ${card('تراکنش‌ها و بازپرداخت‌ها', 'پرداخت ناموفق و مغایرت بانکی در صف پیگیری مالی قرار می‌گیرد', `
        ${logLine('۱۲ آذر، ۱۴:۱۰', 'پرداخت سفارش DS-10518 با بانک تجارت موفق ثبت شد.', ['موفق', 'ok'])}
        ${logLine('۱۲ آذر، ۱۲:۳۶', 'یک پرداخت ناموفق از درگاه استعلام گرفته شد و مبلغ کسرشده به خریدار برگشت.', ['برگشتی', 'warn'])}
        ${logLine('۱۱ آذر، ۱۸:۵۴', 'بازپرداخت مرجوعی RT-2074 با تایید دوم به همان کارت پرداخت‌کننده ارسال شد.', ['بازپرداخت', 'info'])}
        <div class="row mt">${tbtn('خروجی تطبیق بانکی', 'خروجی تطبیق بانکی در نسخه‌ی بررسی طراحی نمونه است.')}</div>`)}
      ${card('قواعد تسویه', '', kv([
        ['قطعی شدن پول سفارش', 'پس از تحویل و گذشت دوره‌ی امکان مرجوعی'],
        ['نگهداری بخشی از مانده', 'برای پوشش مرجوعی و ادعاهای احتمالی، با زمان آزادسازی روشن'],
        ['صورتحساب کمیسیون', 'با مالیات بر ارزش افزوده طبق قانون، برای هر فروشنده صادر می‌شود'],
        ['تسویه‌ی برگشتی', 'در صف پیگیری مالی قرار می‌گیرد تا دوباره پرداخت شود']]))}
    </div>
  </div>
  ${modal('modal-commission', 'تغییر نرخ کمیسیون دسته', `
    <div class="alert alert--warn mb">${icon('alert')}<span>تغییر جدول کمیسیون تایید دوم می‌خواهد، نسخه‌بندی می‌شود و پیش از تاریخ اثر به فروشندگان اطلاع داده می‌شود.</span></div>
    ${formGrid(field('دسته‌بندی', sel(COMMISSION.map(c => c[0]))) + field('نرخ تازه (درصد)', inp('بین ۵ تا ۲۵')))}
    ${field('تاریخ اثر', inp('مثلاً ۱ دی ۱۴۰۵'))}
    ${field('دلیل تغییر', area('دلیل تغییر نرخ را برای تاریخچه بنویسید.'))}`,
    'ثبت برای تایید دوم', 'تغییر نرخ نمونه برای تایید دوم ثبت شد.')}`;
  return P('admin/finance/', 'مالی و تسویه و کمیسیون', body);
}

/* ===== ۱۷. محتوا و صفحه‌ها ===== */
function content() {
  const pages = [
    ['درباره‌ی دوسر سود', 'about', 'منتشر شده', '۱۰ آذر ۱۴۰۵'], ['تماس با ما', 'contact', 'منتشر شده', '۱۰ آذر ۱۴۰۵'],
    ['قوانین خرید', 'terms-buyer', 'منتشر شده', '۵ آذر ۱۴۰۵'], ['حریم خصوصی', 'privacy', 'در حال بررسی', '۱۲ آذر ۱۴۰۵'],
    ['شرایط ارسال و تحویل', 'shipping', 'منتشر شده', '۸ آذر ۱۴۰۵'], ['شرایط بازگشت کالا', 'returns', 'منتشر شده', '۸ آذر ۱۴۰۵'],
    ['راهنمای خرید اقساطی', 'instalments', 'منتشر شده', '۹ آذر ۱۴۰۵'], ['قوانین باشگاه مشتریان', 'loyalty', 'منتشر شده', '۹ آذر ۱۴۰۵'],
    ['فروشنده شوید', 'sell', 'منتشر شده', '۷ آذر ۱۴۰۵'], ['سمت اجتماعی دوسر سود', 'social', 'منتشر شده', '۶ آذر ۱۴۰۵'],
  ];
  const blocks = [
    ['اسلایدر اصلی صفحه‌ی اول', true], ['نوار اطلاع‌رسانی بالای سایت', true],
    ['دسته‌بندی‌های منتخب', true], ['ردیف پیشنهادهای شگفت‌انگیز', true],
    ['بنر میانی جهیزیه', true], ['بخش آریس و واقعیت افزوده', true],
    ['برندهای منتخب', false], ['داستان دوسر سود و سمت اجتماعی', true],
  ];
  const body = `
  ${intro('صفحه‌ی اصلی و همه‌ی صفحه‌های ثابت از همین پنل چیده و ویرایش می‌شوند و هیچ بخشی ثابت و کدنویسی‌شده نیست. ویرایش صفحه‌های حقوقی با گردش تایید منتشر می‌شود و نسخه‌های قبلی نگه داشته می‌شوند.',
    mbtn('ساختن صفحه‌ی تازه', 'modal-page'))}
  <div class="grid grid--2" style="align-items:start">
    ${card('چیدمان صفحه‌ی اصلی', 'بلوک‌ها با کشیدن و رها کردن جابه‌جا، فعال یا غیرفعال و زمان‌بندی می‌شوند',
      blocks.map(([b, on], i) => sw(fa(i + 1) + '. ' + b, i === 3 ? 'قاعده‌ی خودکار: تخفیف‌دارهای پرفروش' : '', on)).join('') +
      `<div class="row mt"><button class="btn btn--primary" type="button" data-demo-toast="چیدمان صفحه‌ی اصلی در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">ذخیره‌ی چیدمان صفحه‌ی اصلی</button></div>`)}
    ${card('اطلاعات مرکزی تماس و نمادها', 'این اطلاعات در همه‌ی صفحه‌ها و فوتر از همین‌جا خوانده می‌شود تا هیچ‌جا عدد متفاوتی دیده نشود', `
      <form data-demo-form data-toast="اطلاعات مرکزی در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
        ${formGrid(field('تلفن پشتیبانی', inp('', '۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴')) + field('ایمیل رسمی', inp('', 'info@2sarsod.com', 'dir="ltr" style="text-align:left"')))}
        ${formGrid(field('شبکه‌های اجتماعی', inp('', 'اینستاگرام خریداران @2sarsod_shop · اینستاگرام فروشندگان @2sarsod_seller · واتساپ پاسخگو @2sarsod · ایتا و روبیکا و بله @dosarsod · ایکس و یوتیوب @2sarsod · آپارات @2Sarsod')) + field('شهرهای تحت پوشش ارسال', inp('', 'تهران و اصفهان')))}
        ${sw('نمایش نماد اعتماد الکترونیکی در فوتر', 'برای دامنه‌ی 2sarsod.com', true)}
        ${sw('نمایش نشان اتحادیه‌ی کسب‌وکارهای مجازی', 'برای دامنه‌ی 2sarsod.com', true)}
        <button class="btn btn--navy mt" type="submit">ذخیره‌ی اطلاعات مرکزی</button>
      </form>`)}
  </div>
  ${toolbar('جست‌وجوی صفحه', ['همه', 'منتشرشده', 'در حال بررسی', 'حقوقی'])}
  ${card('صفحه‌های ثابت و محتوایی', 'هر صفحه عنوان، نشانی اینترنتی، توضیحات سئو و وضعیت انتشار دارد؛ تغییر نشانی، ریدایرکت خودکار می‌سازد',
    tbl(['عنوان صفحه', 'نشانی اینترنتی', 'آخرین ویرایش', 'وضعیت انتشار', ''],
      pages.map(([t, slug, status, date]) => `<tr>
        ${td(`<strong style="color:var(--navy)">${t}</strong>`)}
        ${td(`<span class="lat" dir="ltr">2sarsod.com/${slug}/</span>`)}${td(date)}
        ${td(statusBadge(status))}
        ${td(acts(tbtn('ویرایش متن', 'ویرایشگر متن صفحه در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('سئو', 'تنظیم عنوان و توضیحات سئو در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${modal('modal-page', 'ساختن صفحه‌ی تازه', `
    ${field('عنوان صفحه', inp('مثلاً: راهنمای انتخاب فرش'))}
    ${field('نشانی اینترنتی', inp('carpet-guide', '', 'dir="ltr" style="text-align:left"'))}
    ${field('توضیحات سئو', area('یک یا دو جمله برای موتور جست‌وجو بنویسید.'))}
    ${field('وضعیت انتشار', sel(['پیش‌نویس', 'در حال بررسی', 'منتشر شده']))}`,
    'ساختن صفحه', 'صفحه‌ی نمونه ساخته شد.')}`;
  return P('admin/content/', 'محتوا و صفحه‌ها', body);
}

/* ===== ۱۸. بنرها ===== */
function banners() {
  const rows = [
    ['hero.webp', 'اسلایدر اصلی', 'جهیزیه‌تان را یک‌جا بچینید', 'صفحه‌ی جهیزیه', '۱ تا ۳۰ آذر', 'فعال'],
    ['aris-room.webp', 'بنر میانی صفحه‌ی اصلی', 'فرش را در اتاق خودتان ببینید', 'صفحه‌ی آریس', 'همیشگی', 'فعال'],
    ['cat-appliances.webp', 'بنر دسته‌ی لوازم خانگی', 'خرید اقساطی لوازم بزرگ خانه', 'راهنمای اقساطی', '۵ تا ۲۰ آذر', 'فعال'],
    ['room-living.webp', 'بنر صفحه‌ی کالا', 'باشگاه مشتریان دوسر سود', 'صفحه‌ی باشگاه', '۱۰ تا ۲۵ آذر', 'در حال بررسی'],
    ['sofa.webp', 'اسلایدر اصلی، جایگاه دوم', 'مبلمان چوبینه با ضمانت ساخت', 'فروشگاه چوبینه', '۱۵ آذر تا ۵ دی', 'زمان‌بندی‌شده'],
  ];
  const body = `
  ${intro('بنرها بر اساس جایگاه مدیریت می‌شوند. برای هر بنر عکس رومیزی و موبایل، عنوان، متن، دکمه، لینک مقصد، بازه‌ی نمایش و اولویت ثبت می‌شود.',
    mbtn('افزودن بنر تازه', 'modal-banner'))}
  <div class="grid grid--4 mb">
    ${statCard('بنرهای فعال (نمونه)', fa(9), 'در پنج جایگاه سایت')}
    ${statCard('زمان‌بندی‌شده', fa(3), 'شروع و پایان خودکار')}
    ${statCard('نمایش این هفته', fa(184000), 'داده‌ی نمونه')}
    ${statCard('کلیک این هفته', fa(6200), 'نرخ کلیک نمونه: ٪۳٫۴')}
  </div>
  ${toolbar('جست‌وجوی بنر', ['همه‌ی جایگاه‌ها', 'اسلایدر اصلی', 'بنر میانی', 'دسته‌بندی', 'نوار بالای سایت'])}
  ${card('بنرهای سایت', '',
    tbl(['پیش‌نمایش و عنوان', 'جایگاه', 'مقصد', 'بازه‌ی نمایش', 'وضعیت', ''],
      rows.map(([im, place, title, dest, range, status]) => `<tr>
        ${td(`<div class="row" style="flex-wrap:nowrap"><img src="${img(im)}" alt="" style="width:104px;height:58px;object-fit:cover;border-radius:9px">
          <strong style="color:var(--navy);line-height:1.6">${title}</strong></div>`)}
        ${td(place)}${td(dest)}${td(range)}
        ${td(badge(status, status === 'فعال' ? 'ok' : 'warn'))}
        ${td(acts(tbtn('ویرایش', 'ویرایش بنر در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('آمار', 'آمار نمایش و کلیک بنر در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${modal('modal-banner', 'افزودن بنر تازه', `
    ${field('جایگاه بنر', sel(['اسلایدر اصلی', 'بنر میانی صفحه‌ی اصلی', 'بنر صفحه‌ی دسته‌بندی', 'بنر صفحه‌ی کالا', 'نوار بالای سایت']))}
    ${formGrid(field('عنوان بنر', inp('عنوان کوتاه و روشن')) + field('متن دکمه', inp('مثلاً: دیدن فهرست جهیزیه')))}
    ${formGrid(field('لینک مقصد', inp('jahizieh', '', 'dir="ltr" style="text-align:left"')) + field('اولویت نمایش', inp('۱')))}
    <div class="upload"><strong>عکس رومیزی و موبایل بنر را این‌جا رها کنید</strong><p>هر دو اندازه برای نمایش درست در همه‌ی دستگاه‌ها لازم‌اند</p></div>`,
    'ثبت بنر', 'بنر نمونه ثبت شد.')}`;
  return P('admin/banners/', 'بنرها', body);
}

/* ===== ۱۹. مدیریت وبلاگ ===== */
function blog() {
  const body = `
  ${intro('مقاله‌های مجله‌ی دوسر سود این‌جا نوشته، دسته‌بندی و زمان‌بندی انتشار می‌شوند و نویسنده، عکس شاخص، برچسب و تنظیمات سئو دارند.',
    mbtn('نوشتن مقاله‌ی تازه', 'modal-post'))}
  <div class="grid grid--4 mb">
    ${statCard('مقاله‌های منتشرشده (نمونه)', fa(64), 'در شش دسته‌ی مجله')}
    ${statCard('پیش‌نویس و در حال بررسی', fa(7), 'با گردش تایید انتشار')}
    ${statCard('زمان‌بندی‌شده برای انتشار', fa(3), 'این هفته منتشر می‌شوند')}
    ${statCard('خواننده‌ی این ماه', fa(48200), 'داده‌ی نمونه')}
  </div>
  ${toolbar('جست‌وجوی مقاله', ['همه', 'منتشرشده', 'پیش‌نویس', 'زمان‌بندی‌شده', 'راهنمای خرید', 'درمانگری مالی'])}
  ${card('مقاله‌های مجله', '',
    tbl(['مقاله', 'دسته', 'نویسنده', 'تاریخ انتشار', 'وضعیت', ''],
      POSTS.map((p, i) => `<tr>
        ${td(`<div class="row" style="flex-wrap:nowrap"><img src="${img(p.img)}" alt="" style="width:88px;height:56px;object-fit:cover;border-radius:9px">
          <div><strong style="color:var(--navy);line-height:1.6;display:block">${p.title}</strong>
          <span class="small muted">خواندن: ${p.read}</span></div></div>`)}
        ${td(badge(p.cat))}${td('تیم محتوای دوسر سود')}${td(p.date)}
        ${td(statusBadge(i === 5 ? 'در حال بررسی' : 'منتشر شده'))}
        ${td(acts(tbtn('ویرایش', 'ویرایش مقاله در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('سئو و برچسب', 'تنظیمات سئو و برچسب مقاله در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${pager(1, 6)}
  ${modal('modal-post', 'نوشتن مقاله‌ی تازه', `
    ${field('عنوان مقاله', inp('عنوان روشن و کاربردی برای خواننده'))}
    ${formGrid(field('دسته‌ی مجله', sel(['راهنمای خرید', 'درمانگری مالی', 'آریس', 'دکوراسیون', 'نگهداری خانه'])) +
      field('زمان انتشار', sel(['همین حالا', 'زمان‌بندی برای بعد', 'پیش‌نویس بماند'])))}
    ${field('خلاصه‌ی مقاله', area('دو جمله که خواننده را به خواندن ادامه دعوت کند.'))}
    <div class="upload"><strong>عکس شاخص مقاله را این‌جا رها کنید</strong><p>عکس روشن از خانه و کالای خانه، بدون متن روی عکس</p></div>`,
    'ثبت مقاله', 'مقاله‌ی نمونه ثبت شد.')}`;
  return P('admin/blog/', 'مدیریت وبلاگ', body);
}

/* ===== ۲۰. بازاریابی ===== */
function marketing() {
  const body = `
  ${intro('تصویر کلی بازاریابی دوسر سود: کمپین‌ها، کدهای تخفیف، بنرها، پیام‌های گروهی و تبلیغ فروشندگان، با هزینه و نتیجه‌ی هر کدام در کنار هم.')}
  <div class="grid grid--4 mb">
    ${statCard('فروش ناشی از کمپین این ماه (نمونه)', toman(2140000000), fa(486) + ' سفارش')}
    ${statCard('هزینه‌ی تخفیف و کش‌بک', toman(164000000), 'سهم پلتفرم و فروشندگان جدا دیده می‌شود')}
    ${statCard('کد تخفیف فعال', fa(18), fa(3) + ' کد مخصوص تازه‌واردها')}
    ${statCard('تبلیغ فروشندگان در انتظار تایید', fa(6), 'پیش از نمایش تایید می‌شوند')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('فروش هفتگی ناشی از بازاریابی', 'مبلغ فروش نمونه به تومان',
      chart([['هفته‌ی ۱', 46], ['هفته‌ی ۲', 58], ['هفته‌ی ۳', 64], ['هفته‌ی ۴', 82, true]]),
      abtn('گزارش بازاریابی', 'admin/reports/'))}
    ${card('میان‌بر بخش‌های بازاریابی', '', `
      <div class="grid grid--2 adm-shortcuts">
        ${[['کد تخفیف', 'ساخت و مدیریت کدها', 'admin/discount-codes/'],
           ['کمپین‌ها', 'جشنواره و لندینگ اختصاصی', 'admin/campaigns/'],
           ['کارت هدیه', 'صدور و پیگیری کارت‌ها', 'admin/gift-cards/'],
           ['باشگاه مشتریان', 'امتیاز، سطح و ماموریت', 'admin/club/'],
           ['بنرها', 'جایگاه‌های تبلیغی سایت', 'admin/banners/'],
           ['پیام گروهی', 'پیامک، ایمیل و اعلان', 'admin/broadcast/']]
          .map(([t, sub, href]) => `<a class="card" href="${url(href)}" style="padding:16px;display:block">
            <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block">${t}</strong>
            <span class="small muted">${sub}</span></a>`).join('')}
      </div>`)}
  </div>
  ${card('تبلیغ فروشندگان در انتظار تایید', 'فروشنده جایگاه تبلیغی می‌خرد؛ تبلیغ پیش از نمایش تایید می‌شود و گزارش نمایش، کلیک و خرید به فروشنده و مدیر داده می‌شود',
    tbl(['فروشنده', 'جایگاه درخواستی', 'بودجه‌ی دوره', 'بازه‌ی نمایش', 'وضعیت', ''],
      SELLERS.slice(0, 4).map((s, i) => `<tr>
        ${td(who(s.name, s.city, s.initial))}
        ${td(['بنر صفحه‌ی اصلی', 'کالای ویژه در فهرست مبلمان', 'بنر دسته‌ی فرش', 'کالای ویژه در فهرست روشنایی'][i])}
        ${td(`<strong class="num">${toman(18000000 - i * 3000000)}</strong>`)}
        ${td('۱۵ تا ۳۰ آذر ۱۴۰۵')}${td(statusBadge('در انتظار بررسی'))}
        ${td(acts(tbtn('تایید نمایش', 'تایید تبلیغ در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('برگرداندن برای اصلاح', 'برگرداندن تبلیغ برای اصلاح در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${card('قواعد پیام‌رسانی بازاریابی', 'فقط به کاربرانی پیام بازاریابی می‌رسد که رضایت داده‌اند و لغو اشتراک در هر پیام هست', `
    ${sw('سقف پیام بازاریابی برای هر کاربر', 'حداکثر دو پیام در هفته برای هر خریدار.', true)}
    ${sw('لغو اشتراک فوری', 'لغو اشتراک همان لحظه اعمال و در همه‌ی کانال‌ها رعایت می‌شود.', true)}
    ${sw('تایید مدیر پیش از ارسال گروهی', 'متن و مخاطب پیام گروهی پیش از ارسال بررسی می‌شود.', true)}`)}`;
  return P('admin/marketing/', 'بازاریابی', body);
}

/* ===== ۲۱. کد تخفیف ===== */
function discountCodes() {
  const codes = [
    ['JAHIZIEH10', 'درصدی', '٪۱۰ تا سقف ۲ میلیون تومان', 'سبد بالای ۲۰ میلیون', '۱ تا ۳۰ آذر', 482, 'پلتفرم', 'فعال'],
    ['KHANE500', 'مبلغ ثابت', '۵۰۰ هزار تومان', 'سبد بالای ۱۰ میلیون', 'همیشگی', 1260, 'مشترک', 'فعال'],
    ['TAZE15', 'درصدی', '٪۱۵ تا سقف ۱ میلیون تومان', 'خرید اول تازه‌واردها', 'تا پایان آذر', 318, 'پلتفرم', 'فعال'],
    ['CHOOBINEH', 'درصدی', '٪۸ کالاهای چوبینه', 'فقط فروشگاه چوبینه', '۱۵ آذر تا ۵ دی', 96, 'فروشنده', 'در انتظار بررسی'],
    ['YALDA1405', 'درصدی', '٪۱۲ تا سقف ۳ میلیون تومان', 'کمپین یلدا', '۲۰ تا ۳۰ آذر', 0, 'مشترک', 'زمان‌بندی‌شده'],
  ];
  const body = `
  ${intro('کد تخفیف می‌تواند عمومی، مخصوص گروهی از کاربران یا یک‌بارمصرف و اختصاصی یک کاربر باشد. در هر سفارش فقط یک کد تخفیف اعمال می‌شود و هزینه‌ی آن میان پلتفرم و فروشنده روشن است.',
    mbtn('ساختن کد تخفیف تازه', 'modal-code'))}
  <div class="grid grid--4 mb">
    ${statCard('کدهای فعال (نمونه)', fa(18), fa(4) + ' کد فروشنده')}
    ${statCard('استفاده از کد در این ماه', fa(2156) + ' بار', 'فروش ناشی از کد: ' + toman(2140000000))}
    ${statCard('مبلغ تخفیف داده‌شده', toman(164000000), 'سهم پلتفرم: ' + toman(98000000))}
    ${statCard('کد یک‌بارمصرف صادرشده', fa(2400), 'با خروجی فایل برای کمپین‌ها')}
  </div>
  ${toolbar('جست‌وجو با کد یا نام کمپین', ['همه', 'فعال', 'زمان‌بندی‌شده', 'کد فروشنده', 'پایان‌یافته'])}
  ${card('کدهای تخفیف', 'کد فعال را هر زمان می‌شود متوقف کرد؛ سفارش‌های ثبت‌شده با آن سر جایشان می‌مانند',
    tbl(['کد', 'نوع و مقدار', 'شرط استفاده', 'بازه‌ی اعتبار', 'استفاده', 'هزینه با', 'وضعیت', ''],
      codes.map(([code, type, val, cond, range, used, payer, status]) => `<tr>
        ${td(`<strong class="lat" dir="ltr" style="color:var(--navy)">${code}</strong><div class="small muted">${type}</div>`)}
        ${td(val)}${td(cond)}${td(range)}${td(fa(used) + ' بار')}${td(payer)}
        ${td(badge(status, status === 'فعال' ? 'ok' : 'warn'))}
        ${td(acts(tbtn('ویرایش', 'ویرایش کد تخفیف در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('توقف', 'توقف کد تخفیف در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${modal('modal-code', 'ساختن کد تخفیف تازه', `
    ${formGrid(field('کد تخفیف', inp('JAHIZIEH10', '', 'dir="ltr" style="text-align:left"')) +
      field('نوع تخفیف', sel(['درصدی', 'مبلغ ثابت'])))}
    ${formGrid(field('مقدار تخفیف', inp('مثلاً ۱۰ درصد یا ۵۰۰ هزار تومان')) +
      field('سقف تخفیف (تومان)', inp('مثلاً ۲۰۰۰۰۰۰')))}
    ${formGrid(field('حداقل مبلغ سبد (تومان)', inp('مثلاً ۲۰۰۰۰۰۰۰')) +
      field('هزینه‌ی تخفیف با', sel(['پلتفرم', 'فروشنده', 'مشترک با نسبت معین'])))}
    ${formGrid(field('مخاطب کد', sel(['همه‌ی خریداران', 'تازه‌واردها', 'سطح طلایی باشگاه', 'تهران', 'اصفهان', 'یک‌بارمصرف اختصاصی'])) +
      field('سقف استفاده برای هر کاربر', inp('۱')))}
    <p class="small muted">محدودیت روی دسته‌بندی، برند، کالا یا فروشنده‌ی خاص هم در همین فرم تنظیم می‌شود.</p>`,
    'ساختن کد تخفیف', 'کد تخفیف نمونه ساخته شد.')}`;
  return P('admin/discount-codes/', 'کد تخفیف', body);
}

/* ===== ۲۲. کمپین‌ها ===== */
function campaigns() {
  const camps = [
    ['کمپین یلدای خانه‌ی تازه', '۲۰ تا ۳۰ آذر ۱۴۰۵', 'در حال آماده‌سازی', 148, 'لندینگ اختصاصی و کد YALDA1405'],
    ['جشنواره‌ی جهیزیه‌ی زمستان', '۱ تا ۳۰ دی ۱۴۰۵', 'زمان‌بندی‌شده', 320, 'تخفیف خودکار روی کالاهای منتخب'],
    ['پیشنهادهای شگفت‌انگیز آذر', '۱ تا ۳۰ آذر ۱۴۰۵', 'فعال', 96, 'ردیف روزانه با شمارش معکوس'],
    ['کمپین خرید اقساطی بدون فشار', '۵ تا ۲۵ آذر ۱۴۰۵', 'فعال', 64, 'با محتوای درمانگری مالی'],
  ];
  const body = `
  ${intro('کمپین مناسبتی با صفحه‌ی اختصاصی، بنرها، کالاهای شرکت‌کننده و قواعد تخفیف ساخته می‌شود و شروع و پایانش زمان‌بندی است تا بدون دخالت دستی آغاز و تمام شود.',
    mbtn('ساختن کمپین تازه', 'modal-campaign'))}
  <div class="grid grid--4 mb">
    ${statCard('کمپین فعال (نمونه)', fa(2), 'پیشنهادهای شگفت‌انگیز و اقساطی')}
    ${statCard('فروش کمپین‌های این ماه', toman(2140000000), fa(486) + ' سفارش')}
    ${statCard('میانگین سبد کمپین', toman(4400000 * 10), 'نسبت به دوره‌ی مشابه بالاتر است')}
    ${statCard('پیشنهاد کالای فروشندگان', fa(214), fa(148) + ' کالا تایید شده است')}
  </div>
  ${card('کمپین‌ها', 'فروشنده برای شرکت در کمپین کالا پیشنهاد می‌دهد و قیمت کمپین پیش از ورود کالا کنترل می‌شود',
    tbl(['کمپین', 'بازه‌ی زمانی', 'کالای شرکت‌کننده', 'شیوه‌ی تخفیف', 'وضعیت', ''],
      camps.map(([name, range, status, n, how]) => `<tr>
        ${td(`<strong style="color:var(--navy)">${name}</strong>`)}${td(range)}
        ${td(fa(n) + ' کالا')}${td(how)}
        ${td(badge(status, status === 'فعال' ? 'ok' : 'warn'))}
        ${td(acts(tbtn('مدیریت کالاها', 'بررسی کالاهای پیشنهادی کمپین در نسخه‌ی بررسی طراحی نمونه است.'),
          tbtn('نتیجه‌ی کمپین', 'گزارش بازدید، فروش و هزینه‌ی کمپین در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('نتیجه‌ی کمپین جاری', 'مقایسه با دوره‌ی مشابه بدون کمپین، داده‌ی نمونه', `
      ${prog('بازدید صفحه‌ی کمپین', 78, fa(96400) + ' بازدید')}
      ${prog('سفارش ناشی از کمپین', 64, fa(486) + ' سفارش')}
      ${prog('هزینه‌ی تخفیف نسبت به فروش کمپین', 9, pct(9), true)}
      <p class="small muted">نتیجه‌ی هر کمپین با بازدید، فروش، تعداد سفارش، میانگین سبد و هزینه‌ی تخفیف سنجیده می‌شود.</p>`)}
    ${card('پیشنهادهای فروشندگان برای کمپین یلدا', '', `
      ${logLine('۱۲ آذر، ۱۰:۴۱', 'مبلمان چوبینه ۱۸ کالا برای کمپین یلدا پیشنهاد داد؛ قیمت‌ها در حال کنترل است.', ['در حال بررسی', 'info'])}
      ${logLine('۱۱ آذر، ۱۵:۲۷', 'فرش‌سرای نقش جهان با ۱۲ کالا وارد کمپین شد.', ['تایید شده', 'ok'])}
      ${logLine('۱۱ آذر، ۰۹:۵۳', 'قیمت کمپین یک کالا با قیمت پایه هم‌خوان نبود و برای اصلاح برگشت.', ['نیازمند اصلاح', 'warn'])}`)}
  </div>
  ${modal('modal-campaign', 'ساختن کمپین تازه', `
    ${field('نام کمپین', inp('مثلاً: کمپین نوروز خانه‌ی تازه'))}
    ${formGrid(field('تاریخ شروع', inp('۱ اسفند ۱۴۰۵')) + field('تاریخ پایان', inp('۲۵ اسفند ۱۴۰۵')))}
    ${formGrid(field('شیوه‌ی تخفیف', sel(['تخفیف خودکار روی کالاهای منتخب', 'با کد تخفیف', 'هر دو'])) +
      field('دسته‌های شرکت‌کننده', sel(['همه‌ی دسته‌ها'].concat(CATS.map(c => c.name)))))}
    ${chk('صفحه‌ی اختصاصی کمپین ساخته شود', true)}
    ${chk('فروشندگان بتوانند کالا پیشنهاد دهند', true)}`,
    'ساختن کمپین', 'کمپین نمونه ساخته شد.')}`;
  return P('admin/campaigns/', 'کمپین‌ها', body);
}

/* ===== ۲۳. کارت هدیه ===== */
function giftCards() {
  const rows = [
    ['GC-8841', 2000000, 'سارا محمدی', 'مریم کریمی', 'فعال', 'تا ۳۰ اسفند ۱۴۰۵'],
    ['GC-8836', 5000000, 'شرکت نمونه‌ی سازمانی', 'گروهی، ۴۰ کارت', 'فعال', 'تا ۲۹ اسفند ۱۴۰۶'],
    ['GC-8829', 1000000, 'امیر رضایی', 'زهرا احمدی', 'استفاده شده', '۱۱ آذر ۱۴۰۵ مصرف شد'],
    ['GC-8817', 3000000, 'فاطمه نجفی', 'علی حسینی', 'فعال', 'تا ۳۰ آذر ۱۴۰۶'],
    ['GC-8802', 500000, 'حسین موسوی', 'حسین موسوی', 'منقضی شده', '۳۰ آبان ۱۴۰۵ پایان یافت'],
  ];
  const body = `
  ${intro('کارت هدیه‌ی دوسر سود برای هدیه‌ی جهیزیه و خرید سازمانی صادر می‌شود. مانده‌ی هر کارت، گیرنده و تاریخ پایان آن این‌جا پیگیری می‌شود.',
    mbtn('صدور کارت هدیه‌ی تازه', 'modal-gift'))}
  <div class="grid grid--4 mb">
    ${statCard('کارت‌های فعال (نمونه)', fa(1240), 'مانده‌ی کل: ' + toman(2860000000))}
    ${statCard('صدور این ماه', fa(318) + ' کارت', toman(742000000))}
    ${statCard('مصرف این ماه', fa(264) + ' کارت', toman(618000000))}
    ${statCard('نزدیک پایان اعتبار', fa(42) + ' کارت', 'یادآوری برای گیرنده ارسال می‌شود')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی کارت، خریدار یا گیرنده', ['همه', 'فعال', 'استفاده‌شده', 'نزدیک پایان', 'سازمانی'])}
  ${card('کارت‌های هدیه', '',
    tbl(['شماره‌ی کارت', 'مبلغ', 'خریدار', 'گیرنده', 'اعتبار', 'وضعیت', ''],
      rows.map(([id, amount, buyer, receiver, status, exp]) => `<tr>
        ${td(`<span class="lat" dir="ltr">${id}</span>`)}
        ${td(`<strong class="num">${toman(amount)}</strong>`)}${td(buyer)}${td(receiver)}${td(exp)}
        ${td(badge(status, status === 'فعال' ? 'ok' : status === 'استفاده شده' ? 'info' : 'warn'))}
        ${td(tbtn('پیگیری', 'پیگیری کارت هدیه در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}
  ${card('قواعد کارت هدیه', '', `
    <div class="grid grid--2">
      <div>${sw('قابل استفاده در همه‌ی دسته‌ها', 'کارت هدیه روی کالای همه‌ی فروشندگان اعمال می‌شود.', true)}
      ${sw('قابل ترکیب با کد تخفیف و امتیاز باشگاه', 'طبق قواعد ترکیب در تنظیمات باشگاه.', true)}</div>
      <div>${sw('یادآوری پیش از پایان اعتبار', 'دو هفته پیش از انقضا برای گیرنده پیام ارسال می‌شود.', true)}
      ${sw('صدور گروهی سازمانی با خروجی فایل', 'برای هدیه‌ی سازمانی به کارکنان و مشتریان.', true)}</div>
    </div>`)}
  ${modal('modal-gift', 'صدور کارت هدیه‌ی تازه', `
    ${formGrid(field('مبلغ کارت (تومان)', sel(['۵۰۰ هزار تومان', '۱ میلیون تومان', '۲ میلیون تومان', '۵ میلیون تومان', '۱۰ میلیون تومان'])) +
      field('تعداد کارت', inp('۱')))}
    ${formGrid(field('نام گیرنده', inp('نام گیرنده‌ی هدیه')) + field('موبایل یا ایمیل گیرنده', inp('۰۹۱۲ ـــ ـــ ـــ')))}
    ${field('متن روی کارت', area('مثلاً: خانه‌ی تازه‌تان مبارک باشد؛ با آرزوی روزهای گرم در کنار هم.'))}
    ${field('اعتبار کارت', sel(['۱۲ ماه', '۲۴ ماه']))}`,
    'صدور کارت هدیه', 'کارت هدیه‌ی نمونه صادر شد.')}`;
  return P('admin/gift-cards/', 'مدیریت کارت هدیه', body);
}

/* ===== ۲۴. باشگاه مشتریان ===== */
function club() {
  const body = `
  ${intro('قواعد جاری باشگاه: هر ۱۰۰ هزار تومان خرید، ۱ امتیاز؛ هر امتیاز ۱ هزار تومان؛ استفاده تا ۲۰٪ مبلغ سفارش؛ سقف موجودی ۵٬۰۰۰ امتیاز؛ اعتبار امتیاز ۱۲ ماه؛ کش‌بک ۲٪ با سقف ۵۰۰ هزار تومان در هر سفارش.')}
  <div class="grid grid--4 mb">
    ${statCard('اعضای باشگاه (نمونه)', fa(12940), 'سطح طلایی: ' + fa(860) + ' نفر')}
    ${statCard('تعهد امتیازی پلتفرم', fa(4820000) + ' امتیاز', 'معادل ' + toman(4820000000))}
    ${statCard('امتیاز نزدیک انقضا', fa(184000) + ' امتیاز', 'در ۳۰ روز آینده، یادآوری ارسال می‌شود')}
    ${statCard('کش‌بک برگشتی این ماه', toman(96400000), '۲٪ خریدها، سقف ۵۰۰ هزار تومان')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('قواعد امتیاز و کش‌بک', 'تغییر قواعد تاریخ اثر دارد و فقط روی خریدهای بعد از آن اعمال می‌شود؛ امتیاز قبلی با قواعد زمان کسبش معتبر می‌ماند', `
      <form data-demo-form data-toast="قواعد باشگاه در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
        ${formGrid(field('مبلغ خرید برای هر امتیاز (تومان)', inp('', '۱۰۰۰۰۰')) +
          field('ارزش هر امتیاز (تومان)', inp('', '۱۰۰۰')))}
        ${formGrid(field('سقف استفاده در هر سفارش (درصد)', inp('', '۲۰')) +
          field('سقف موجودی امتیاز هر کاربر', inp('', '۵۰۰۰')))}
        ${formGrid(field('اعتبار امتیاز (ماه)', inp('', '۱۲')) +
          field('کش‌بک (درصد، با سقف ۵۰۰ هزار تومان)', inp('', '۲')))}
        ${field('تاریخ اثر تغییر قواعد', inp('مثلاً ۱ دی ۱۴۰۵'))}
        <button class="btn btn--primary" type="submit">ذخیره‌ی قواعد باشگاه</button>
      </form>`)}
    <div>
      ${card('سطح‌های باشگاه', 'سطح بر اساس امتیاز تجمعی تعریف می‌شود و مزیت هر سطح در صفحه‌ی باشگاه برای خریدار منتشر می‌شود',
        tbl(['سطح', 'شرط رسیدن', 'مزیت‌ها', 'اعضا'],
          [['عادی', 'ثبت‌نام در دوسر سود', 'امتیاز و کش‌بک پایه', fa(8420)],
           ['نقره‌ای', 'از ۲۰۰ امتیاز تجمعی', 'امتیاز بیشتر، دسترسی زودتر به کمپین', fa(3660)],
           ['طلایی', 'از ۵۰۰ امتیاز تجمعی', 'دسترسی زودتر به کمپین، پشتیبانی اولویت‌دار', fa(860)]]
          .map(([l, cond, perk, n]) => `<tr>${td(badge(l, l === 'طلایی' ? 'orange' : ''))}
            ${td(cond)}${td(perk)}${td(n + ' نفر')}</tr>`)))}
      ${card('ماموریت‌های باشگاه', 'کارهای ساده‌ای که خریدار با انجامشان امتیاز اضافه می‌گیرد', `
        ${[['کامل کردن فهرست جهیزیه', '۱۰۰ امتیاز', true], ['دیدن فرش با آریس و ثبت نظر', '۵۰ امتیاز', true],
           ['دعوت دوست به دوسر سود', '۵۰ امتیاز برای هر دو نفر پس از اولین خرید دوست', true],
           ['ثبت نظر با عکس برای کالای خریداری‌شده', '۱۰ امتیاز', false]]
          .map(([m, reward, on]) => sw(m, 'پاداش: ' + reward, on)).join('')}
        <div class="row mt">${mbtn('ساختن ماموریت تازه', 'modal-mission')}</div>`)}
    </div>
  </div>
  ${card('اعضای باشگاه و امتیاز دستی', 'افزودن یا کسر دستی امتیاز با دلیل انجام می‌شود و در تاریخچه‌ی امتیاز خریدار با عنوان روشن دیده می‌شود',
    tbl(['عضو', 'سطح', 'امتیاز فعلی', 'نزدیک انقضا', 'آخرین خرید', ''],
      USERS.slice(0, 6).map(([name, phone, city, , , , points, level]) => `<tr>
        ${td(who(name, phone + ' · ' + city))}${td(badge(level, level === 'طلایی' ? 'orange' : ''))}
        ${td(`<strong class="num">${fa(points)} امتیاز</strong>`)}
        ${td(points > 900 ? fa(120) + ' امتیاز' : 'ندارد')}${td('آذر ۱۴۰۵')}
        ${td(acts(abtn('پرونده', 'admin/user/'), tbtn('امتیاز دستی', 'تغییر دستی امتیاز با دلیل در نسخه‌ی بررسی طراحی نمونه است.')))}</tr>`)))}
  ${modal('modal-mission', 'ساختن ماموریت باشگاه', `
    ${field('عنوان ماموریت', inp('مثلاً: کامل کردن پروفایل و نشانی'))}
    ${formGrid(field('پاداش امتیازی', inp('۵۰')) + field('سطح‌های مشمول', sel(['همه‌ی سطح‌ها', 'نقره‌ای و طلایی', 'فقط طلایی'])))}
    ${field('توضیح ماموریت برای خریدار', area('قدم‌های انجام ماموریت را ساده و روشن بنویسید.'))}`,
    'ساختن ماموریت', 'ماموریت نمونه ساخته شد.')}`;
  return P('admin/club/', 'مدیریت باشگاه مشتریان', body);
}

/* ===== ۲۵. مدیریت خرید اقساطی ===== */
function instalments() {
  const providers = [
    ['بانک تجارت', 'فعال و متصل', 'سقف و شرایط طبق اعلام بانک', 186, '٪۷۴ تایید'],
    ['بانک مهر', 'فعال و متصل', 'سقف و شرایط طبق اعلام بانک', 142, '٪۷۱ تایید'],
    ['دیجی‌پی', 'فعال و متصل', 'سقف و شرایط طبق اعلام دیجی‌پی', 268, '٪۶۸ تایید'],
    ['تارا', 'فعال و متصل', 'سقف و شرایط طبق اعلام تارا', 154, '٪۷۲ تایید'],
  ];
  const requests = [
    ['DS-10518', 'سارا محمدی', 'بانک تجارت', 92000000, 'تایید شده', '۱۲ آذر ۱۴۰۵'],
    ['DS-10515', 'مریم کریمی', 'دیجی‌پی', 28500000, 'در حال بررسی نزد ارائه‌دهنده', '۱۲ آذر ۱۴۰۵'],
    ['DS-10509', 'علی حسینی', 'تارا', 6900000, 'پرداخت شده به پلتفرم', '۱۱ آذر ۱۴۰۵'],
    ['DS-10504', 'فاطمه نجفی', 'بانک مهر', 68500000, 'پرداخت شده به پلتفرم', '۱۰ آذر ۱۴۰۵'],
    ['DS-10498', 'سارا محمدی', 'بانک تجارت', 34900000, 'پرداخت شده به پلتفرم', '۹ آذر ۱۴۰۵'],
  ];
  const body = `
  ${intro('چهار مسیر خرید اقساطی فعال است: بانک تجارت، بانک مهر، دیجی‌پی و تارا. تصمیم اعتباری با خود ارائه‌دهنده است و شرایط هر مسیر دقیقاً همان است که او اعلام می‌کند؛ متن تبلیغاتی نباید شرطی فراتر از اعلام ارائه‌دهنده وعده بدهد.')}
  <div class="grid grid--4 mb">
    ${statCard('درخواست اقساطی این ماه (نمونه)', fa(750), 'در چهار ارائه‌دهنده')}
    ${statCard('سهم خرید اقساطی از فروش', pct(34), 'بیشتر در لوازم خانگی و مبلمان')}
    ${statCard('در حال بررسی نزد ارائه‌دهنده', fa(14), 'پشتیبانی وضعیت را به خریدار می‌گوید')}
    ${statCard('تسویه‌ی اقساطی این هفته', toman(1860000000), 'با گزارش ارائه‌دهنده تطبیق داده می‌شود')}
  </div>
  ${card('ارائه‌دهنده‌های اعتبار', 'هر مسیر پرونده‌ی تنظیمات خودش را دارد: فعال یا غیرفعال، سقف مبلغ، دسته‌های مجاز، متن شرایط برای خریدار و وضعیت اتصال فنی',
    tbl(['ارائه‌دهنده', 'وضعیت اتصال', 'شرایط نمایش‌داده‌شده به خریدار', 'درخواست این ماه', 'نرخ تایید نمونه', ''],
      providers.map(([name, status, terms, n, rate]) => `<tr>
        ${td(who(name, 'خرید اقساطی جهیزیه و کالای خانه', name[0]))}
        ${td(badge(status, 'ok'))}${td(terms)}${td(fa(n) + ' درخواست')}${td(rate)}
        ${td(mbtn('تنظیمات مسیر', 'modal-provider'))}</tr>`)))}
  ${toolbar('جست‌وجو با شماره‌ی سفارش یا خریدار', ['همه', 'در حال بررسی', 'تاییدشده', 'پرداخت‌شده به پلتفرم'])}
  ${card('درخواست‌های خرید اقساطی', 'وضعیت هر درخواست این‌جا دیده می‌شود تا پشتیبانی بتواند خریدار را راهنمایی کند',
    tbl(['سفارش', 'خریدار', 'ارائه‌دهنده', 'مبلغ سبد', 'تاریخ', 'وضعیت', ''],
      requests.map(([id, buyer, provider, total, status, date]) => `<tr>
        ${td(`<a class="link lat" dir="ltr" href="${url('admin/order/')}">${id}</a>`)}
        ${td(buyer)}${td(provider)}${td(`<strong class="num">${toman(total)}</strong>`)}${td(date)}
        ${td(badge(status, status.includes('بررسی') ? 'warn' : 'ok'))}
        ${td(abtn('سفارش', 'admin/order/'))}</tr>`)))}
  ${card('قواعد نمایش خرید اقساطی', '', `
    <div class="grid grid--2">
      <div>${sw('نمایش برچسب خرید اقساطی روی کالا', 'روی کالاهای دسته‌های مجاز هر ارائه‌دهنده.', true)}
      ${sw('ماشین‌حساب پیش‌نمایش اقساط', 'تعداد و مبلغ قسط پیش از پرداخت و طبق شرایط ارائه‌دهنده نشان داده می‌شود.', true)}</div>
      <div>${sw('راهنمایی درمانگری مالی کنار خرید اقساطی', 'محتوای ساده برای این‌که قسط در بودجه‌ی ماهانه‌ی خانواده جا شود.', true)}
      ${sw('اطلاع‌رسانی وضعیت درخواست به خریدار', 'با پیامک و اعلان داخل حساب، در هر تغییر وضعیت.', true)}</div>
    </div>`)}
  ${modal('modal-provider', 'تنظیمات مسیر خرید اقساطی', `
    ${field('ارائه‌دهنده', sel(['بانک تجارت', 'بانک مهر', 'دیجی‌پی', 'تارا']))}
    ${formGrid(field('سقف مبلغ سبد (تومان)', inp('طبق اعلام ارائه‌دهنده')) +
      field('دسته‌های مجاز', sel(['همه‌ی دسته‌ها', 'لوازم خانگی و مبلمان', 'فقط جهیزیه'])))}
    ${field('متن شرایط برای خریدار', area('متن دقیق شرایط اعلام‌شده‌ی ارائه‌دهنده را این‌جا نگه دارید.'))}
    ${sw('مسیر فعال و در صفحه‌ی پرداخت دیده شود', '', true)}`,
    'ذخیره‌ی تنظیمات مسیر', 'تنظیمات مسیر نمونه ذخیره شد.')}`;
  return P('admin/instalments/', 'مدیریت خرید اقساطی', body);
}

/* ===== ۲۶. پشتیبانی و تیکت ===== */
function support() {
  const body = `
  ${intro('پشتیبانی شبانه‌روزی در همه‌ی کانال‌ها فعال است: تلفن، چت آنلاین، تیکت و پیام شبکه‌های اجتماعی رسمی. همه‌ی کانال‌ها به یک صندوق ورودی یکپارچه می‌رسند تا سابقه‌ی هر مشتری یک‌جا دیده شود.')}
  <div class="grid grid--4 mb">
    ${statCard('تیکت‌های باز (نمونه)', fa(9), 'سه تیکت با اولویت بالا')}
    ${statCard('میانگین اولین پاسخ', fa(18) + ' دقیقه', 'مهلت پاسخ در تنظیمات تعریف می‌شود')}
    ${statCard('رضایت مشتری این ماه', pct(94), 'از نظرسنجی پس از بستن تیکت')}
    ${statCard('گفت‌وگوی چت امروز', fa(132), 'چت‌بات پرسش‌های ساده را پاسخ می‌دهد')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی تیکت، مشتری یا موضوع',
    ['همه', 'باز', 'در حال بررسی', 'منتظر پاسخ مشتری', 'بسته‌شده'],
    mbtn('پاسخ آماده‌ی تازه', 'modal-canned'))}
  ${card('صف تیکت‌های پشتیبانی', 'تخصیص خودکار بر اساس موضوع و بار کاری انجام می‌شود و مدیر پشتیبانی می‌تواند تخصیص را عوض کند',
    tbl(['تیکت', 'موضوع', 'مشتری', 'دسته', 'اولویت', 'وضعیت', 'مسئول رسیدگی', ''],
      TICKETS.map(([id, subject, customer, cat, prio, status, owner, time]) => `<tr>
        ${td(`<span class="lat" dir="ltr">${id}</span><div class="small muted">${time}</div>`)}
        ${td(`<strong style="color:var(--navy)">${subject}</strong>`)}${td(customer)}${td(cat)}
        ${td(badge(prio, prio === 'بالا' ? 'orange' : ''))}
        ${td(badge(status, status === 'در حال بررسی' ? 'info' : 'warn'))}${td(owner)}
        ${td(mbtn('پاسخ', 'modal-ticket'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('پاسخ‌های آماده', 'کارشناس می‌تواند پاسخ آماده را ویرایش و ارسال کند', `
      ${acc([
        ['پیگیری زمان تحویل سفارش', 'سلام و وقت بخیر. سفارش شما در مسیر تحویل است و کد رهگیری برایتان پیامک شده است. اگر بازه‌ی تحویل برایتان مناسب نیست، بگویید تا با هماهنگی شما جابه‌جا شود.'],
        ['راهنمای درخواست مرجوعی', 'تا ۷ روز پس از تحویل می‌توانید از حساب کاربری درخواست مرجوعی بدهید. فروشنده تا ۴۸ ساعت پاسخ می‌دهد و بازگشت پول تا ۷ روز کاری پس از تایید نهایی انجام می‌شود.'],
        ['امتیاز و کش‌بک باشگاه', 'هر ۱۰۰ هزار تومان خرید، ۱ امتیاز دارد و ۲٪ مبلغ خرید تا سقف ۵۰۰ هزار تومان به کیف پولتان برمی‌گردد. امتیاز تا ۲۰٪ مبلغ سفارش بعدی قابل استفاده است.'],
      ])}`)}
    ${card('چت‌بات و مهلت پاسخ', 'چت‌بات هر جا لازم شد گفت‌وگو را با همه‌ی سابقه‌اش به کارشناس انسانی تحویل می‌دهد', `
      ${sw('پاسخ خودکار به پرسش‌های ساده و پیگیری سفارش', 'متن و قواعد پاسخ چت‌بات این‌جا مدیریت می‌شود.', true)}
      ${sw('هشدار تیکت نزدیک پایان مهلت پاسخ', 'تیکت گذشته از مهلت به مدیر بالاتر ارجاع می‌شود.', true)}
      ${sw('نظرسنجی رضایت پس از بستن تیکت', 'نتیجه در گزارش کیفیت پشتیبانی دیده می‌شود.', true)}`)}
  </div>
  ${modal('modal-ticket', 'پاسخ به تیکت پشتیبانی', `
    <div class="alert alert--info mb">${icon('info')}<span>مشخصات مشتری، سفارش‌های او و سابقه‌ی گفت‌وگوهای قبلی کنار پیام‌ها دیده می‌شود و از همین‌جا می‌توانید به سفارش یا مرجوعی مرتبط بروید.</span></div>
    ${field('پاسخ آماده', sel(['متن آزاد', 'پیگیری زمان تحویل سفارش', 'راهنمای درخواست مرجوعی', 'امتیاز و کش‌بک باشگاه']))}
    ${field('متن پاسخ', area('سلام، ممنون که با ما در میان گذاشتید. ...'))}
    ${formGrid(field('وضعیت پس از پاسخ', sel(['در حال بررسی', 'منتظر پاسخ مشتری', 'پاسخ داده شد و بسته شود'])) +
      field('مسئول رسیدگی', sel(['کارشناس پشتیبانی', 'مدیر تجربه‌ی مشتری', 'مدیر عملیات'])))}`,
    'ارسال پاسخ', 'پاسخ نمونه برای مشتری ارسال شد.')}
  ${modal('modal-canned', 'پاسخ آماده‌ی تازه', `
    ${field('عنوان پاسخ آماده', inp('مثلاً: راهنمای خرید اقساطی'))}
    ${field('متن پاسخ', area('متن را ساده و صمیمانه بنویسید تا کارشناس بتواند همان را ارسال کند.'))}`,
    'ذخیره‌ی پاسخ آماده', 'پاسخ آماده‌ی نمونه ذخیره شد.')}`;
  return P('admin/support/', 'پشتیبانی و تیکت', body);
}

/* ===== ۲۷. شکایت‌ها ===== */
function complaints() {
  const rows = [
    ['CMP-312', 'تاخیر در تحویل مبل راحتی', 'مریم کریمی', 'مبلمان چوبینه', 'در حال رسیدگی', '۱۲ آذر ۱۴۰۵'],
    ['CMP-308', 'مغایرت رنگ فرش با عکس سایت', 'امیر رضایی', 'فرش‌سرای نقش جهان', 'منتظر پاسخ فروشنده', '۱۱ آذر ۱۴۰۵'],
    ['CMP-301', 'بسته‌بندی آسیب‌دیده‌ی سرویس غذاخوری', 'زهرا احمدی', 'خانه‌ی سبز', 'اقدام جبرانی انجام شد', '۹ آذر ۱۴۰۵'],
    ['CMP-296', 'پاسخ دیرهنگام فروشنده به پرسش', 'علی حسینی', 'لوازم خانگی پارس', 'بسته شد', '۷ آذر ۱۴۰۵'],
  ];
  const body = `
  ${intro('شکایت رسمی مشتری پرونده‌ی جدا دارد: موضوع، سفارش یا فروشنده‌ی مرتبط، مراحل رسیدگی، نتیجه و اقدام جبرانی. شکایت از فروشنده در شاخص عملکرد او اثر می‌گذارد.')}
  <div class="grid grid--4 mb">
    ${statCard('شکایت‌های باز (نمونه)', fa(4), 'دو مورد منتظر پاسخ فروشنده')}
    ${statCard('میانگین زمان رسیدگی', fa(2) + ' روز کاری', 'از ثبت تا نتیجه‌ی نهایی')}
    ${statCard('اقدام جبرانی این ماه', fa(11) + ' مورد', 'امتیاز، کش‌بک یا بازگشت وجه')}
    ${statCard('رضایت پس از رسیدگی', pct(91), 'از نظرسنجی پایان پرونده')}
  </div>
  ${toolbar('جست‌وجو با شماره‌ی شکایت، مشتری یا فروشنده', ['همه', 'در حال رسیدگی', 'منتظر پاسخ فروشنده', 'بسته‌شده'])}
  ${card('پرونده‌های شکایت', '',
    tbl(['پرونده', 'موضوع شکایت', 'مشتری', 'فروشنده‌ی مرتبط', 'تاریخ ثبت', 'وضعیت', ''],
      rows.map(([id, subject, customer, seller, status, date]) => `<tr>
        ${td(`<span class="lat" dir="ltr">${id}</span>`)}
        ${td(`<strong style="color:var(--navy)">${subject}</strong>`)}${td(customer)}${td(seller)}${td(date)}
        ${td(badge(status, status === 'بسته شد' || status.includes('جبرانی') ? 'ok' : 'warn'))}
        ${td(mbtn('رسیدگی', 'modal-complaint'))}</tr>`)))}
  <div class="grid grid--2" style="align-items:start">
    ${card('مراحل رسیدگی یک پرونده‌ی نمونه', 'شکایت تاخیر در تحویل مبل راحتی', `<ul class="timeline">
      <li class="done"><strong>شکایت ثبت شد</strong><span>۱۲ آذر، ساعت ۰۹:۱۲ · با عکس و توضیح مشتری</span></li>
      <li class="done"><strong>پرونده به مدیر تجربه‌ی مشتری رسید</strong><span>۱۲ آذر، ساعت ۱۰:۰۵ · سفارش و سابقه‌ی گفت‌وگو ضمیمه شد</span></li>
      <li class="now"><strong>پاسخ و برنامه‌ی جبران فروشنده</strong><span>فروشنده تا پایان امروز زمان تحویل تازه را اعلام می‌کند</span></li>
      <li><strong>نتیجه و اقدام جبرانی به مشتری اعلام می‌شود</strong><span>اثر شکایت در شاخص عملکرد فروشنده ثبت می‌شود</span></li>
    </ul>`)}
    ${card('قواعد رسیدگی به شکایت', '', kv([
      ['ثبت و ارجاع', 'هر شکایت مسئول مشخص و مهلت رسیدگی دارد'],
      ['اقدام جبرانی', 'سقف جبران کارشناس در تنظیمات تعریف می‌شود'],
      ['اثر بر فروشنده', 'در شاخص عملکرد و در صورت تکرار، اقدام نظارتی پلکانی'],
      ['گزارش کیفیت', 'موضوع‌های پرتکرار شکایت در گزارش پشتیبانی دیده می‌شود']]))}
  </div>
  ${modal('modal-complaint', 'رسیدگی به شکایت مشتری', `
    ${field('مرحله‌ی رسیدگی', sel(['در حال رسیدگی', 'منتظر پاسخ فروشنده', 'نتیجه آماده‌ی اعلام است', 'بسته شود']))}
    ${field('اقدام جبرانی', sel(['بدون اقدام جبرانی', 'امتیاز باشگاه', 'کش‌بک به کیف پول', 'بازگشت وجه', 'ارسال دوباره‌ی کالا']))}
    ${field('پیام نتیجه برای مشتری', area('نتیجه‌ی رسیدگی و قدم بعدی را روشن و محترمانه بنویسید.'))}`,
    'ثبت نتیجه‌ی رسیدگی', 'نتیجه‌ی رسیدگی نمونه ثبت شد.')}`;
  return P('admin/complaints/', 'شکایت‌ها', body);
}

/* ===== ۲۸. چت آنلاین ===== */
function chat() {
  const chats = [
    ['سارا محمدی', 'یخچال چه روزی تحویل داده می‌شود؟', '۲ دقیقه پیش', true, 2],
    ['امیر رضایی', 'برای جهیزیه از کجا شروع کنم؟', '۹ دقیقه پیش', false, 1],
    ['زهرا احمدی', 'فرش را با آریس چطور ببینم؟', '۲۱ دقیقه پیش', false, 0],
    ['علی حسینی', 'قسط تارا چطور پرداخت می‌شود؟', '۳۴ دقیقه پیش', false, 0],
    ['فاطمه نجفی', 'نشانی تحویل را عوض می‌کنم', '۱ ساعت پیش', false, 0],
  ];
  const body = `
  ${intro('گفت‌وگوی زنده با خریداران، کنار سابقه‌ی سفارش و تیکت‌های هر مشتری. چت‌بات پرسش‌های ساده را پاسخ می‌دهد و هر جا لازم شد، گفت‌وگو با همه‌ی سابقه‌اش به شما می‌رسد.')}
  <div class="grid grid--4 mb">
    ${statCard('گفت‌وگوهای امروز (نمونه)', fa(132), fa(5) + ' گفت‌وگو همین حالا باز است')}
    ${statCard('میانگین اولین پاسخ چت', fa(42) + ' ثانیه', 'در ساعت‌های شلوغ هم زیر ۲ دقیقه')}
    ${statCard('پاسخ کامل چت‌بات', pct(38), 'بقیه به کارشناس انسانی رسید')}
    ${statCard('رضایت از چت', pct(95), 'نظرسنجی پایان گفت‌وگو')}
  </div>
  <div class="chat-layout mb adm-chat">
    <div class="chat-list adm-chat__list" aria-label="فهرست گفت‌وگوها">
      ${chats.map(([name, last, time, on, unread]) => `<a href="#" class="${on ? 'on' : ''}">
        <span class="avatar" style="width:44px;height:44px;font-size:17px;border-radius:12px">${name[0]}</span>
        <div style="min-width:0;flex:1"><strong>${name}</strong><p>${last}</p>
        <span class="small muted">${time}</span></div>
        ${unread ? badge(fa(unread), 'orange') : ''}</a>`).join('')}
    </div>
    <div class="chat-pane adm-chat__pane">
      <div class="row row--between adm-chat__head" style="padding:16px 20px;border-bottom:1px solid var(--line)">
        <div class="row"><span class="avatar" style="width:44px;height:44px;font-size:17px;border-radius:12px">س</span>
          <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block">سارا محمدی</strong>
          <span class="small muted">تهران · سطح طلایی باشگاه · سفارش DS-10518 در حال آماده‌سازی</span></div></div>
        <div class="row">${abtn('پرونده‌ی کاربر', 'admin/user/')}${abtn('سفارش', 'admin/order/')}</div>
      </div>
      <div class="chat-pane__body">
        <p class="bubble">سلام، وقت بخیر. یخچالی که دیروز سفارش دادم چه روزی به خانه‌مان می‌رسد؟</p>
        <p class="bubble bubble--me">سلام سارا محمدی عزیز، ممنون که پیام دادید. سفارش شما در حال آماده‌سازی است و تحویل آن برای ۱۴ آذر، بازه‌ی صبح پیش‌بینی شده است. کد رهگیری هم برایتان پیامک می‌شود.</p>
        <p class="bubble">عالی است. اگر عصر همان روز باشد برایمان راحت‌تر است، ممکن است؟</p>
        <p class="bubble bubble--me">حتماً، بازه‌ی تحویل را به عصر ۱۴ آذر تغییر دادم. اگر باز هم جابه‌جایی لازم شد، همین‌جا به ما بگویید.</p>
        <p class="small muted" style="text-align:center">چت‌بات این گفت‌وگو را با سابقه‌ی سفارش به کارشناس انسانی تحویل داد.</p>
      </div>
      <form class="chat-box__foot adm-chat__foot" data-demo-form data-toast="پیام نمونه در گفت‌وگو ثبت شد." style="border-top:1px solid var(--line);padding:14px 18px;display:flex;gap:10px">
        <input class="input" placeholder="پاسختان را بنویسید" aria-label="پاسخ چت">
        <button class="btn btn--navy" type="submit" style="min-height:48px">${icon('send')} ارسال</button>
      </form>
    </div>
  </div>
  ${card('پاسخ سریع و قواعد چت', '', `
    <div class="row mb">
      ${['زمان تحویل سفارش', 'راهنمای مرجوعی ۷ روزه', 'خرید اقساطی با چهار ارائه‌دهنده', 'امتیاز و کش‌بک باشگاه']
        .map(t => tbtn(t, 'پاسخ آماده در گفت‌وگو قرار گرفت.')).join('')}
    </div>
    ${sw('تحویل خودکار به کارشناس در موضوع‌های حساس', 'شکایت، مرجوعی و پرداخت همیشه به کارشناس انسانی می‌رسد.', true)}
    ${sw('نمایش وضعیت سفارش مشتری کنار گفت‌وگو', 'تا پاسخ دقیق و بدون پرسش اضافه داده شود.', true)}`)}`;
  return P('admin/chat/', 'چت آنلاین با خریداران', body);
}

/* ===== ۲۹. سمت اجتماعی ===== */
function social() {
  const agents = [
    ['نمایندگی فروش تهران، منطقه‌ی غرب', 'تهران', 48, 186000000, 'فعال'],
    ['نمایندگی فروش اصفهان، مرکز شهر', 'اصفهان', 36, 142000000, 'فعال'],
    ['نمایندگی فروش تهران، شرق', 'تهران', 29, 98000000, 'در حال آموزش'],
    ['نمایندگی فروش اصفهان، شاهین‌شهر', 'اصفهان', 21, 74000000, 'فعال'],
  ];
  const body = `
  ${intro('سمت اجتماعی دوسر سود سه بخش دارد: شبکه‌ی نمایندگان فروش، درمانگری مالی و صندوق اثر. پرونده و گزارش هر بخش جدا و با دسترسی محدود به نقش‌های مربوط نگه داشته می‌شود.')}
  <div class="grid grid--4 mb">
    ${statCard('نمایندگان فعال (نمونه)', fa(24), 'تهران و اصفهان')}
    ${statCard('فروش منتسب به نمایندگان', toman(500000000), 'در این ماه، داده‌ی نمونه')}
    ${statCard('جلسه‌ی درمانگری مالی', fa(86) + ' جلسه', 'حضوری و آنلاین، در این ماه')}
    ${statCard('صندوق اثر اجتماعی', toman(320000000), 'گزارش دوره‌ای اثر منتشر می‌شود')}
  </div>
  ${tabs([['agents', 'شبکه‌ی نمایندگان'], ['therapy', 'درمانگری مالی'], ['impact', 'صندوق اثر']], [
    ['agents', card('نمایندگان فروش', 'پرونده‌ی نماینده، آموزش و قرارداد، مشتریان و فروش منتسب، نرخ کمیسیون و ارزیابی عملکرد',
      tbl(['نمایندگی', 'شهر', 'مشتری منتسب', 'فروش این ماه', 'وضعیت', ''],
        agents.map(([name, city, customers, sales, status]) => `<tr>
          ${td(who(name, 'کسب‌وکار محلی همکار دوسر سود'))}${td(city)}${td(fa(customers) + ' مشتری')}
          ${td(`<strong class="num">${toman(sales)}</strong>`)}
          ${td(badge(status, status === 'فعال' ? 'ok' : 'warn'))}
          ${td(tbtn('پرونده‌ی نماینده', 'پرونده‌ی نماینده در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`))) +
      `<div class="row">${mbtn('افزودن نماینده‌ی تازه', 'modal-agent')}
        ${tbtn('تسویه‌ی کمیسیون نمایندگان', 'تسویه‌ی کمیسیون نماینده در نسخه‌ی بررسی طراحی نمونه است.')}</div>`],
    ['therapy', `<div class="grid grid--2" style="align-items:start">
      ${card('پرونده‌های درمانگری مالی', 'راهنمایی برای این‌که خرید قسطی در بودجه‌ی ماهانه‌ی خانواده جا شود و فشار مالی نسازد', `
        ${logLine('۱۲ آذر، ۱۱:۳۰', 'جلسه‌ی برنامه‌ریزی بودجه‌ی جهیزیه با یک زوج جوان در تهران برگزار شد.', ['جلسه', 'info'])}
        ${logLine('۱۱ آذر، ۱۶:۱۵', 'محتوای آموزشی «قسط خوب، قسطی است که در بودجه جا شود» در مجله منتشر شد.', ['محتوا', 'ok'])}
        ${logLine('۱۰ آذر، ۱۰:۴۰', 'پیگیری پرونده‌های ماه گذشته و سنجش نتیجه‌ی برنامه‌ی پرداخت خانواده‌ها انجام شد.', ['پیگیری', ''])}`)}
      ${card('شاخص‌های درمانگری مالی', '', `
        ${prog('خانواده‌هایی که برنامه‌ی بودجه گرفتند', 72, fa(214) + ' خانواده')}
        ${prog('خرید اقساطی هم‌خوان با بودجه‌ی ماهانه', 84, pct(84))}
        ${prog('رضایت مراجعان از جلسه‌ها', 93, pct(93))}`)}
    </div>`],
    ['impact', `<div class="grid grid--2" style="align-items:start">
      ${card('صندوق اثر اجتماعی', 'پشتیبانی از کارهایی که برای جامعه اثر خوب دارند، با گزارش شفاف دوره‌ای', `
        ${kv([['موجودی صندوق (نمونه)', toman(320000000)],
          ['پروژه‌های در حال پشتیبانی', fa(6) + ' پروژه در تهران و اصفهان'],
          ['گزارش اثر دوره‌ی گذشته', 'منتشرشده در صفحه‌ی سمت اجتماعی'],
          ['تصمیم تخصیص', 'با تایید مدیر شبکه و ناظر ریسک و انطباق']])}
        <div class="row mt">${tbtn('ثبت پروژه‌ی تازه', 'ثبت پروژه‌ی صندوق اثر در نسخه‌ی بررسی طراحی نمونه است.')}</div>`)}
      ${card('گزارش اثر دوره', 'نتیجه‌ی هر پروژه با عدد و توضیح روشن منتشر می‌شود', `
        ${prog('تجهیز خانه‌ی خانواده‌های کم‌برخوردار', 68, fa(34) + ' خانواده')}
        ${prog('آموزش فروش آنلاین کسب‌وکارهای محلی', 81, fa(58) + ' کسب‌وکار')}
        ${prog('کارگاه بودجه‌بندی خانواده', 57, fa(12) + ' کارگاه')}`)}
    </div>`],
  ])}
  ${modal('modal-agent', 'افزودن نماینده‌ی فروش تازه', `
    ${field('نام کسب‌وکار محلی', inp('مثلاً: فروشگاه لوازم خانگی محله'))}
    ${formGrid(field('شهر', sel(['تهران', 'اصفهان'])) + field('نرخ کمیسیون نماینده (درصد)', inp('طبق قرارداد نماینده')))}
    ${chk('آموزش نماینده پیش از فعال‌سازی گذرانده شود', true)}
    ${chk('قرارداد همکاری نماینده پذیرفته شود', true)}`,
    'ثبت نماینده', 'نماینده‌ی نمونه ثبت شد.')}`;
  return P('admin/social/', 'مدیریت سمت اجتماعی', body);
}

/* ===== ۳۰. گزارش‌ها و شاخص‌ها ===== */
function reports() {
  const reportTypes = [
    ['گزارش فروش', 'فروش، سفارش و میانگین سبد به تفکیک روز، دسته، برند، فروشنده، شهر و روش پرداخت', 'chart'],
    ['گزارش درآمد پلتفرم', 'کمیسیون، تبلیغات فروشندگان، هزینه‌ی تخفیف و کش‌بک و خالص درآمد', 'wallet'],
    ['گزارش کالا و کاتالوگ', 'پربازدید و پرفروش، کالای بدون فروش، تبدیل بازدید به خرید و پرمرجوعی', 'box'],
    ['گزارش فروشندگان', 'رتبه‌بندی فروش و شاخص‌های عملکرد، لغو، مرجوعی و شکایت', 'shop'],
    ['گزارش مشتری', 'ثبت‌نام تازه، خریدار فعال، خرید دوباره و سطح‌های باشگاه', 'users'],
    ['گزارش بازاریابی', 'نتیجه‌ی کمپین و کد تخفیف، نمایش و کلیک بنر و هزینه‌ی جذب مشتری', 'gift'],
    ['گزارش عملیات', 'زمان آماده‌سازی و ارسال، تحویل به‌موقع، مرجوعی و لغو و دلیل‌هایشان', 'truck'],
    ['گزارش پشتیبانی', 'تیکت و چت، زمان اولین پاسخ و حل، رضایت و موضوع‌های پرتکرار', 'ticket'],
    ['گزارش مالی', 'تراکنش، تسویه، بازپرداخت، مانده‌ی کیف پول و تطبیق بانکی', 'card'],
  ];
  const body = `
  ${intro('هر گزارش فیلتر بازه‌ی زمانی و فیلترهای خودش را دارد، خروجی اکسل و CSV می‌دهد و می‌تواند زمان‌بندی‌شده برای گیرندگان مشخص ایمیل شود. تعریف هر شاخص کنار خودش نوشته شده است.')}
  <div class="toolbar adm-toolbar">
    <nav class="seg adm-seg" aria-label="بازه‌ی گزارش"><a href="#">امروز</a><a href="#">این هفته</a>
      <a href="#" class="on">این ماه</a><a href="#">بازه‌ی دلخواه</a></nav>
    <span class="spacer"></span>
    ${tbtn('زمان‌بندی ارسال گزارش', 'ارسال زمان‌بندی‌شده‌ی گزارش در نسخه‌ی بررسی طراحی نمونه است.')}
    <button class="btn btn--line" type="button" data-demo-toast="خروجی اکسل در نسخه‌ی بررسی طراحی نمونه است.">${icon('download')} خروجی اکسل</button>
  </div>
  <div class="grid grid--4 mb">
    ${statCard('فروش این ماه (نمونه)', toman(8640000000), '<span class="up">٪۱۴ بیشتر</span> از ماه گذشته')}
    ${statCard('تعداد سفارش', fa(1246), 'میانگین سبد: ' + toman(6930000))}
    ${statCard('نرخ تبدیل بازدید به خرید', pct(3) + '٫۲', 'تعریف: سفارش تقسیم بر بازدید کالا')}
    ${statCard('خرید دوباره‌ی مشتریان', pct(41), 'دست‌کم دو سفارش در سه ماه')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('روند فروش و سفارش', 'مقایسه با دوره‌ی قبل در همه‌ی گزارش‌ها هست، داده‌ی نمونه',
      chart([['هفته‌ی ۱', 52], ['هفته‌ی ۲', 63], ['هفته‌ی ۳', 71], ['هفته‌ی ۴', 88, true]]))}
    ${card('فروش بر اساس روش پرداخت', 'سهم نقدی و اقساطی، داده‌ی نمونه',
      donutBox(pct(34) + '<br><small>خرید اقساطی</small>', [
        ['var(--navy)', 'پرداخت نقدی', pct(46)], ['var(--steel)', 'بانک تجارت و بانک مهر', pct(28)],
        ['var(--orange)', 'دیجی‌پی و تارا', pct(14)], ['#D8DEE6', 'کیف پول و کارت هدیه', pct(12)]]))}
  </div>
  ${card('گزارش‌های پلتفرم', 'روی هر گزارش بزنید تا فیلترها و خروجی همان گزارش باز شود',
    `<div class="grid grid--3 adm-reportgrid">${reportTypes.map(([t, sub, ic]) => `
      <a class="card adm-report" href="#" data-demo-toast="گزارش ${t} در نسخه‌ی بررسی طراحی نمونه است." style="padding:18px;display:block">
        <span style="color:var(--steel)">${icon(ic)}</span>
        <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);display:block;margin:10px 0 4px">${t}</strong>
        <span class="small muted" style="line-height:1.85">${sub}</span></a>`).join('')}</div>`)}
  ${card('شاخص‌های کلیدی و تعریف آن‌ها', 'هیچ شاخصی بدون تعریف روشن گزارش نمی‌شود تا همه‌ی تیم‌ها یک عدد را یک جور بفهمند',
    tbl(['شاخص', 'تعریف روشن شاخص', 'مقدار نمونه‌ی این ماه', 'دوره‌ی قبل'],
      [['میانگین سبد خرید', 'مبلغ فروش تقسیم بر تعداد سفارش‌های پرداخت‌شده', toman(6930000), toman(6410000)],
       ['نرخ مرجوعی', 'مرجوعی تاییدشده تقسیم بر سفارش‌های تحویل‌شده', pct(6), pct(7)],
       ['ارسال به‌موقع', 'زیرسفارش تحویل‌شده به پیک در مهلت، تقسیم بر کل زیرسفارش‌ها', pct(93), pct(91)],
       ['زمان اولین پاسخ پشتیبانی', 'میانگین فاصله‌ی ثبت تیکت تا اولین پاسخ کارشناس', fa(18) + ' دقیقه', fa(24) + ' دقیقه'],
       ['هزینه‌ی جذب مشتری', 'هزینه‌ی بازاریابی تقسیم بر خریداران تازه‌ی همان دوره', toman(184000), toman(212000)]]
      .map(([k, def, now, before]) => `<tr>${td(`<strong style="color:var(--navy)">${k}</strong>`)}
        ${td(def)}${td(`<strong class="num">${now}</strong>`)}${td(before)}</tr>`)), 'wide')}`;
  return P('admin/reports/', 'گزارش‌ها و شاخص‌ها', body);
}

/* ===== ۳۱. تنظیمات و قواعد پلتفرم ===== */
function settings() {
  const body = `
  ${intro('همه‌ی قواعد کسب‌وکار این‌جا متمرکز است. تغییر هر قاعده با تاریخ اثر و ثبت در تاریخچه انجام می‌شود و قواعد مالی تایید دوم می‌خواهند. شروع کار پلتفرم با جهیزیه در تهران و اصفهان است.')}
  ${tabs([['general', 'عمومی و ارسال'], ['returns', 'مرجوعی'], ['finance', 'مالی و کمیسیون'],
          ['club', 'باشگاه'], ['support', 'پشتیبانی و قالب پیام']], [
    ['general', `<div class="grid grid--2" style="align-items:start">
      ${card('قواعد ارسال و تحویل', 'تغییر قاعده فقط روی سفارش‌های بعد از تاریخ تغییر اعمال می‌شود', `
        <form data-demo-form data-toast="قواعد ارسال در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
          ${formGrid(field('آستانه‌ی ارسال رایگان (تومان)', inp('', '۵۰۰۰۰۰۰')) +
            field('شهرهای تحت پوشش', inp('', 'تهران و اصفهان')))}
          ${sw('سفارش زیر آستانه پس‌کرایه باشد', 'هزینه‌ی ارسال را خریدار هنگام تحویل می‌پردازد.', true)}
          ${sw('کالای حجیم همیشه پس‌کرایه باشد', 'حتی اگر مبلغ سفارش بالای آستانه‌ی ارسال رایگان باشد.', true)}
          ${sw('ارسال اکسپرس فعال باشد', 'در تهران و اصفهان، با بازه‌ی تحویل کوتاه‌تر.', true)}
          <button class="btn btn--navy mt" type="submit">ذخیره‌ی قواعد ارسال</button>
        </form>`)}
      ${card('قواعد خرید و سفارش', '', `
        <form data-demo-form data-toast="قواعد سفارش در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
          ${formGrid(field('مهلت پرداخت سفارش ثبت‌شده', sel(['۲ ساعت', '۶ ساعت', '۲۴ ساعت'])) +
            field('سقف تعداد هر کالا در سفارش', inp('', '۵')))}
          ${sw('ورود خریدار فقط هنگام تسویه لازم باشد', 'مهمان می‌تواند به سبد اضافه کند و هنگام پرداخت وارد شود.', true)}
          ${sw('کد ملی فقط برای خرید اقساطی و فاکتور رسمی', 'برای خرید عادی از خریدار گرفته نمی‌شود.', true)}
          <button class="btn btn--navy mt" type="submit">ذخیره‌ی قواعد سفارش</button>
        </form>`)}
    </div>`],
    ['returns', card('قواعد مرجوعی و بازگشت کالا', 'همین مهلت‌ها در صفحه‌ی شرایط بازگشت کالا برای خریدار منتشر می‌شود', `
      <form data-demo-form data-toast="قواعد مرجوعی در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
        <div class="grid grid--4">
          ${field('مهلت درخواست خریدار', inp('', '۷ روز پس از تحویل'))}
          ${field('مهلت پاسخ فروشنده', inp('', '۴۸ ساعت'))}
          ${field('مهلت بررسی کالای برگشتی', inp('', '۷۲ ساعت'))}
          ${field('مهلت بازگشت پول', inp('', '۷ روز کاری'))}
        </div>
        ${sw('هزینه‌ی برگشت کالای معیوب یا اشتباه با فروشنده باشد', 'در تغییر نظر خریدار، هزینه‌ی برگشت با خریدار است.', true)}
        ${sw('ارجاع خودکار به عملیات پس از پایان مهلت پاسخ فروشنده', 'مدیر می‌تواند به‌جای فروشنده تصمیم بگیرد.', true)}
        <button class="btn btn--navy mt" type="submit">ذخیره‌ی قواعد مرجوعی</button>
      </form>`)],,
    ['finance', card('قواعد مالی و جدول کمیسیون دسته‌ها', 'نرخ هر دسته بین ۵ تا ۲۵ درصد است و تغییر جدول با تایید دوم و اطلاع پیشاپیش به فروشندگان انجام می‌شود',
      tbl(['دسته‌بندی', 'نمونه کالاها', 'نرخ کمیسیون فعلی', 'نرخ تازه (درصد)'],
        COMMISSION.map(([cat, rate, ex]) => `<tr>
          ${td(`<strong style="color:var(--navy)">${cat}</strong>`)}${td(ex)}
          ${td(`<strong class="num">${pct(rate)}</strong>`)}
          ${td(`<input class="input" style="min-height:42px;max-width:130px" value="${fa(rate)}" aria-label="نرخ تازه‌ی ${cat}">`)}</tr>`)), 'wide') +
      `<form data-demo-form data-toast="جدول کمیسیون نمونه برای تایید دوم ثبت شد." class="mt">
        <div class="grid grid--3">
          ${field('تاریخ اثر جدول تازه', inp('مثلاً ۱ دی ۱۴۰۵'))}
          ${field('دوره‌ی تسویه با فروشندگان', sel(['هفتگی', 'دو هفته یک بار', 'ماهانه']))}
          ${field('حداقل مبلغ تسویه (تومان)', inp('', '۱۰۰۰۰۰۰'))}
        </div>
        <button class="btn btn--primary" type="submit">ثبت جدول کمیسیون برای تایید دوم</button>
      </form>`],,
    ['club', card('قواعد باشگاه مشتریان و کش‌بک', 'مقدارهای جاری باشگاه دوسر سود', `
      <div class="grid grid--3">
        ${statCard('کسب امتیاز', '۱ امتیاز', 'به ازای هر ۱۰۰ هزار تومان خرید')}
        ${statCard('ارزش هر امتیاز', toman(1000), 'استفاده تا ۲۰٪ مبلغ سفارش')}
        ${statCard('سقف موجودی و اعتبار', fa(5000) + ' امتیاز', 'اعتبار امتیاز: ۱۲ ماه')}
      </div>
      <p class="muted mt" style="line-height:1.95">کش‌بک ۲٪ مبلغ خرید است با سقف ۵۰۰ هزار تومان در هر سفارش و به کیف پول خریدار برمی‌گردد. ویرایش کامل قواعد، سطح‌ها و ماموریت‌ها در بخش مدیریت باشگاه انجام می‌شود.</p>
      <div class="row mt">${abtn('رفتن به مدیریت باشگاه', 'admin/club/')}</div>`)],
    ['support', `<div class="grid grid--2" style="align-items:start">
      ${card('قواعد پشتیبانی', 'پشتیبانی شبانه‌روزی، همه‌ی روزهای هفته', `
        <form data-demo-form data-toast="قواعد پشتیبانی در نسخه‌ی بررسی طراحی نمونه ذخیره شد.">
          ${formGrid(field('مهلت اولین پاسخ تیکت', sel(['۱ ساعت', '۴ ساعت', '۱۲ ساعت'])) +
            field('مهلت اولین پاسخ چت', sel(['۲ دقیقه', '۵ دقیقه', '۱۵ دقیقه'])))}
          ${field('سقف جبران کارشناس پشتیبانی (تومان)', inp('', '۵۰۰۰۰۰'))}
          <button class="btn btn--navy" type="submit">ذخیره‌ی قواعد پشتیبانی</button>
        </form>`)}
      ${card('قالب پیام‌های سیستمی', 'متن پیامک، ایمیل و اعلان هر رویداد این‌جا ویرایش می‌شود و پیش‌نمایش آن پیش از فعال‌سازی دیده می‌شود', `
        ${acc([
          ['ثبت سفارش', 'سلام {نام} عزیز، سفارش {شماره‌ی سفارش} شما با مبلغ {مبلغ} ثبت شد. وضعیت سفارش را در حساب کاربری‌تان ببینید.'],
          ['ارسال و کد رهگیری', 'سفارش {شماره‌ی سفارش} شما ارسال شد. کد رهگیری: {کد رهگیری}. تحویل پیش‌بینی‌شده: {تاریخ تحویل}.'],
          ['مرجوعی و بازگشت پول', 'درخواست مرجوعی شما تایید شد و مبلغ {مبلغ} تا ۷ روز کاری به همان مسیر پرداخت برمی‌گردد.'],
          ['تسویه‌ی فروشنده', 'تسویه‌ی دوره‌ی {بازه‌ی تسویه} به مبلغ {مبلغ} به شبای شما نشست. ریز تسویه در پنل فروشنده است.'],
        ])}`)}
    </div>`],
  ])}
  ${card('یکپارچه‌سازی‌ها و اتصال‌ها', 'کلیدهای دسترسی پوشیده دیده می‌شوند و فقط نقش فناوری به آن‌ها دسترسی دارد',
    tbl(['سرویس', 'کاربرد', 'وضعیت اتصال', ''],
      [['درگاه پرداخت', 'پرداخت نقدی خریداران', 'متصل'], ['بانک تجارت و بانک مهر', 'خرید اقساطی', 'متصل'],
       ['دیجی‌پی و تارا', 'خرید اقساطی', 'متصل'], ['سرویس پیامک', 'کد ورود و اطلاع‌رسانی', 'متصل'],
       ['شرکت‌های حمل و پیک', 'ارسال و رهگیری مرسوله', 'متصل'], ['نقشه و نشانی', 'ثبت نشانی و پین روی نقشه', 'متصل']]
      .map(([name, use, status]) => `<tr>${td(`<strong style="color:var(--navy)">${name}</strong>`)}
        ${td(use)}${td(badge(status, 'ok'))}
        ${td(tbtn('تنظیمات فنی', 'تنظیمات فنی یکپارچه‌سازی در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}`;
  return P('admin/settings/', 'تنظیمات و قواعد پلتفرم', body);
}

/* ===== ۳۲. امنیت و لاگ و ممیزی ===== */
function security() {
  const body = `
  ${intro('ورود به پنل با رمز عبور قوی و احراز هویت دومرحله‌ای انجام می‌شود و برای هیچ حساب داخلی قابل خاموش کردن نیست. هر اقدام مدیر در لاگ فعالیت و رویدادهای حساس در لاگ امنیتی ثبت می‌شود و لاگ قابل حذف و ویرایش نیست.')}
  <div class="grid grid--4 mb">
    ${statCard('ورودهای موفق امروز (نمونه)', fa(46), 'همه با احراز هویت دومرحله‌ای')}
    ${statCard('تلاش ناموفق ورود', fa(3), 'حساب پس از تلاش پیاپی موقت قفل می‌شود')}
    ${statCard('مشاهده‌ی اطلاعات حساس', fa(8) + ' مورد', 'همه با دلیل کاری در لاگ ثبت شده‌اند')}
    ${statCard('هشدار رفتار مشکوک', fa(1), 'ورود از دستگاه ناشناس، در حال بررسی')}
  </div>
  <div class="grid grid--2" style="align-items:start">
    ${card('لاگ فعالیت مدیران', 'چه کسی، چه زمانی، روی چه چیزی و چه تغییری داد',
      LOGS.map(([time, text, kind]) => logLine(time, text, kind)).join('') +
      `<div class="row mt">${tbtn('خروجی لاگ با فیلتر فعلی', 'خروجی لاگ در نسخه‌ی بررسی طراحی نمونه است.')}</div>`)}
    <div>
      ${card('لاگ امنیتی', 'برای ناظر ریسک و انطباق قابل مشاهده است', `
        ${logLine('۱۲ آذر، ۰۸:۵۷', 'ورود مدیر ارشد سامانه با احراز هویت دومرحله‌ای.', ['ورود', 'ok'])}
        ${logLine('۱۲ آذر، ۰۷:۴۱', 'سه تلاش ناموفق ورود برای یک حساب داخلی؛ حساب موقت قفل و به مدیر ارشد اطلاع داده شد.', ['تلاش ناموفق', 'warn'])}
        ${logLine('۱۱ آذر، ۲۲:۱۸', 'تغییر نقش یک همکار توسط مدیر ارشد؛ به ناظر ریسک و انطباق اطلاع داده شد.', ['تغییر نقش', 'warn'])}
        ${logLine('۱۱ آذر، ۱۹:۰۲', 'خروجی گرفتن از فهرست کاربران توسط تحلیل‌گر داده، بدون اطلاعات شخصی.', ['خروجی داده', 'info'])}
        ${logLine('۱۱ آذر، ۱۶:۴۴', 'تغییر شبای یک فروشنده با احراز دوباره و مکث امنیتی پیش از اولین تسویه.', ['تغییر شبا', 'warn'])}`)}
      ${card('قواعد امنیت پنل', '', `
        ${sw('احراز هویت دومرحله‌ای برای همه‌ی حساب‌های داخلی', 'برنامه‌ی احراز هویت، بدون امکان خاموش کردن.', true)}
        ${sw('بستن نشست پس از بی‌تحرکی', 'نشست مدیر پس از مدت تعریف‌شده خودکار بسته می‌شود.', true)}
        ${sw('هشدار ورود از دستگاه یا کشور ناشناس', 'مدیر ارشد می‌تواند دسترسی مشکوک را همان لحظه ببندد.', true)}
        ${sw('محدود کردن ورود به نشانی‌های اینترنتی سازمان', 'فقط مدیر ارشد این محدودیت را تنظیم می‌کند.', false)}`)}
    </div>
  </div>
  ${card('ممیزی دسترسی به داده‌ی شخصی', 'دسترسی بر اساس نیاز کاری هر نقش است و گزارش دوره‌ای آن برای ناظر ریسک و انطباق صادر می‌شود',
    tbl(['نقش', 'دسترسی به داده‌ی شخصی', 'مشاهده‌ی حساس این ماه', 'آخرین بازبینی'],
      [['مدیر تجربه‌ی مشتری', 'مشخصات و سفارش مشتری برای رسیدگی', fa(42) + ' مورد', '۱ آذر ۱۴۰۵'],
       ['کارشناس پشتیبانی', 'مشخصات پایه و سفارش، بدون کد ملی کامل', fa(118) + ' مورد', '۱ آذر ۱۴۰۵'],
       ['مدیر مالی', 'اطلاعات تسویه و شبای پوشیده‌ی فروشندگان', fa(26) + ' مورد', '۱ آذر ۱۴۰۵'],
       ['تحلیل‌گر داده', 'بدون مشاهده‌ی اطلاعات شخصی کاربران', 'ندارد', '۱ آذر ۱۴۰۵'],
       ['ناظر ریسک و انطباق', 'مشاهده‌ی گسترده و فقط‌خواندنی برای ممیزی', fa(9) + ' مورد', '۱ آذر ۱۴۰۵']]
      .map(([role, access, n, review]) => `<tr>${td(`<strong style="color:var(--navy)">${role}</strong>`)}
        ${td(access)}${td(n)}${td(review)}</tr>`)), 'wide')}`;
  return P('admin/security/', 'امنیت و لاگ و ممیزی', body);
}

/* ===== ۳۳. ارسال پیام گروهی ===== */
function broadcast() {
  const history = [
    ['کمپین یلدای خانه‌ی تازه', 'پیامک و اعلان', 'خریداران تهران و اصفهان', '۱۲ آذر ۱۴۰۵', 'زمان‌بندی‌شده'],
    ['یادآوری امتیاز نزدیک انقضا', 'پیامک', 'اعضای باشگاه با امتیاز نزدیک انقضا', '۱۰ آذر ۱۴۰۵', 'ارسال شد'],
    ['راهنمای خرید اقساطی بدون فشار', 'ایمیل', 'تازه‌واردهای آذر', '۸ آذر ۱۴۰۵', 'ارسال شد'],
    ['اطلاع‌رسانی تغییر جدول کمیسیون', 'اعلان پنل فروشنده', 'همه‌ی فروشندگان فعال', '۵ آذر ۱۴۰۵', 'ارسال شد'],
  ];
  const body = `
  ${intro('پیام گروهی به خریداران و فروشندگان با پیامک، ایمیل، اعلان داخل حساب و پوش نوتیفیکیشن ارسال می‌شود. پیام بازاریابی فقط به کاربرانی می‌رسد که رضایت داده‌اند و لغو اشتراک در هر پیام هست.')}
  <div class="grid grid--2" style="align-items:start">
    ${card('ساختن پیام گروهی تازه', 'مخاطب را بر اساس شهر، سابقه‌ی خرید، سطح باشگاه و دسته‌ی مورد علاقه انتخاب کنید', `
      <form data-demo-form data-toast="پیام گروهی نمونه برای تایید مدیر بازاریابی ثبت شد.">
        ${formGrid(field('کانال ارسال', sel(['پیامک', 'ایمیل', 'اعلان داخل حساب', 'پوش نوتیفیکیشن', 'پیامک و اعلان با هم'])) +
          field('مخاطبان', sel(['خریداران تهران و اصفهان', 'تازه‌واردهای این ماه', 'سطح طلایی باشگاه', 'خریداران جهیزیه', 'همه‌ی فروشندگان فعال'])))}
        ${field('عنوان پیام', inp('مثلاً: کمپین یلدای خانه‌ی تازه شروع شد'))}
        ${field('متن پیام', area('سلام {نام} عزیز، ... لینک لغو اشتراک در پایان پیام بازاریابی خودکار اضافه می‌شود.'), 'متغیرهای پیام: نام، شماره‌ی سفارش و مبلغ.')}
        ${formGrid(field('زمان ارسال', sel(['همین حالا، پس از تایید مدیر', 'زمان‌بندی برای بعد'])) +
          field('سقف ارسال برای هر کاربر', sel(['یک پیام در این کمپین', 'دو پیام در هفته'])))}
        <div class="alert alert--info mb">${icon('info')}<span>پیش‌نمایش پیام و تعداد مخاطبان پیش از ارسال نشان داده می‌شود و متن و مخاطب را مدیر بازاریابی تایید می‌کند.</span></div>
        <button class="btn btn--primary" type="submit">پیش‌نمایش و ارسال برای تایید</button>
      </form>`)}
    <div>
      ${card('پیش‌نمایش پیام نمونه', 'همان‌طور که خریدار آن را می‌بیند', `
        <div style="background:var(--canvas);border:1px solid var(--line);border-radius:var(--r-m);padding:20px">
          <p class="bubble" style="max-width:100%">سلام سارا محمدی عزیز، کمپین یلدای خانه‌ی تازه در دوسر سود شروع شد. جهیزیه‌تان را از چند فروشنده بچینید و اگر خواستید قسطی بخرید. ارسال خریدهای بالای ۵ میلیون تومان رایگان است.</p>
          <p class="small muted mt-s">دوسر سود · لغو اشتراک پیام‌های بازاریابی</p>
        </div>
        <div class="grid grid--2 mt">
          ${statCard('مخاطبان این پیام (نمونه)', fa(8420) + ' نفر', 'با رضایت پیام بازاریابی')}
          ${statCard('هزینه‌ی برآوردی ارسال', toman(1263000), 'پیامک و اعلان با هم')}
        </div>`)}
      ${card('قواعد ارسال گروهی', '', `
        ${sw('فقط مخاطبان دارای رضایت پیام بازاریابی', 'لغو اشتراک همان لحظه در همه‌ی کانال‌ها اعمال می‌شود.', true)}
        ${sw('تایید مدیر پیش از ارسال', 'متن، مخاطب و زمان ارسال بررسی می‌شود.', true)}
        ${sw('سقف پیام برای هر کاربر', 'حداکثر دو پیام بازاریابی در هفته برای هر خریدار.', true)}`)}
    </div>
  </div>
  ${card('تاریخچه‌ی پیام‌های گروهی', 'اثر هر پیام در گزارش بازاریابی دیده می‌شود',
    tbl(['پیام', 'کانال', 'مخاطبان', 'تاریخ', 'وضعیت', ''],
      history.map(([title, channel, audience, date, status]) => `<tr>
        ${td(`<strong style="color:var(--navy)">${title}</strong>`)}${td(channel)}${td(audience)}${td(date)}
        ${td(badge(status, status === 'ارسال شد' ? 'ok' : 'warn'))}
        ${td(tbtn('گزارش اثر', 'گزارش اثر پیام گروهی در نسخه‌ی بررسی طراحی نمونه است.'))}</tr>`)))}`;
  return P('admin/broadcast/', 'ارسال پیام گروهی', body);
}

export default {
  'admin/login/': login,
  'admin/': dashboard,
  'admin/users/': users,
  'admin/user/': userDetail,
  'admin/roles/': roles,
  'admin/sellers/': sellers,
  'admin/seller/': sellerDetail,
  'admin/seller-performance/': sellerPerformance,
  'admin/products/': products,
  'admin/categories/': categories,
  'admin/brands/': brands,
  'admin/attributes/': attributes,
  'admin/orders/': orders,
  'admin/order/': orderDetail,
  'admin/returns/': returns,
  'admin/finance/': finance,
  'admin/content/': content,
  'admin/banners/': banners,
  'admin/blog/': blog,
  'admin/marketing/': marketing,
  'admin/discount-codes/': discountCodes,
  'admin/campaigns/': campaigns,
  'admin/gift-cards/': giftCards,
  'admin/club/': club,
  'admin/instalments/': instalments,
  'admin/support/': support,
  'admin/complaints/': complaints,
  'admin/chat/': chat,
  'admin/social/': social,
  'admin/reports/': reports,
  'admin/settings/': settings,
  'admin/security/': security,
  'admin/broadcast/': broadcast,
};
