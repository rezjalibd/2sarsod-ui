// قالب‌های مشترک UI دوسر سود: هدر، فوتر، سایدبارها و کامپوننت‌ها
import { CATS, SELLERS, PRODUCTS, fa, toman, sellerById } from './data.mjs';

let R = ''; // پیشوند مسیر نسبی تا ریشه‌ی پروژه، برای هر صفحه تنظیم می‌شود
export const setRoot = r => { R = r; };
export const root = () => R;
// شماره‌ی نسخه‌ی دارایی‌ها: هر بار CSS یا JS عوض شد این را بالا ببر تا کش مرورگرها نسخه‌ی تازه بگیرند
export const ASSET_V = '13';
export const url = p => R + p.replace(/^\//, '');
export const img = name => R + 'assets/img/' + name;

const ICONS = {
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  cart:'<path d="M3 4h2l2.2 11h10.6L20 7H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>',
  heart:'<path d="M12 20s-7-4.3-9.3-9A5.2 5.2 0 0112 6a5.2 5.2 0 019.3 5C19 15.7 12 20 12 20z"/>',
  bell:'<path d="M6 16v-5a6 6 0 0112 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 004 0"/>',
  home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
  truck:'<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  chev:'<path d="M6 9l6 6 6-6"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  tag:'<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.5" r="1.6"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 15h.01"/>',
  ticket:'<path d="M4 8a2 2 0 012-2h12a2 2 0 012 2v2a2.5 2.5 0 000 5v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1a2.5 2.5 0 000-5z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
  msg:'<path d="M4 5h16v11H9l-5 4z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  pin:'<path d="M12 21s-6.5-5.5-6.5-10.5a6.5 6.5 0 0113 0C18.5 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.4"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  out:'<path d="M9 21H6a2 2 0 01-2-2V5a2 2 0 012-2h3M16 17l5-5-5-5M21 12H9"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  edit:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 00-3-3L5 17z"/><path d="M13.5 6.5l3 3"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  download:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  upload:'<path d="M12 15V4M7 8l5-5 5 5M4 20h16"/>',
  print:'<path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 13h10v7H7z"/>',
  cal:'<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  card:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18"/>',
  gift:'<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M12 10v10M4 14h16M12 10a3 3 0 113-3c0 2-3 3-3 3zm0 0a3 3 0 10-3-3c0 2 3 3 3 3z"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M3 20c1-3.5 3.5-5 6-5s5 1.5 6 5M16 5.5a3.5 3.5 0 010 6.5M21 20c-.7-2.8-2.3-4.4-4.5-4.9"/>',
  file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',
  alert:'<path d="M12 4L2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  scale:'<path d="M12 4v16M6 20h12M12 6H5m7 0h7M5 6l-2.5 6a3.5 3.5 0 007 0L7 6M19 6l-2.5 6a3.5 3.5 0 007 0L21 6"/>',
  refresh:'<path d="M20 12a8 8 0 11-2.3-5.6M20 3v4h-4"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  book:'<path d="M5 4h13a1 1 0 011 1v15H6a1 1 0 01-1-1z"/><path d="M5 16a1 1 0 011-1h13"/>',
  briefcase:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 016 0v2M3 13h18"/>',
  back:'<path d="M9 5l7 7-7 7"/>',
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>',
  whatsapp:'<path d="M12 3.5a8.5 8.5 0 00-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1012 3.5z"/><path d="M9 8.5c.3 3.2 3.3 6.2 6.5 6.5l1-2-2.5-1-1 .8a6.6 6.6 0 01-2.3-2.3l.8-1-1-2.5z"/>',
  xlogo:'<path d="M4 4l16 16M20 4L4 20"/>',
  youtube:'<rect x="2.5" y="6" width="19" height="12.5" rx="3.5"/><path d="M10.5 9.8l4.5 2.5-4.5 2.5z"/>',
  aparat:'<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8l5 3.2-5 3.2z"/>',
  eitaa:'<path d="M12 3.5l7 7-7 10-7-10z"/><path d="M5 10.5h14M12 3.5v17"/>',
  bale:'<path d="M5 5.5h14v10H12l-4.5 4v-4H5z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
  rubika:'<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8 15.5V8.5h3.2a2.6 2.6 0 010 5.2H8m4.6-.2l3 2"/>',
};
export const icon = (name, cls='') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||''}</svg>`;


/* شبکه‌های اجتماعی نهایی دوسر سود (۱۴۰۵-۱۰-۰۲): دو صفحه‌ی اینستاگرام، واتساپ فقط پاسخگو و بدون شماره */
export const SOCIALS = [
  ['instagram','اینستاگرام خریداران','https://instagram.com/2sarsod_shop','@2sarsod_shop'],
  ['instagram','اینستاگرام فروشندگان','https://instagram.com/2sarsod_seller','@2sarsod_seller'],
  ['whatsapp','واتساپ (فقط پاسخگو)','','@2sarsod'],
  ['eitaa','ایتا','https://eitaa.com/dosarsod','@dosarsod'],
  ['rubika','روبیکا','https://rubika.ir/dosarsod','@dosarsod'],
  ['bale','بله','https://ble.ir/dosarsod','@dosarsod'],
  ['xlogo','ایکس','https://x.com/2sarsod','@2sarsod'],
  ['youtube','یوتیوب','https://youtube.com/@2sarsod','@2sarsod'],
  ['aparat','آپارات','https://aparat.com/2Sarsod','@2Sarsod'],
];
export const socialLinks = (cls='') => `<nav class="socials ${cls}" aria-label="شبکه‌های اجتماعی دوسر سود">${SOCIALS.map(([ic,name,href,handle])=> {
  const inner = `<span class="social__ic">${icon(ic)}</span><span class="social__text"><span class="social__name">${name}</span><span class="social__handle lat" dir="ltr">${handle}</span></span>`;
  return href
    ? `<a class="social" href="${href}" target="_blank" rel="noopener" aria-label="${name} دوسر سود، ${handle}">${inner}</a>`
    : `<span class="social" aria-label="${name} دوسر سود، ${handle}">${inner}</span>`;
}).join('')}</nav>`;

/* سوت نقره: متن ثابت و یکدست در باشگاه، کیف پول و صفحه‌ی سوت نقره */
export const SILVER = {
  earn: 'با هر خرید، هر فروش، دعوت از یک کاربر تازه و هر ورود به حساب، ۱ سوت نقره می‌گیرید.',
  rate: 'هر ۱٬۰۰۰ سوت، ۱ گرم نقره است.',
  card: 'سوت‌های جمع‌شده به کارت نقره‌ی یک‌گرمی تبدیل می‌شود و در کیف پول نقره‌ی شما می‌نشیند.',
  wallet: 'در کیف پول نقره، کارت‌های نقره‌تان را نگه می‌دارید و می‌بینید و مدیریت می‌کنید.',
  pickup: 'کارت نقره را می‌توانید از نمایندگی‌های معرفی‌شده، فیزیکی تحویل بگیرید.',
  sell: 'می‌توانید نقره‌تان را به خود پلتفرم بفروشید تا مبلغش در کیف پولتان بنشیند.',
  fee: 'کارمزد فروش نقره ۱۰٪ است اگر ارزش آن در کیف پولتان بماند و ۱۵٪ است اگر آن را نقد بگیرید.',
};
export const silverBlock = (cls='') => `<div class="silver-block ${cls}">
  <p>${SILVER.earn} ${SILVER.rate}</p>
  <p>${SILVER.card} ${SILVER.wallet}</p>
  <p>${SILVER.pickup} ${SILVER.sell} ${SILVER.fee}</p>
</div>`;

export const stars = r => {
  const full = Math.round(r);
  return `<span class="stars" aria-label="امتیاز ${fa(r)} از ۵">${'★'.repeat(full)}<span class="off">${'★'.repeat(5-full)}</span></span>`;
};
export const motif = light => `<span class="motif" aria-hidden="true"><i class="hx"></i><i class="ln"></i><i class="rg"></i></span>`;
export const eyebrow = (t, light=false) => `<p class="eyebrow${light?' eyebrow--light':''}">${motif()}${t}</p>`;

export function head(title, desc='', extraCss='') {
  // فایل‌های استایل گروهی موبایل در همه‌ی صفحه‌ها (پنل‌ها هم) لینک می‌شوند و آخر از همه می‌آیند
  // تا مالک هر گروه بتواند روی قاب مشترک سوار شود. محتوایشان فقط داخل مدیای موبایل است.
  const groupCss = ['mobile-buyer','mobile-account','mobile-seller','mobile-admin']
    .map(n => `\n<link rel="stylesheet" href="${R}assets/css/${n}.css?v=${ASSET_V}">`).join('');
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0F213A">
<title>${title} | دوسر سود</title>
<meta name="description" content="${desc || 'دوسر سود: بازار آنلاین کالای خانه و جهیزیه، از چند فروشنده، با امکان خرید اقساطی.'}">
<link rel="icon" href="${R}assets/logo/2sarsoud-logo.svg">
<link rel="stylesheet" href="${R}assets/css/main.css?v=${ASSET_V}">${extraCss.replaceAll('?v=3', `?v=${ASSET_V}`).replaceAll('?v=4', `?v=${ASSET_V}`)}${groupCss}
</head>`;
}

const NAV = [
  ['jahizieh/','جهیزیه','nav__hl'],['category/','لوازم خانگی بزرگ'],['category/','مبلمان'],
  ['category/','آشپزخانه'],['category/','فرش'],['category/','کالای خواب'],['category/','روشنایی'],
  ['offers/','پیشنهادهای شگفت‌انگیز','nav__quick'],['instalments/','خرید اقساطی','nav__quick'],['aris/','آریس','nav__quick'],
];

export function header(active='', { mheader = true } = {}) {
  const megaCats = CATS.map((c,i)=>`<a href="${url('category/')}" data-mega="${c.slug}" class="${i===0?'on':''}"><img src="${img(c.img)}" alt="" loading="lazy">${c.name}<span class="mega__chev" aria-hidden="true">‹</span></a>`).join('');
  const megaPanels = CATS.map((c,i)=>`
    <div class="mega__panel" data-mega-panel="${c.slug}" ${i?'hidden':''}>
      <div class="mega__panel-head"><h3>${c.name}</h3><a href="${url('category/')}">مشاهده‌ی همه</a></div>
      <div class="mega__links">${c.subs.map(sub=>`<a href="${url('category/')}">${sub}</a>`).join('')}</div>
      <div class="mega__quick">
        <a class="chip" href="${url('offers/')}">پیشنهادهای شگفت‌انگیز</a>
        <a class="chip" href="${url('discounts/')}">تخفیف‌دارها</a>
        <a class="chip" href="${url('bestsellers/')}">پرفروش‌ها</a>
        <a class="chip" href="${url('new/')}">تازه‌ها</a>
      </div>
    </div>`).join('');
  const mobileCats = CATS.map(c=>`
    <div class="mcat">
      <button class="mcat__btn" type="button" data-mcat aria-expanded="false">
        <img src="${img(c.img)}" alt="" loading="lazy">${c.name}
        <svg class="ic chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>
      <div class="mcat__subs">${c.subs.map(sub=>`<a href="${url('category/')}">${sub}</a>`).join('')}
        <a href="${url('category/')}">همه‌ی ${c.name}</a></div>
    </div>`).join('');
  return `
<a class="skip" href="#main">رفتن به محتوای اصلی</a>
<div class="topbar"><div class="wrap topbar__in">
  <span>ارسال رایگان برای خریدهای بالای ۵ میلیون تومان</span><span class="dot" aria-hidden="true"></span>
  <span>پشتیبانی شبانه‌روزی، همه‌ی روزهای هفته</span><span class="dot hide-sm" aria-hidden="true"></span>
  <span class="hide-sm">ارسال در تهران و اصفهان</span>
</div></div>
<header class="header">
  <div class="wrap header__in">
    <button class="icon-btn burger-btn" type="button" data-open-menu aria-label="منوی دسته‌بندی‌ها" aria-expanded="false">${icon('menu')}</button>
    <a class="brand" href="${R || './'}" aria-label="دوسر سود، صفحه‌ی اصلی">
      <img src="${R}assets/logo/2sarsoud-logo.svg" alt="" width="92" height="35">
      <span class="brand__name">دوسر سود</span>
    </a>
    <div class="search" role="search">
      ${icon('search')}
      <input id="q" type="search" placeholder="جست‌وجو در کالاهای خانه" aria-label="جست‌وجو" autocomplete="off">
      <div class="suggest" id="suggest" role="listbox" aria-label="پیشنهادهای جست‌وجو"></div>
    </div>
    <div class="header__actions">
      <a class="icon-btn bell-btn" href="${url('account/notifications/')}" aria-label="اعلان‌ها">${icon('bell')}</a>
      <a class="btn btn--line login-btn" href="${url('login/')}">ورود | ثبت‌نام</a>
      <a class="icon-btn login-ic" href="${url('login/')}" aria-label="ورود یا ثبت‌نام">${icon('user')}</a>
      <button class="cart" type="button" data-open-cart aria-label="سبد خرید">
        ${icon('cart')}<span class="cart__n" data-cart-count>۳</span>
      </button>
    </div>
  </div>
  <nav class="nav" aria-label="دسته‌بندی‌ها"><div class="wrap nav__in">
    <a class="nav__all" href="${url('category/')}" data-mega-btn aria-expanded="false" aria-haspopup="true">${icon('menu')}همه‌ی دسته‌ها</a>
    ${NAV.map(([p,t,c])=>`<a href="${url(p)}" class="${c||''}">${t}</a>`).join('')}
    <a class="nav__sell" href="${url('sell/')}" style="margin-right:auto;font-weight:700;color:var(--navy)">فروشنده شوید</a>
  </div></nav>
  <div class="mega" id="mega"><div class="wrap mega__in">
    <div class="mega__cats">${megaCats}</div>
    <div>${megaPanels}</div>
    <div class="mega__feature">
      <img src="${img('hero.webp')}" alt="" loading="lazy">
      <span class="badge">جهیزیه</span>
      <strong>جهیزیه‌تان را یک‌جا بچینید</strong>
      <p>چک‌لیست جهیزیه را کامل کنید و هر کالا را از چند فروشنده، نقدی یا قسطی بخرید.</p>
      <a href="${url('jahizieh/')}">دیدن چک‌لیست جهیزیه</a>
    </div>
  </div></div>
</header>
${mheader ? `<header class="mheader">
  <a class="mheader__brand" href="${R || './'}" aria-label="دوسر سود، صفحه‌ی اصلی">
    <img src="${R}assets/logo/2sarsoud-logo.svg" alt="" width="54" height="21">
  </a>
  <button class="mheader__search" type="button" data-open-search aria-haspopup="dialog">
    ${icon('search')}<span>جستجو در دوسر سود</span>
  </button>
  <a class="mheader__bell" href="${url('account/notifications/')}" aria-label="اعلان‌ها، ۳ اعلان تازه">
    ${icon('bell')}<span class="mheader__n" aria-hidden="true">۳</span>
  </a>
</header>` : ''}
<aside class="mdrawer" id="mobile-menu" aria-label="منوی دسته‌بندی‌ها" aria-hidden="true">
  <div class="mdrawer__head">
    <img src="${R}assets/logo/2sarsoud-logo.svg" alt="">
    <strong>دوسر سود</strong>
    <button class="icon-btn" type="button" data-close aria-label="بستن منو">${icon('x')}</button>
  </div>
  <div class="mdrawer__body">
    <a class="btn btn--navy btn--block" href="${url('login/')}" style="margin-bottom:14px">ورود | ثبت‌نام</a>
    <div class="mdrawer__quick">
      <a href="${url('cart/')}">${icon('cart')}سبد خرید</a>
      <a href="${url('account/')}">${icon('user')}حساب من</a>
      <a href="${url('track-order/')}">${icon('box')}پیگیری سفارش</a>
    </div>
    <p class="mdrawer__title">دسته‌بندی‌ها</p>
    ${mobileCats}
    <nav class="mdrawer__links" aria-label="پیوندهای سریع">
      <a class="hl" href="${url('jahizieh/')}">${icon('check')}چک‌لیست جهیزیه</a>
      <a href="${url('offers/')}">${icon('tag')}پیشنهادهای شگفت‌انگیز</a>
      <a href="${url('instalments/')}">${icon('card')}خرید اقساطی</a>
      <a href="${url('aris/')}">${icon('eye')}آریس؛ دیدن فرش در خانه</a>
      <a href="${url('sell/')}">${icon('shop')}فروشنده شوید</a>
      <a href="${url('ui-index/')}">${icon('grid')}فهرست همه‌ی صفحه‌ها</a>
    </nav>
  </div>
</aside>`;
}

/* ناوبری پایین پنج‌تایی سایت خریدار و حساب؛ فقط موبایل دیده می‌شود.
   مقصد جاری با JS بر اساس مسیر صفحه فعال می‌شود (data-mnav). */
export function bottomNav() {
  return `
<nav class="mnav" data-mnav aria-label="ناوبری اصلی">
  <a href="${R || './'}" data-mnav-item="home">${icon('home')}<span>خانه</span></a>
  <a href="${url('category/')}" data-mnav-item="category">${icon('grid')}<span>دسته‌بندی</span></a>
  <button type="button" data-mnav-item="search" data-open-search aria-haspopup="dialog">${icon('search')}<span>جست‌وجو</span></button>
  <a href="${url('cart/')}" data-mnav-item="cart"><span class="mnav__ic">${icon('cart')}<span class="mnav__n" data-cart-count>۳</span></span><span>سبد</span></a>
  <a href="${url('account/')}" data-mnav-item="account">${icon('user')}<span>حساب من</span></a>
</nav>`;
}

export function footer({ mfooter = true } = {}) {
  return `
<footer class="footer">
  <div class="wrap footer__top">
    <div class="footer__brand">
      <img src="${R}assets/logo/2sarsoud-logo-white.svg" alt="دوسر سود" width="120" height="45" loading="lazy">
      <p>بازار آنلاین کالای خانه و جهیزیه، از چند فروشنده، با امکان خرید اقساطی.</p>
      <ul class="footer__contact">
        <li>نشانی: تهران، زعفرانیه، مقدس اردبیلی، نبش خیابان کردوانی، پلاک ۳۷، واحد ۴ · کد پستی ۱۹۸۶۹۳۳۹۱۴</li>
        <li>تلفن‌ها: <a class="link" dir="ltr" href="tel:+982122407790">۰۲۱-۲۲۴۰۷۷۹۰</a> · <a class="link" dir="ltr" href="tel:+982182802980">۰۲۱-۸۲۸۰۲۹۸۰</a> · <a class="link" dir="ltr" href="tel:+982182802981">۰۲۱-۸۲۸۰۲۹۸۱</a> · <a class="link" dir="ltr" href="tel:+982182802982">۰۲۱-۸۲۸۰۲۹۸۲</a> · <a class="link" dir="ltr" href="tel:+982182802983">۰۲۱-۸۲۸۰۲۹۸۳</a> · <a class="link" dir="ltr" href="tel:+982182802984">۰۲۱-۸۲۸۰۲۹۸۴</a></li>
        <li>ایمیل: <a href="mailto:info@2sarsod.com" dir="ltr" class="lat">info@2sarsod.com</a></li>
      </ul>
    </div>
    <nav class="footer__col" aria-label="خرید"><h3>خرید</h3>
      <a href="${url('buying-guide/')}">راهنمای خرید</a>
      <a href="${url('instalments/')}">راهنمای خرید اقساطی</a>
      <a href="${url('shipping/')}">ارسال و تحویل</a>
      <a href="${url('returns/')}">شرایط بازگشت کالا</a>
      <a href="${url('faq/')}">پرسش‌های پرتکرار</a>
      <a href="${url('track-order/')}">پیگیری سفارش</a>
    </nav>
    <nav class="footer__col" aria-label="قوانین"><h3>قوانین</h3>
      <a href="${url('terms-buyer/')}">قوانین خرید</a>
      <a href="${url('privacy/')}">حریم خصوصی</a>
      <a href="${url('terms-seller/')}">قوانین فروشندگان</a>
      <a href="${url('pricing/')}">شیوه‌ی قیمت‌گذاری</a>
      <a href="${url('licenses/')}">نمادها و مجوزها</a>
    </nav>
    <nav class="footer__col" aria-label="دوسر سود"><h3>دوسر سود</h3>
      <a href="${url('about/')}">درباره‌ی ما</a>
      <a href="${url('contact/')}">تماس با ما</a>
      <a href="${url('sell/')}">فروشنده شوید</a>
      <a href="${url('blog/')}">مجله‌ی دوسر سود</a>
      <a href="${url('jobs/')}">فرصت‌های شغلی</a>
      <a href="${url('sitemap/')}">نقشه‌ی سایت</a>
      <a href="${url('ui-index/')}">فهرست همه‌ی صفحه‌ها</a>
    </nav>
    <div class="footer__seals">
      <div class="seal">جای نماد اعتماد الکترونیکی</div>
      <div class="seal">جای نشان اتحادیه‌ی کسب‌وکارهای مجازی</div>
    </div>
  </div>
  <div class="wrap footer__socials">
    <h3>شبکه‌های اجتماعی ما</h3>
    ${socialLinks('socials--footer')}
  </div>
  <div class="wrap footer__bottom">
    <p>همه‌ی حقوق برای شرکت «کسب و کار ارزش آفرینی رشد و نوآوری» محفوظ است. این نسخه برای بررسی طراحی است و داده‌های آن نمونه‌اند.</p>
    <p dir="ltr" class="lat">2sarsod.com</p>
  </div>
</footer>
${mfooter ? `<div class="mfooter">
  <a class="mfooter__support" href="tel:+982182802984">
    <span class="mfooter__support-ic">${icon('phone')}</span>
    <span><strong>پشتیبانی ۲۴ ساعته</strong><small>هر ساعت از شبانه‌روز پاسخ‌گوی شما هستیم</small></span>
    <span class="mfooter__phone" dir="rtl">۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</span>
  </a>
  <nav class="mfooter__links" aria-label="پیوندهای مهم">
    <a href="${url('shipping/')}">ارسال و تحویل</a>
    <a href="${url('returns/')}">شرایط بازگشت کالا</a>
    <a href="${url('instalments/')}">خرید اقساطی</a>
    <a href="${url('faq/')}">پرسش‌های پرتکرار</a>
    <a href="${url('terms-buyer/')}">قوانین خرید</a>
    <a href="${url('privacy/')}">حریم خصوصی</a>
    <a href="${url('about/')}">درباره‌ی ما</a>
    <a href="${url('contact/')}">تماس با ما</a>
    <a href="${url('sell/')}">فروشنده شوید</a>
    <a href="${url('track-order/')}">پیگیری سفارش</a>
  </nav>
  <h3 class="mfooter__social-title">شبکه‌های اجتماعی ما</h3>
  ${socialLinks('socials--mfooter')}
  <div class="mfooter__seals">
    <div class="mfooter__seal">جای نماد اعتماد الکترونیکی</div>
    <div class="mfooter__seal">جای نشان اتحادیه‌ی کسب‌وکارهای مجازی</div>
  </div>
  <p class="mfooter__legal">همه‌ی حقوق برای شرکت «کسب و کار ارزش آفرینی رشد و نوآوری» محفوظ است. این نسخه برای بررسی طراحی است و داده‌های آن نمونه‌اند.</p>
</div>` : ''}
${overlays()}`;
}

export function overlays() {
  const cartItems = [[PRODUCTS[10], 1], [PRODUCTS[13], 2], [PRODUCTS[19], 1]];
  const popular = ['جهیزیه', 'یخچال', 'مبل راحتی', 'فرش', 'ماشین لباسشویی', 'خرید اقساطی'];
  return `
<div class="msearch" id="msearch" role="dialog" aria-modal="true" aria-label="جست‌وجو" aria-hidden="true">
  <div class="msearch__bar">
    <button class="msearch__back" type="button" data-close-search aria-label="بازگشت">${icon('back')}</button>
    <label class="msearch__field">
      ${icon('search')}
      <input id="msearch-input" type="search" placeholder="جستجو در دوسر سود" aria-label="جست‌وجو" autocomplete="off" enterkeyhint="search">
      <button class="msearch__clear" type="button" data-msearch-clear aria-label="پاک کردن" hidden>${icon('x')}</button>
    </label>
  </div>
  <div class="msearch__body">
    <div data-msearch-home>
      <div data-msearch-recent-wrap hidden>
        <div class="msearch__head"><h2>جست‌وجوهای اخیر شما</h2>
          <button type="button" data-msearch-clear-recent>پاک کردن همه</button></div>
        <div class="msearch__chips" data-msearch-recent></div>
      </div>
      <div class="msearch__head"><h2>پرتکرارها</h2></div>
      <div class="msearch__chips">
        ${popular.map(t => `<button class="m-chip" type="button" data-search-term="${t}">${icon('chart')}${t}</button>`).join('')}
      </div>
      <p class="msearch__hint">نام کالا یا برند را بنویسید؛ پیشنهادها همان لحظه زیر دستتان می‌آیند.</p>
    </div>
    <div data-msearch-results hidden>
      <div class="msearch__head"><h2>پیشنهادها</h2></div>
      <div data-msearch-list></div>
    </div>
    <div class="msearch__empty" data-msearch-empty hidden>
      <div class="empty__art" aria-hidden="true"><span class="hx"></span><span class="rg"></span></div>
      <h2>نتیجه‌ای پیدا نشد</h2>
      <p data-msearch-empty-text>برای این جست‌وجو کالایی پیدا نشد. واژه‌ی دیگری را امتحان کنید.</p>
      <div class="msearch__chips" style="justify-content:center">
        ${popular.slice(0, 4).map(t => `<button class="m-chip" type="button" data-search-term="${t}">${t}</button>`).join('')}
      </div>
    </div>
  </div>
</div>
<div class="scrim" data-scrim></div>
<aside class="drawer" id="cart-drawer" aria-label="سبد خرید" aria-hidden="true">
  <div class="drawer__head"><strong>سبد خرید شما</strong>
    <button class="icon-btn" type="button" data-close aria-label="بستن">${icon('x')}</button></div>
  <div class="drawer__body">
    ${cartItems.map(([p, q])=>`
    <div class="row" style="align-items:flex-start;margin-bottom:18px">
      <img src="${img(p.img)}" alt="" width="76" height="68" style="border-radius:10px;object-fit:cover;background:var(--canvas)">
      <div style="flex:1;min-width:0">
        <strong style="font-size:14px;color:var(--navy);display:block;line-height:1.7">${p.name}</strong>
        <span class="small muted">${sellerById(p.offers[0].seller).name}</span>
        <div class="row row--between mt-s">
          <span class="qty"><button type="button" data-qty="-1" aria-label="کم کردن">−</button><output>${fa(q)}</output><button type="button" data-qty="1" aria-label="زیاد کردن">+</button></span>
          <strong class="num">${toman(p.price * q)}</strong>
        </div>
      </div>
    </div>`).join('')}
    <div class="alert alert--ok" style="margin-top:6px"><span>سبد شما به سقف ارسال رایگان رسیده است؛ ارسال این سفارش رایگان است.</span></div>
  </div>
  <div class="drawer__foot">
    <div class="price-line"><span>جمع کالاها</span><span>${toman(17900000)}</span></div>
    <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
    <a class="btn btn--primary btn--block mt-s" href="${url('checkout/')}">ادامه و تسویه</a>
    <a class="btn btn--line btn--block mt-s" href="${url('cart/')}">دیدن سبد خرید</a>
  </div>
</aside>

<div class="modal" id="modal-login" role="dialog" aria-modal="true" aria-label="ورود سریع">
  <div class="modal__box">
    <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
    <h2 style="font-size:22px;margin-bottom:8px">ورود به دوسر سود</h2>
    <p class="muted" style="margin-bottom:22px">شماره‌ی موبایلتان را وارد کنید تا کد ورود برایتان پیامک شود.</p>
    <form data-demo-form data-toast="کد ورود برایتان پیامک شد.">
      <div class="field"><label for="ml-phone">شماره‌ی موبایل</label>
        <input class="input" id="ml-phone" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
      <button class="btn btn--primary btn--block" type="submit">دریافت کد ورود</button>
    </form>
    <p class="small muted" style="margin-top:16px;text-align:center">ورود شما به معنای پذیرش <a class="link" href="${url('terms-buyer/')}">قوانین خرید</a> و <a class="link" href="${url('privacy/')}">حریم خصوصی</a> است.</p>
  </div>
</div>

<div class="modal" id="modal-city" role="dialog" aria-modal="true" aria-label="انتخاب شهر">
  <div class="modal__box">
    <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
    <h2 style="font-size:22px;margin-bottom:8px">شهرتان را انتخاب کنید</h2>
    <p class="muted" style="margin-bottom:20px">فعلاً در تهران و اصفهان ارسال داریم و شهرهای دیگر به‌زودی اضافه می‌شوند.</p>
    <div class="grid grid--2">
      <button class="chip on" type="button" data-city="تهران" style="justify-content:center;min-height:52px">تهران</button>
      <button class="chip" type="button" data-city="اصفهان" style="justify-content:center;min-height:52px">اصفهان</button>
    </div>
  </div>
</div>

<div class="modal" id="modal-share" role="dialog" aria-modal="true" aria-label="اشتراک‌گذاری">
  <div class="modal__box">
    <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
    <h2 style="font-size:22px;margin-bottom:18px">اشتراک‌گذاری</h2>
    <div class="field"><label for="share-link">پیوند این صفحه</label>
      <div class="input-wrap"><input class="input lat" id="share-link" value="https://2sarsod.com" readonly dir="ltr" style="text-align:left;padding-left:110px">
      <button class="btn btn--navy" type="button" data-copy style="position:absolute;left:6px;top:6px;min-height:36px;padding:0 16px">کپی</button></div></div>
  </div>
</div>

<button class="chat-fab" type="button" data-chat-btn aria-expanded="false">${icon('msg')}پشتیبانی ۲۴ ساعته</button>
<div class="chat-box" id="chat-box" aria-label="گفت‌وگوی پشتیبانی">
  <div class="chat-box__head"><strong>پشتیبانی دوسر سود</strong><span>شبانه‌روزی پاسخ‌گوی شما هستیم</span></div>
  <div class="chat-box__body" data-chat-body>
    <p class="bubble">سلام، به دوسر سود خوش آمدید. چطور می‌توانیم کمکتان کنیم؟</p>
  </div>
  <form class="chat-box__foot" data-chat-form>
    <input class="input" placeholder="پیامتان را بنویسید" aria-label="پیام">
    <button class="btn btn--navy" type="submit" aria-label="ارسال" style="min-height:44px;padding:0 16px">${icon('send')}</button>
  </form>
</div>
<button class="to-top" type="button" data-to-top aria-label="بازگشت به بالا"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
<div class="cookie" id="cookie" role="region" aria-label="حریم خصوصی">
  <p style="flex:1">برای بهتر شدن تجربه‌ی خریدتان از کوکی استفاده می‌کنیم. جزئیات در <a class="link link--light" href="${url('privacy/')}">حریم خصوصی</a> آمده است.</p>
  <button class="btn btn--white" type="button" data-cookie-ok style="min-height:42px">متوجه شدم</button>
</div>
<div class="toasts" data-toasts aria-live="polite"></div>`;
}

export function scripts(extra='') {
  return `<script src="${R}assets/js/data.js?v=${ASSET_V}"></script>
<script src="${R}assets/js/main.js?v=${ASSET_V}"></script>${extra}
</body>
</html>`;
}

/* گزینه‌های قاب موبایل: nav ناوبری پایین پنج‌تایی، mheader هدر فشرده، mfooter فوتر جمع‌وجور.
   هر سه پیش‌فرض روشن‌اند؛ تسویه و ورود با nav:false می‌آیند. جزئیات در tools/MOBILE-CONTRACT.md */
export function shell({ title, desc='', body, extraCss='', extraScripts='', nav = true, mheader = true, mfooter = true }) {
  const cls = [nav ? 'has-mnav' : '', mheader ? 'has-mheader' : ''].filter(Boolean).join(' ');
  return head(title, desc, extraCss) + `<body${cls ? ` class="${cls}"` : ''}>\n${header('', { mheader })}\n<main id="main">${body}</main>\n${footer({ mfooter })}${nav ? bottomNav() : ''}\n${scripts(extraScripts)}`;
}
export function bareShell({ title, desc='', body, extraCss='', extraScripts='' }) {
  return head(title, desc, extraCss) + `<body>\n<main id="main">${body}</main>\n<div class="toasts" data-toasts aria-live="polite"></div>\n${scripts(extraScripts)}`;
}

export const crumbs = items => `<nav class="crumbs" aria-label="مسیر صفحه">${items.map(([t,p],i)=>
  i===items.length-1 ? `<span aria-current="page">${t}</span>` : `<a href="${url(p)}">${t}</a><span class="sep">‹</span>`).join('')}</nav>`;

export function productCard(p) {
  const n = p.offers.length;
  return `<article class="pc" data-room="${p.room||''}" data-cat="${p.cat}" data-price="${p.price}" data-rating="${p.rating}" data-name="${p.name}">
    <div class="pc__img">
      <a href="${url('product/')}" aria-label="${p.name}"><img src="${img(p.img)}" alt="${p.name}" loading="lazy"></a>
      ${p.tag?`<span class="tag">${p.tag}</span>`:''}
      ${p.off?`<span class="pc__off">٪${fa(p.off)} تخفیف</span>`:''}
      <button class="pc__fav" type="button" data-fav aria-label="افزودن به علاقه‌مندی‌ها">${icon('heart')}</button>
    </div>
    <h3><a href="${url('product/')}">${p.name}</a></h3>
    <p class="pc__rate">${stars(p.rating)}<span>${fa(p.rating)} (${fa(p.reviews)} نظر)</span></p>
    <p class="pc__sellers"><span class="pips" aria-hidden="true">${'<i></i>'.repeat(Math.min(n,5))}</span>${fa(n)} فروشنده این کالا را ${n===1?'دارد':'دارند'}</p>
    ${p.old?`<p class="pc__old">${fa(p.old)}</p>`:''}
    <p class="pc__price"><small>${n>1?'از ':''}</small>${fa(p.price)} <small>تومان</small></p>
    <a class="pc__btn" href="${url('product/')}">${n>1?'مقایسه‌ی فروشنده‌ها':'دیدن کالا'}</a>
  </article>`;
}

export function recCard(p, reason) {
  const monthly = Math.round(p.price / 12 / 10000) * 10000;
  return `<article class="rec-card">
    <a class="rec-card__img" href="${url('product/')}" aria-label="${p.name}">
      <img src="${img(p.img)}" alt="${p.name}" loading="lazy">
      ${p.off ? `<span class="rec-card__off">٪${fa(p.off)}</span>` : ''}
    </a>
    <div class="rec-card__body">
      <span class="rec-card__why">${reason}</span>
      <h3><a href="${url('product/')}">${p.name}</a></h3>
      <p class="rec-card__price">${fa(p.price)} <small>تومان</small></p>
      <p class="rec-card__inst">قسطی ماهی ${fa(monthly)} تومان</p>
    </div>
  </article>`;
}
export const REC_REASONS = ['شبیه بازدید اخیر شما', 'در دسته‌ی مورد علاقه‌ی شما',
  'چون این دسته را دیدید', 'پیشنهاد بر اساس سلیقه‌ی شما'];
export const recGrid = list => `<div class="rec-grid">${list.map((p, i) =>
  recCard(p, REC_REASONS[i % REC_REASONS.length])).join('')}</div>`;

export const productGrid = list => `<div class="products">${list.map(productCard).join('')}</div>`;

export function shopCard(s) {
  return `<article class="shop-card">
    <div class="shop-card__head"><span class="avatar">${s.initial}</span>
      <div><h3><a href="${url('shop/')}">${s.name}</a></h3>
      <span class="small muted">${s.city} · از سال ${s.since}</span></div></div>
    <p class="pc__rate" style="margin:0">${stars(s.rating)}<span>${fa(s.rating)} (${fa(s.reviews)} نظر خریداران)</span></p>
    <p class="small muted">${icon('truck')} ${s.ship} · پاسخ‌گویی سریع به پرسش‌ها</p>
    <a class="btn btn--line" href="${url('shop/')}">دیدن فروشگاه</a>
  </article>`;
}
export const brandCard = b => `<a class="brand-card" href="${url('brand/')}"><strong>${b.name}</strong><span>${b.cat}</span></a>`;
export function postCard(p) {
  return `<article class="post-card">
    <a href="${url('blog/post/')}"><img src="${img(p.img)}" alt="" loading="lazy"></a>
    <div class="post-card__body">
      <span class="badge" style="align-self:flex-start">${p.cat}</span>
      <h3><a href="${url('blog/post/')}">${p.title}</a></h3>
      <p>${p.ex}</p>
      <div class="post-card__meta"><span>${p.date}</span><span>خواندن: ${p.read}</span></div>
    </div></article>`;
}
export const pager = (cur=1, total=6) => `<nav class="pager" aria-label="صفحه‌بندی">
  <a href="#" aria-label="صفحه‌ی قبل">›</a>
  ${Array.from({length:total},(_,i)=> i+1===cur?`<span class="on" aria-current="page">${fa(i+1)}</span>`:`<a href="#">${fa(i+1)}</a>`).join('')}
  <a href="#" aria-label="صفحه‌ی بعد">‹</a></nav>`;

export function filters(activeCat='') {
  return `<aside class="filters" id="filters" aria-label="فیلترها">
    <div class="row row--between"><h3>فیلترها</h3><button class="icon-btn filter-btn" type="button" data-close-filters aria-label="بستن فیلترها">${icon('x')}</button></div>
    <div class="fgroup"><strong>دسته‌بندی</strong>
      ${CATS.map(c=>`<label class="check"><input type="checkbox" data-filter-cat="${c.slug}" ${c.slug===activeCat?'checked':''}><span class="box"></span>${c.name}<span class="count">${fa(PRODUCTS.filter(p=>p.cat===c.slug).length*37+12)}</span></label>`).join('')}
    </div>
    <div class="fgroup"><strong>محدوده‌ی قیمت (تومان)</strong>
      <div class="row" style="flex-wrap:nowrap">
        <input class="input" inputmode="numeric" placeholder="از" aria-label="حداقل قیمت" data-price-min>
        <span class="muted">تا</span>
        <input class="input" inputmode="numeric" placeholder="تا" aria-label="حداکثر قیمت" data-price-max>
      </div>
      <button class="btn btn--line btn--block mt-s" type="button" data-apply-price>اعمال محدوده</button>
    </div>
    <div class="fgroup"><strong>فقط کالاهای</strong>
      <label class="check"><input type="checkbox" data-filter-flag="instalment"><span class="box"></span>قابل خرید اقساطی</label>
      <label class="check"><input type="checkbox" data-filter-flag="discount"><span class="box"></span>دارای تخفیف</label>
      <label class="check"><input type="checkbox" data-filter-flag="aris"><span class="box"></span>قابل دیدن با آریس</label>
    </div>
    <div class="fgroup"><strong>امتیاز خریداران</strong>
      <label class="check radio"><input type="radio" name="fr" value="4.5"><span class="box"></span>۴٫۵ به بالا</label>
      <label class="check radio"><input type="radio" name="fr" value="4"><span class="box"></span>۴ به بالا</label>
      <label class="check radio"><input type="radio" name="fr" value="0" checked><span class="box"></span>همه</label>
    </div>
  </aside>`;
}
export const sortBar = (count, label='کالا') => `<div class="archive__bar">
  <p class="muted">${fa(count)} ${label}</p>
  <div class="row">
    <button class="btn btn--line filter-btn" type="button" data-open-filters>${icon('filter')} فیلترها</button>
    <nav class="sort" aria-label="مرتب‌سازی"><span>مرتب‌سازی:</span>
      <a href="#" class="on" data-sort="pop">پربازدیدترین</a><a href="#" data-sort="cheap">ارزان‌ترین</a>
      <a href="#" data-sort="exp">گران‌ترین</a><a href="#" data-sort="rate">بیشترین امتیاز</a></nav>
  </div></div>`;

/* ===== sidebars and panel/app shells ===== */
const ACCOUNT_NAV = [
  ['account/','داشبورد','home'],['account/orders/','سفارش‌های من','box'],
  ['account/returns/','مرجوعی و گارانتی','refresh'],['account/addresses/','نشانی‌ها','pin'],
  ['account/favorites/','علاقه‌مندی‌ها','heart'],['account/compare/','مقایسه','scale'],
  ['account/club/','باشگاه مشتریان','star'],['account/wallet/','کیف پول','wallet'],
  ['account/gift-cards/','کارت هدیه‌های من','gift'],['account/reviews/','نظرها و پرسش‌های من','msg'],
  ['account/tickets/','تیکت و پشتیبانی','ticket'],['account/notifications/','اعلان‌ها','bell','۳'],
  ['account/profile/','پروفایل و تنظیمات','user'],['account/security/','امنیت و رمز عبور','shield'],
];
export function accountShell({ title, active, body, desc='', nav = true, mheader = true, mfooter = true }) {
  const side = `<aside class="side" aria-label="حساب کاربری">
    <div class="side__user"><span class="avatar">س</span>
      <div><strong>سارا محمدی</strong><span dir="ltr">0912 ••• 4831</span></div></div>
    ${ACCOUNT_NAV.map(([p,t,ic,n])=>`<a href="${url(p)}" class="${p===active?'on':''}">${icon(ic)}${t}${n?`<span class="n">${n}</span>`:''}</a>`).join('')}
    <a href="${url('login/')}">${icon('out')}خروج از حساب</a>
  </aside>`;
  return shell({ title, desc, nav, mheader, mfooter, body: `<section class="page"><div class="wrap">
    ${crumbs([['خانه',''],['حساب کاربری','account/'],[title]])}
    <div class="account">${side}<div>${body}</div></div>
  </div></section>` });
}

const SELLER_NAV = [
  ['','منوی فروشگاه'],
  ['seller/','داشبورد','home'],['seller/shop-profile/','پروفایل فروشگاه','shop'],
  ['seller/staff/','کارکنان و امنیت','users'],
  ['','کالا و فروش'],
  ['seller/products/','کالاها','box'],['seller/product-new/','افزودن کالا','plus'],
  ['seller/bulk-upload/','بارگذاری گروهی','upload'],['seller/pricing-stock/','قیمت، تخفیف و موجودی','tag'],
  ['seller/orders/','سفارش‌ها','cart','۵'],['seller/shipping/','ارسال و رهگیری','truck'],
  ['seller/returns/','مرجوعی و اختلاف','refresh'],
  ['','مالی و رشد'],
  ['seller/finance/','مالی و کمیسیون','wallet'],['seller/settlement/','تسویه','card'],
  ['seller/statement/','صورتحساب','file'],['seller/ads/','تبلیغات','chart'],
  ['seller/discount-codes/','کد تخفیف','ticket'],['seller/reports/','گزارش و آمار','chart'],
  ['seller/performance/','عملکرد و امتیاز','star'],
  ['','ارتباط و پشتیبانی'],
  ['seller/messages/','پیام و پرسش خریدار','msg','۴'],['seller/academy/','آموزش و آکادمی','book'],
  ['seller/support/','پشتیبانی و تیکت','ticket'],['seller/notifications/','اعلان‌ها','bell','۲'],
  ['seller/settings/','تنظیمات ارسال و مرجوعی','gear'],
];
const ADMIN_NAV = [
  ['','منوی مدیریت'],
  ['admin/','داشبورد','home'],
  ['','کاربران و فروشندگان'],
  ['admin/users/','کاربران (خریداران)','users'],['admin/sellers/','فروشندگان و صف تایید','shop','۷'],
  ['admin/seller-performance/','عملکرد فروشندگان','star'],['admin/roles/','نقش‌ها و دسترسی','shield'],
  ['','کاتالوگ و سفارش'],
  ['admin/products/','صف تایید کالا','box','۱۲'],['admin/categories/','درخت دسته‌بندی','layers'],
  ['admin/brands/','برندها','tag'],['admin/attributes/','ویژگی‌ها','grid'],
  ['admin/orders/','سفارش‌ها','cart'],['admin/returns/','مرجوعی و اختلاف','refresh'],
  ['','مالی و بازاریابی'],
  ['admin/finance/','مالی و تسویه','wallet'],['admin/instalments/','خرید قسطی','card'],
  ['admin/club/','باشگاه مشتریان','star'],['admin/marketing/','بازاریابی','chart'],
  ['admin/discount-codes/','کد تخفیف','ticket'],['admin/campaigns/','کمپین‌ها','gift'],
  ['admin/gift-cards/','کارت هدیه','gift'],
  ['','محتوا و پشتیبانی'],
  ['admin/content/','محتوا و صفحه‌ها','file'],['admin/banners/','بنرها','layers'],
  ['admin/blog/','وبلاگ','book'],['admin/support/','پشتیبانی و تیکت','ticket','۹'],
  ['admin/complaints/','شکایت‌ها','alert'],['admin/chat/','چت آنلاین','msg'],
  ['admin/social/','سمت اجتماعی','users'],
  ['','سامانه'],
  ['admin/reports/','گزارش‌ها و شاخص‌ها','chart'],['admin/settings/','تنظیمات و قواعد','gear'],
  ['admin/security/','امنیت، لاگ و ممیزی','shield'],['admin/broadcast/','ارسال پیام گروهی','send'],
];
ICONS.shop = '<path d="M4 10l1.5-5h13L20 10"/><path d="M4 10a2.7 2.7 0 005.3 0 2.7 2.7 0 005.4 0 2.7 2.7 0 005.3 0"/><path d="M5.5 13.5V20h13v-6.5M9.5 20v-4h5v4"/>';

/* مقصدهای ناوبری پایین پنل؛ بقیه‌ی مقصدها در باتم‌شیت «بیشتر» می‌آیند */
const PANEL_MNAV = {
  seller: [
    ['seller/', 'داشبورد', 'home'], ['seller/orders/', 'سفارش‌ها', 'cart', '۵'],
    ['seller/products/', 'کالاها', 'box'], ['seller/messages/', 'پیام‌ها', 'msg', '۴'],
  ],
  admin: [
    ['admin/', 'داشبورد', 'home'], ['admin/orders/', 'سفارش‌ها', 'cart'],
    ['admin/products/', 'کالاها', 'box', '۱۲'], ['admin/support/', 'پیام‌ها', 'msg', '۹'],
  ],
};

export function panelShell({ title, kind, active, body, desc='', nav = true }) {
  const navItems = kind === 'seller' ? SELLER_NAV : ADMIN_NAV;
  const brandSub = kind === 'seller' ? 'پنل فروشنده' : 'پنل مدیریت';
  const user = kind === 'seller'
    ? ['فروشگاه خانه‌ی سبز','مدیر فروشگاه','خ']
    : ['مدیر سامانه','مدیر ارشد','م'];
  const side = `<aside class="panel__side" id="panel-side">
    <div class="panel__brand">
      <img src="${R}assets/logo/2sarsoud-logo-white.svg" alt="">
      <div><strong>دوسر سود</strong><span>${brandSub}</span></div>
    </div>
    <nav aria-label="${brandSub}">
    ${navItems.map(it => it.length === 2
      ? `<p class="panel__group">${it[1]}</p>`
      : `<a href="${url(it[0])}" class="${it[0]===active?'on':''}">${icon(it[2])}${it[1]}${it[3]?`<span class="n">${it[3]}</span>`:''}</a>`).join('')}
    </nav>
  </aside>`;
  const pnav = nav ? `
<nav class="pnav" data-pnav aria-label="ناوبری ${brandSub}">
  ${PANEL_MNAV[kind].map(([p, t, ic, n]) => `<a href="${url(p)}" data-pnav-item="${p}"><span class="mnav__ic">${icon(ic)}${n ? `<span class="mnav__n">${n}</span>` : ''}</span><span>${t}</span></a>`).join('')}
  <button type="button" data-pnav-more data-open-sheet="panel-more" aria-haspopup="dialog">${icon('more')}<span>بیشتر</span></button>
</nav>
<div class="m-sheet" id="panel-more" role="dialog" aria-modal="true" aria-label="همه‌ی بخش‌های ${brandSub}" aria-hidden="true">
  <div class="m-sheet__handle" data-sheet-drag aria-hidden="true"></div>
  <div class="m-sheet__head"><h2>${brandSub}</h2>
    <button class="icon-btn" type="button" data-close-sheet aria-label="بستن">${icon('x')}</button></div>
  <div class="m-sheet__body">
    <div class="m-rows">
    ${navItems.map(it => it.length === 2
      ? `<p class="p-sheet__group">${it[1]}</p>`
      : `<a class="m-row${it[0] === active ? ' on' : ''}" href="${url(it[0])}"><span class="m-row__ic">${icon(it[2])}</span><span class="m-row__tx"><strong>${it[1]}</strong></span>${it[3] ? `<span class="m-row__n">${it[3]}</span>` : ''}</a>`).join('')}
    </div>
  </div>
</div>` : '';
  const html = head(title, desc, `\n<link rel="stylesheet" href="${R}assets/css/panel.css?v=${ASSET_V}">`) + `<body${nav ? ' class="has-pnav"' : ''}>
<div class="panel">
  ${side}
  <div class="panel__main">
    <div class="panel__top">
      <button class="icon-btn burger" type="button" data-panel-burger aria-label="منوی پنل">${icon('menu')}</button>
      <h1>${title}</h1>
      <span class="spacer"></span>
      <label class="panel__search">${icon('search')}<input type="search" placeholder="جست‌وجو در پنل" aria-label="جست‌وجو در پنل"></label>
      <a class="icon-btn" href="${url(kind==='seller'?'seller/notifications/':'admin/support/')}" aria-label="اعلان‌ها">${icon('bell')}</a>
      <div class="panel__user"><span class="avatar">${user[2]}</span>
        <div><strong>${user[0]}</strong><span>${user[1]}</span></div></div>
    </div>
    <main class="panel__body" id="main">${body}</main>
  </div>
</div>
<div class="scrim" data-scrim></div>
${pnav}
<div class="toasts" data-toasts aria-live="polite"></div>
${scripts()}`;
  return html;
}

const APP_NAV = [
  ['app/','خانه','home'],['app/categories/','دسته‌بندی','grid'],['app/search/','جست‌وجو','search'],
  ['app/cart/','سبد خرید','cart'],['app/account/','حساب من','user'],
];
export function appShell({ title, active, body, nav=true, desc='' }) {
  const inner = `<div class="phone__screen">
    ${body}
    ${nav ? `<nav class="appnav" aria-label="ناوبری اپ">${APP_NAV.map(([p,t,ic])=>
      `<a href="${url(p)}" class="${p===active?'on':''}">${icon(ic)}${t}</a>`).join('')}</nav>` : ''}
  </div>`;
  return bareShell({ title, desc, body: `<section class="page" style="padding-top:28px">
    <div class="wrap" style="text-align:center">
      <p class="eyebrow" style="justify-content:center">${motif()}اپ موبایل دوسر سود</p>
      <h1 style="font-size:26px;margin-bottom:26px">${title}</h1>
      <div class="phone" style="text-align:right">${inner}</div>
      <p class="small muted mt"><a class="link" href="${url('app-download/')}">درباره‌ی اپ و دانلود آن</a></p>
    </div></section>` });
}
export const appBar = (title, back='app/') => `<div class="appbar">
  <a class="icon-btn" href="${url(back)}" aria-label="بازگشت" style="width:38px;height:38px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></a>
  <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:16px">${title}</strong>
  <span style="flex:1"></span>
  <a class="icon-btn" href="${url('app/notifications/')}" aria-label="اعلان‌ها" style="width:38px;height:38px">${icon('bell')}</a>
</div>`;

export const emptyState = (title, text, cta, href) => `<div class="empty">
  <div class="empty__art" aria-hidden="true"><span class="hx"></span><span class="rg"></span></div>
  <h3>${title}</h3><p>${text}</p>
  ${cta ? `<a class="btn btn--navy" href="${url(href)}">${cta}</a>` : ''}
</div>`;

export const statCard = (label, value, sub='') => `<div class="stat"><span>${label}</span><strong>${value}</strong>${sub?`<small>${sub}</small>`:''}</div>`;
export const badge = (t, kind='') => `<span class="badge${kind?' badge--'+kind:''}">${t}</span>`;

/* باتم‌شیت عمومی موبایل. باز کردن: دکمه با data-open-sheet="شناسه" یا window.openSheet('شناسه').
   بستن: data-close-sheet، کشیدن دستگیره به پایین، پرده‌ی تیره یا Escape. در دسکتاپ دیده نمی‌شود. */
export const sheet = ({ id, title, body, foot = '' }) => `<div class="m-sheet" id="${id}" role="dialog" aria-modal="true" aria-label="${title}" aria-hidden="true">
  <div class="m-sheet__handle" data-sheet-drag aria-hidden="true"></div>
  <div class="m-sheet__head"><h2>${title}</h2>
    <button class="icon-btn" type="button" data-close-sheet aria-label="بستن">${icon('x')}</button></div>
  <div class="m-sheet__body">${body}</div>
  ${foot ? `<div class="m-sheet__foot">${foot}</div>` : ''}
</div>`;

/* سربرگ برگشت‌دار فشرده‌ی زیرصفحه‌ها در موبایل؛ در دسکتاپ دیده نمی‌شود.
   back مسیر نسبی از ریشه است؛ action نشانه‌گذاری اختیاری سمت چپ (مثل دکمه‌ی اشتراک). */
export const subhead = (title, back = '', action = '') => `<div class="m-subhead">
  <a class="m-subhead__back" href="${url(back)}" aria-label="بازگشت">${icon('back')}</a>
  <h1>${title}</h1>
  <span class="m-subhead__action">${action}</span>
</div>`;
