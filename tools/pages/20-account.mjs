// حساب کاربری خریدار: داشبورد تا امنیت (۱۵ صفحه)
import { accountShell, subhead, url, img, icon, productCard, emptyState, statCard, badge, stars, pager, silverBlock, SILVER } from '../lib.mjs';
import { PRODUCTS, ORDERS, fa, toman, sellerById, productById } from '../data.mjs';

const STYLE = `<style>
.account>*,.grid>*{min-width:0}
.tbl-wrap{max-width:100%}
p svg,strong svg,.addr-card svg,.device .ic svg{width:18px;height:18px;vertical-align:-4px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
h1,h2,h3,.stat strong,.num,.kv b,.gift .amt,.timeline strong,.ocard__head strong,.tbl th,.field label,.switch-row strong,.mission strong,.device strong,.notif strong,.short a,.addr-card strong{word-spacing:.14em}
.ph{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:22px}
.ph h1{font-size:28px}.ph p{color:var(--muted);margin-top:6px;max-width:44em}
.st{font-size:19px;margin:28px 0 14px;display:flex;justify-content:space-between;align-items:center;gap:12px}
.st:first-child{margin-top:0}
.hero-card{background:var(--navy);color:#fff;border-radius:var(--r-l);padding:28px;position:relative;overflow:hidden}
.hero-card::after{content:"";position:absolute;left:-46px;top:-46px;width:170px;height:170px;border:22px solid var(--orange);border-radius:50%;opacity:.9}
.hero-card h2{color:#fff;font-size:24px;position:relative;z-index:1}
.hero-card p{color:#C9D6E8;position:relative;z-index:1;margin-top:8px;max-width:36em}
.hero-card .row{position:relative;z-index:1}
.ocard{background:#fff;border:1px solid var(--line);border-radius:var(--r-m);padding:20px;margin-bottom:14px}
.ocard__head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:14px}
.ocard__head strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)}
.irow{display:flex;gap:14px;align-items:center;padding:10px 0}
.irow+.irow{border-top:1px dashed var(--line)}
.irow img{width:72px;height:64px;border-radius:10px;object-fit:cover;background:var(--canvas);flex:none}
.irow .grow{flex:1;min-width:0}.irow strong{color:var(--navy);font-size:14.5px;display:block;line-height:1.7}
.kv{display:flex;justify-content:space-between;gap:16px;padding:9px 0;font-size:14.5px;border-bottom:1px dashed var(--line)}
.kv:last-child{border-bottom:0}.kv span{color:var(--muted)}.kv b{color:var(--navy);font-weight:700;text-align:left}
.short{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.short a{background:#fff;border:1px solid var(--line);border-radius:var(--r-m);padding:18px 14px;display:flex;flex-direction:column;gap:10px;font-weight:700;color:var(--navy);font-size:14.5px}
.short a:hover{border-color:var(--navy)}
.short svg{width:24px;height:24px;fill:none;stroke:var(--steel);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.short small{color:var(--muted);font-weight:400;font-size:12.5px}
.notif{display:flex;gap:14px;padding:16px 18px;background:#fff;border:1px solid var(--line);border-radius:var(--r-m);margin-bottom:10px;align-items:flex-start}
.notif.unread{border-color:#C9D6E8;background:#FBFCFE}
.notif .dot{width:9px;height:9px;border-radius:50%;background:var(--orange);flex:none;margin-top:9px}
.notif .dot.read{background:#D8DEE6}
.notif .ic{width:42px;height:42px;border-radius:12px;background:var(--tint);display:grid;place-items:center;flex:none;color:var(--steel)}
.notif .ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.notif strong{color:var(--navy);display:block}
.prog{height:10px;background:var(--tint);border-radius:6px;overflow:hidden;margin:10px 0 8px}
.prog i{display:block;height:100%;background:var(--orange);border-radius:6px}
.mission{display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px dashed var(--line)}
.mission:last-child{border-bottom:0}
.mission .ic{width:44px;height:44px;border-radius:12px;background:var(--tint);display:grid;place-items:center;color:var(--steel);flex:none}
.mission .ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.gift{border-radius:var(--r-l);padding:24px;color:#fff;background:linear-gradient(135deg,var(--navy),var(--steel));position:relative;overflow:hidden}
.gift::after{content:"";position:absolute;left:-34px;bottom:-54px;width:150px;height:150px;border:20px solid rgba(245,73,39,.85);border-radius:50%}
.gift.used{background:#fff;color:var(--muted);border:1px solid var(--line)}
.gift.used::after{border-color:var(--tint)}
.gift .amt{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:30px;font-weight:700;color:#fff}
.gift.used .amt{color:var(--navy)}
.favgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.favgrid .pc__btn{margin-top:10px}
.cmp td.best{background:var(--ok-bg);font-weight:700;color:var(--ok)}
.cmp img{width:100%;height:130px;object-fit:cover;border-radius:10px;background:var(--canvas)}
.cmp th,.cmp td{min-width:170px}
.cmp th:first-child,.cmp td:first-child{min-width:130px}
.switch-row{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 0;border-bottom:1px dashed var(--line)}
.switch-row:last-child{border-bottom:0}
.switch-row strong{color:var(--navy);display:block}
.device{display:flex;gap:14px;align-items:center;padding:16px 0;border-bottom:1px dashed var(--line)}
.device:last-child{border-bottom:0}
.thread{display:grid;gap:12px;background:var(--canvas);border:1px solid var(--line);border-radius:var(--r-m);padding:18px}
.thread .bubble{max-width:88%}
.addr-card{background:#fff;border:1.5px solid var(--line);border-radius:var(--r-m);padding:20px;height:100%}
.addr-card.on{border-color:var(--navy)}
.plus{color:var(--ok);font-weight:700}.minus{color:var(--err);font-weight:700}
@media(max-width:760px){
 .ph h1{font-size:23px}.short{grid-template-columns:1fr 1fr}.favgrid{grid-template-columns:1fr 1fr;gap:10px}
 .hero-card{padding:22px}.hero-card::after{width:110px;height:110px;border-width:15px}
 .irow img{width:58px;height:52px}.ocard{padding:16px}
}
</style>`;

const head = (t, sub = '', action = '') => `${STYLE}<div class="ph"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${action}</div>`;
const itemPrice = ([pid, , sid]) => { const p = productById(pid); const o = p.offers.find(x => x.seller === sid); return o ? o.price : p.price; };
const itemRow = (it, withPrice = false) => {
  const [pid, qty, sid] = it; const p = productById(pid); const s = sellerById(sid);
  return `<div class="irow"><img src="${img(p.img)}" alt="">
    <div class="grow"><strong><a href="${url('product/')}">${p.name}</a></strong>
    <span class="small muted">${s.name} · تعداد: ${fa(qty)}</span></div>
    ${withPrice ? `<strong class="num">${toman(itemPrice(it) * qty)}</strong>` : ''}</div>`;
};
const orderCard = o => `<article class="ocard">
  <div class="ocard__head">
    <div><strong>سفارش <span class="lat" dir="ltr">${o.id}</span></strong>
    <span class="small muted"> · ${o.date} · تحویل در ${o.city}</span></div>
    ${badge(o.status, o.statusKind === 'info' ? '' : o.statusKind)}
  </div>
  ${o.items.map(it => itemRow(it)).join('')}
  <div class="row row--between mt-s">
    <span class="muted small">مبلغ سفارش: <strong class="num" style="font-size:17px">${toman(o.total)}</strong></span>
    <span class="row">
      <a class="btn btn--line" href="${url('account/order/')}">جزئیات و پیگیری</a>
      ${o.status === 'تحویل شده' ? `<button class="btn btn--line" type="button" data-demo-toast="کالاهای این سفارش به سبد خریدتان اضافه شد.">خرید دوباره</button>` : ''}
    </span>
  </div></article>`;
const tabs = (list, label) => `<div class="tabs mb" role="tablist" aria-label="${label}">${list.map(([id, t], i) =>
  `<button type="button" role="tab" aria-selected="${i === 0}" class="tab${i === 0 ? ' on' : ''}" data-panel="${id}">${t}</button>`).join('')}</div>`;
const panel = (id, body, first = false) => `<div data-tab-panel="${id}"${first ? '' : ' hidden'}>${body}</div>`;
/* زیرصفحه‌ی حساب در موبایل: سربرگ برگشت‌دار فشرده به جای هدر کامل و بردکرامب.
   در دسکتاپ .m-subhead دیده نمی‌شود و چیدمان همان قبلی است. */
const subPage = (title, active, body) =>
  accountShell({ title, active, mheader: false, body: `${subhead(title, 'account/')}${body}` });

/* ================= داشبورد ================= */
function dashboard() {
  const recent = [ORDERS[2], ORDERS[1], ORDERS[0]];
  const count = s => fa(ORDERS.filter(o => o.status === s).length);
  const row = (p, ic, t, d, n = '') => `<a class="m-row" href="${url(p)}">
    <span class="m-row__ic">${icon(ic)}</span>
    <span class="m-row__tx"><strong>${t}</strong><small>${d}</small></span>
    ${n ? `<span class="m-row__n">${n}</span>` : ''}</a>`;
  /* داشبورد موبایل اپ‌مانند؛ فقط در موبایل دیده می‌شود و در دسکتاپ پنهان است. */
  const mobileDash = `<div class="ac-m">
    <a class="ac-profile" href="${url('account/profile/')}">
      <span class="ac-profile__top">
        <span class="avatar">س</span>
        <span class="ac-profile__tx"><strong>سارا محمدی</strong>
        <small dir="ltr">0912 ••• 4831</small></span>
        <span class="badge badge--orange">حساب نمونه</span>
      </span>
      <span class="ac-profile__stats">
        <span><small>باشگاه مشتریان</small><strong>سطح نقره‌ای · ${fa(185)} امتیاز</strong></span>
        <span><small>موجودی کیف پول</small><strong>${toman(680000)}</strong></span>
      </span>
    </a>
    <section class="ac-status" aria-label="وضعیت سفارش‌های شما">
      <div class="ac-status__head"><h2>سفارش‌های من</h2>
        <a href="${url('account/orders/')}">همه‌ی سفارش‌ها</a></div>
      <div class="ac-status__grid">
        ${[['clock', 'در حال پردازش', count('در حال آماده‌سازی'), 'account/orders/'],
           ['truck', 'ارسال‌شده', count('در حال ارسال'), 'account/orders/'],
           ['check', 'تحویل‌شده', count('تحویل شده'), 'account/orders/'],
           ['refresh', 'مرجوعی', fa(1), 'account/returns/']]
          .map(([ic, t, n, p]) => `<a href="${url(p)}">
            <span class="ac-status__ic">${icon(ic)}<span class="ac-status__n">${n}</span></span>${t}</a>`).join('')}
      </div>
    </section>
    <h2 class="ac-label">خرید و سفارش</h2>
    <nav class="m-rows" aria-label="بخش‌های خرید و سفارش حساب">
      ${row('account/orders/', 'box', 'سفارش‌های من', '۲ سفارش جاری دارید', fa(2))}
      ${row('account/returns/', 'refresh', 'مرجوعی و گارانتی', '۱ درخواست در حال انجام', fa(1))}
      ${row('account/addresses/', 'pin', 'نشانی‌ها', 'نشانی پیش‌فرض: خانه، تهران')}
      ${row('account/favorites/', 'heart', 'علاقه‌مندی‌ها', '۶ کالای ذخیره‌شده', fa(6))}
      ${row('account/compare/', 'scale', 'مقایسه‌ی کالاها', '۳ کالا کنار هم')}
    </nav>
    <h2 class="ac-label">امتیاز و پول</h2>
    <nav class="m-rows" aria-label="بخش‌های امتیاز و پول حساب">
      ${row('account/club/', 'star', 'باشگاه مشتریان و امتیاز', `${fa(185)} امتیاز، سطح نقره‌ای`)}
      ${row('account/wallet/', 'wallet', 'کیف پول', `موجودی: ${toman(680000)}`)}
      ${row('account/gift-cards/', 'gift', 'کارت هدیه‌ها', '۱ کارت فعال')}
    </nav>
    <h2 class="ac-label">ارتباط و تنظیمات</h2>
    <nav class="m-rows" aria-label="بخش‌های ارتباط و تنظیمات حساب">
      ${row('account/notifications/', 'bell', 'اعلان‌ها', '۳ اعلان خوانده‌نشده', fa(3))}
      ${row('account/tickets/', 'ticket', 'تیکت و پشتیبانی', 'پشتیبانی ۲۴ ساعته')}
      ${row('account/reviews/', 'msg', 'نظرها و پرسش‌ها', '۱ کالا منتظر نظر شماست', fa(1))}
      ${row('account/profile/', 'user', 'پروفایل و تنظیمات', 'اطلاعات و خبرنامه')}
      ${row('account/security/', 'shield', 'امنیت و رمز عبور', 'رمز عبور و دستگاه‌ها')}
      <a class="m-row ac-row--out" href="${url('login/')}">
        <span class="m-row__ic">${icon('out')}</span>
        <span class="m-row__tx"><strong>خروج از حساب</strong></span></a>
    </nav>
  </div>`;
  const body = `${STYLE}
  ${mobileDash}
  <div class="hero-card ac-dash-hero mb">
    <h2>سلام سارا، به خانه‌ی تازه‌تان خوش آمدید</h2>
    <p>سفارش مبل راحتی شما در حال آماده‌سازی است و سفارش سرویس غذاخوری و روتختی در راه خانه است. هر وقت خواستید، از همین‌جا پیگیری‌شان کنید.</p>
    <div class="row mt"><a class="btn btn--primary" href="${url('account/orders/')}">پیگیری سفارش‌های من</a>
    <a class="btn btn--white" href="${url('jahizieh/')}">ادامه‌ی فهرست جهیزیه</a></div>
  </div>
  <div class="grid grid--4 ac-dash-stats mb">
    ${statCard('سفارش‌های شما', fa(4) + ' سفارش', '۲ سفارش جاری')}
    ${statCard('امتیاز باشگاه', fa(185) + ' امتیاز', 'معادل ' + toman(185000) + ' اعتبار خرید')}
    ${statCard('موجودی کیف پول', toman(680000), 'کش‌بک سفارش فرش به آن نشست')}
    ${statCard('علاقه‌مندی‌ها', fa(6) + ' کالا', 'قیمت یکی از آن‌ها کمتر شده است')}
  </div>
  <h2 class="st">سفارش‌های اخیر <a class="link" href="${url('account/orders/')}">همه‌ی سفارش‌ها</a></h2>
  ${recent.map(orderCard).join('')}
  <div class="grid grid--2 ac-dash-cards mt">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:14px">اعلان‌های مهم</h2>
      ${[['truck', 'سفارش شما ارسال شد', 'سرویس غذاخوری، روتختی و قهوه‌ساز در راه تهران است.', 'امروز'],
         ['star', 'امتیاز خرید فرش قطعی شد', '۲۱۵ امتیاز باشگاه به حساب شما نشست.', 'دیروز'],
         ['tag', 'قیمت علاقه‌مندی شما کمتر شد', 'جاروی رباتیک پارس خزر ارزان‌تر از روزی است که ذخیره‌اش کردید.', '۲ روز پیش']]
        .map(([ic, t, d, when]) => `<div class="notif unread" style="border:0;padding:10px 0;margin:0">
          <span class="ic">${icon(ic)}</span><div style="flex:1"><strong>${t}</strong>
          <span class="small muted">${d}</span></div><span class="small muted">${when}</span></div>`).join('')}
      <a class="link" href="${url('account/notifications/')}">همه‌ی اعلان‌ها</a>
    </div>
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:6px">باشگاه مشتریان شما</h2>
      <p class="muted small">سطح نقره‌ای · ${fa(250)} امتیاز تجمعی از ${fa(500)} امتیاز سطح طلایی</p>
      <div class="prog" role="img" aria-label="پیشرفت تا سطح طلایی: نیمی از راه"><i style="width:50%"></i></div>
      <p class="small muted">${fa(1350)} امتیاز خریدهای اخیرتان پس از پایان مهلت ۷ روزه‌ی مرجوعی قطعی می‌شود و شما را به سطح طلایی می‌رساند.</p>
      <div class="row mt-s"><a class="btn btn--navy" href="${url('account/club/')}">دیدن باشگاه من</a>
      <a class="btn btn--line" href="${url('account/wallet/')}">کیف پول: ${toman(680000)}</a></div>
    </div>
  </div>
  <h2 class="st ac-dash-short-title">میانبرها</h2>
  <div class="short ac-dash-short">
    ${[['account/addresses/', 'pin', 'نشانی‌ها', 'نشانی پیش‌فرض: خانه، تهران'],
       ['account/favorites/', 'heart', 'علاقه‌مندی‌ها', '۶ کالای ذخیره‌شده'],
       ['account/compare/', 'scale', 'مقایسه', '۳ کالا کنار هم'],
       ['account/gift-cards/', 'gift', 'کارت هدیه‌ها', '۱ کارت فعال'],
       ['account/reviews/', 'msg', 'نظرها و پرسش‌ها', '۱ کالا منتظر نظر شماست'],
       ['account/tickets/', 'ticket', 'تیکت و پشتیبانی', 'پشتیبانی ۲۴ ساعته'],
       ['account/profile/', 'user', 'پروفایل', 'اطلاعات و خبرنامه'],
       ['account/security/', 'shield', 'امنیت', 'رمز عبور و دستگاه‌ها']]
      .map(([p, ic, t, d]) => `<a href="${url(p)}">${icon(ic)}${t}<small>${d}</small></a>`).join('')}
  </div>
  <h2 class="st">اخیراً دیده‌اید <a class="link" href="${url('category/')}">ادامه‌ی خرید</a></h2>
  <div class="favgrid ac-recent">${['p2', 'p13', 'p12'].map(id => productCard(productById(id))).join('')}</div>`;
  return accountShell({ title: 'داشبورد حساب کاربری', active: 'account/', body });
}

/* ================= سفارش‌ها ================= */
function orders() {
  const current = ORDERS.filter(o => o.status !== 'تحویل شده');
  const done = ORDERS.filter(o => o.status === 'تحویل شده');
  const body = `${head('سفارش‌های من', 'همه‌ی سفارش‌هایتان این‌جاست؛ از آماده‌سازی تا تحویل در خانه، وضعیت هر کدام را همین‌جا می‌بینید.')}
  ${tabs([['all', 'همه'], ['current', 'جاری'], ['done', 'تحویل‌شده'], ['returned', 'مرجوع‌شده'], ['cancelled', 'لغوشده']], 'وضعیت سفارش‌ها')}
  ${panel('all', ORDERS.map(orderCard).join(''), true)}
  ${panel('current', current.map(orderCard).join(''))}
  ${panel('done', done.map(orderCard).join(''))}
  ${panel('returned', emptyState('سفارش مرجوع‌شده‌ای ندارید', 'اگر کالایی را برگردانید، سفارشش این‌جا دیده می‌شود و وضعیت بازگشت پولش را همین‌جا دنبال می‌کنید.', 'دیدن مرجوعی و گارانتی', 'account/returns/'))}
  ${panel('cancelled', emptyState('سفارش لغوشده‌ای ندارید', 'تا پیش از ارسال می‌توانید سفارش را از صفحه‌ی جزئیات همان سفارش لغو کنید و مبلغش به همان روش پرداخت برمی‌گردد.', 'ادامه‌ی خرید', 'category/'))}
  <div class="alert alert--info mt"><span>${icon('info')} <strong>ارسال سفارش‌های بالای ۵ میلیون تومان رایگان است</strong> و برای خریدهای کمتر، هزینه‌ی ارسال پس‌کرایه حساب می‌شود. هر مرسوله‌ی فروشنده کد رهگیری خودش را دارد.</span></div>`;
  return subPage('سفارش‌های من', 'account/orders/', body);
}

/* ================= جزئیات سفارش ================= */
function orderDetail() {
  const o = ORDERS[0];
  const body = `${head('جزئیات سفارش', '', `<a class="btn btn--line ac-hide-m" href="${url('account/orders/')}">بازگشت به سفارش‌ها</a>`)}
  <article class="ocard">
    <div class="ocard__head">
      <div><strong>سفارش <span class="lat" dir="ltr">${o.id}</span></strong>
      <span class="small muted"> · ثبت در ${o.date} · تحویل در ${o.city}</span></div>
      ${badge(o.status, 'ok')}
    </div>
    <ol class="timeline" style="margin-top:6px">
      <li class="done"><strong>سفارش ثبت و پرداخت شد</strong><span>۹ آذر ۱۴۰۵، ساعت ۱۰:۲۴ · کد پیگیری پرداخت: ۸۴۷۲۱۰۳۹۵۶</span></li>
      <li class="done"><strong>فروشنده سفارش را تأیید کرد</strong><span>۹ آذر ۱۴۰۵، ساعت ۱۳:۰۵ · لوازم خانگی پارس</span></li>
      <li class="done"><strong>کالا آماده و ارسال شد</strong><span>۱۰ آذر ۱۴۰۵، ساعت ۰۹:۴۰ · کد رهگیری مرسوله: ۱۹۲۸۴۷۵۶۳۰</span></li>
      <li class="done"><strong>به خانه‌ی شما تحویل داده شد</strong><span>۱۱ آذر ۱۴۰۵، ساعت ۱۶:۱۵ · بازه‌ی تحویل انتخابی شما: ۱۴ تا ۱۸</span></li>
    </ol>
  </article>
  <div class="grid grid--2">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:8px">اقلام و فروشنده</h2>
      ${o.items.map(it => itemRow(it, true)).join('')}
      <p class="small muted mt-s">${icon('shield')} گارانتی رسمی ۲۴ ماهه‌ی لوازم خانگی پارس، از روز تحویل تا ۱۱ آذر ۱۴۰۷.</p>
      <p class="small muted">${icon('star')} با این خرید ${fa(920)} امتیاز باشگاه می‌گیرید؛ پس از پایان مهلت ۷ روزه‌ی مرجوعی قطعی می‌شود. کش‌بک ۲٪ این سفارش هم تا سقف ${toman(500000)} به کیف پولتان می‌نشیند.</p>
    </div>
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:8px">نشانی و پرداخت</h2>
      <div class="kv"><span>گیرنده</span><b>سارا محمدی · ۰۹۱۲ ـــ ۴۸۳۱</b></div>
      <div class="kv"><span>نشانی تحویل</span><b>تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴</b></div>
      <div class="kv"><span>کد پستی</span><b>۱۹۹۸۷۴۵۶۲۱</b></div>
      <div class="kv"><span>هزینه‌ی ارسال</span><b class="free-ship">رایگان، چون مبلغ سفارش بالای ۵ میلیون تومان است</b></div>
      <div class="kv"><span>پرداخت از کیف پول</span><b>${toman(200000)}</b></div>
      <div class="kv"><span>پرداخت با کارت بانکی</span><b>${toman(91800000)}</b></div>
      <div class="price-line total"><span>مبلغ سفارش</span><span>${toman(o.total)}</span></div>
    </div>
  </div>
  <div class="card mt">
    <h2 style="font-size:18px;margin-bottom:6px">کاری که می‌توانید انجام دهید</h2>
    <p class="muted small mb">تا ۷ روز پس از تحویل، یعنی تا ۱۸ آذر، برای هر قلم درخواست مرجوعی ثبت کنید. فروشنده تا ۴۸ ساعت پاسخ می‌دهد، بررسی کالا تا ۷۲ ساعت انجام می‌شود و پول تا ۷ روز کاری به روش انتخابی شما برمی‌گردد.</p>
    <div class="row">
      <a class="btn btn--primary" href="${url('account/returns/')}">درخواست مرجوعی</a>
      <button class="btn btn--navy" type="button" data-demo-toast="فاکتور سفارش برایتان آماده شد و در ایمیلتان هم هست.">${icon('download')} دریافت فاکتور</button>
      <button class="btn btn--line" type="button" data-demo-toast="کالای این سفارش به سبد خریدتان اضافه شد.">خرید دوباره</button>
      <a class="btn btn--line" href="${url('account/tickets/')}">گفت‌وگو با پشتیبانی</a>
    </div>
  </div>`;
  return subPage('جزئیات و پیگیری سفارش', 'account/orders/', body);
}

/* ================= مرجوعی و گارانتی ================= */
function returns() {
  const body = `${head('مرجوعی و گارانتی', 'درخواست‌های مرجوعی و گارانتی کالاهایتان را این‌جا دنبال کنید. پشتیبانی در همه‌ی ساعت‌های شبانه‌روز کنار شماست.')}
  <article class="ocard">
    <div class="ocard__head">
      <div><strong>درخواست مرجوعی <span class="lat" dir="ltr">RT-2214</span></strong>
      <span class="small muted"> · ثبت در ۸ آذر ۱۴۰۵ · سفارش <span class="lat" dir="ltr">DS-10377</span></span></div>
      ${badge('بازگشت پول در راه است', 'warn')}
    </div>
    ${itemRow(['p9', 1, 's4'], true)}
    <ol class="timeline mt-s">
      <li class="done"><strong>درخواست شما ثبت شد</strong><span>۸ آذر ۱۴۰۵ · دلیل: رنگ زمینه با عکس کالا فرق داشت</span></li>
      <li class="done"><strong>فروشنده پاسخ داد و فرش از خانه جمع‌آوری شد</strong><span>۹ آذر ۱۴۰۵ · هزینه‌ی برگشت با فروشنده است</span></li>
      <li class="done"><strong>بررسی کالا انجام و تأیید شد</strong><span>۱۱ آذر ۱۴۰۵ · نتیجه‌ی بررسی در همین درخواست ثبت شد</span></li>
      <li class="now"><strong>بازگشت پول به کیف پول شما</strong><span>تا ۷ روز کاری پس از تأیید، یعنی حداکثر تا ۲۰ آذر</span></li>
    </ol>
  </article>
  <div class="grid grid--2">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:12px">درخواست مرجوعی تازه</h2>
      <form data-demo-form data-toast="درخواست مرجوعی شما ثبت شد و کد پیگیری‌اش پیامک شد.">
        <div class="field"><label for="rt-item">کدام کالا را برمی‌گردانید؟</label>
          <select class="input" id="rt-item">
            <option>یخچال و فریزر ساید بای ساید اسنوا، از سفارش DS-10482</option>
            <option>فرش ماشینی فرش مشهد ۶ متری، از سفارش DS-10377</option>
          </select>
          <p class="hint">لازم نیست کل سفارش برگردد؛ برای هر قلم جدا درخواست بدهید.</p></div>
        <div class="field"><label for="rt-reason">دلیل برگشت</label>
          <select class="input" id="rt-reason">
            <option>کالا معیوب است</option><option>با مشخصات صفحه‌ی کالا فرق دارد</option>
            <option>در راه آسیب دیده است</option><option>کالای اشتباه فرستاده شده است</option>
            <option>از خرید منصرف شده‌ام</option>
          </select></div>
        <div class="field"><label for="rt-note">توضیح شما</label>
          <textarea class="input" id="rt-note" placeholder="مثلاً: درِ یخچال هنگام بستن صدا می‌دهد."></textarea></div>
        <div class="field"><label for="rt-photo">عکس کالا، اگر عیب یا آسیب دارد</label>
          <input class="input" id="rt-photo" type="file" accept="image/*">
          <p class="hint">۱ تا ۵ عکس، هر کدام حداکثر ۵ مگابایت.</p></div>
        <fieldset class="field" style="border:0;padding:0;margin:0 0 18px">
          <legend style="font-weight:700;font-size:14px;color:var(--navy);margin-bottom:8px">پول به کجا برگردد؟</legend>
          <label class="check radio"><input type="radio" name="rt-pay" checked><span class="box"></span>همان روش پرداخت سفارش</label>
          <label class="check radio"><input type="radio" name="rt-pay"><span class="box"></span>کیف پول دوسر سود</label>
        </fieldset>
        <button class="btn btn--primary btn--block" type="submit">ثبت درخواست مرجوعی</button>
      </form>
    </div>
    <div>
      <div class="card mb">
        <h2 style="font-size:18px;margin-bottom:10px">قواعد مرجوعی، کوتاه و روشن</h2>
        <div class="kv"><span>مهلت درخواست</span><b>۷ روز پس از تحویل هر قلم</b></div>
        <div class="kv"><span>پاسخ فروشنده</span><b>تا ۴۸ ساعت</b></div>
        <div class="kv"><span>بررسی کالا پس از رسیدن</span><b>تا ۷۲ ساعت</b></div>
        <div class="kv"><span>بازگشت پول پس از تأیید</span><b>تا ۷ روز کاری</b></div>
        <div class="kv"><span>هزینه‌ی برگشت کالای معیوب یا اشتباه</span><b>با فروشنده، برای شما رایگان</b></div>
        <p class="small muted mt-s">کالای حجیم از خانه‌ی شما جمع‌آوری می‌شود و روز و بازه‌اش را خودتان انتخاب می‌کنید.</p>
      </div>
      <div class="card">
        <h2 style="font-size:18px;margin-bottom:10px">گارانتی‌های شما</h2>
        <div class="kv"><span>یخچال ساید بای ساید اسنوا</span><b>گارانتی رسمی ۲۴ ماهه، تا ۱۱ آذر ۱۴۰۷</b></div>
        <div class="kv"><span>فرش ماشینی فرش مشهد</span><b>ضمانت اصالت کالا</b></div>
        <button class="btn btn--line mt-s" type="button" data-demo-toast="درخواست خدمات گارانتی ثبت شد و کارشناس با شما تماس می‌گیرد.">درخواست خدمات گارانتی</button>
      </div>
    </div>
  </div>`;
  return subPage('مرجوعی و گارانتی', 'account/returns/', body);
}

/* ================= نشانی‌ها ================= */
function addresses() {
  const addr = (title, def, text, postal, who) => `<div class="addr-card${def ? ' on' : ''}">
    <div class="row row--between"><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)">${icon('pin')} ${title}</strong>
    ${def ? badge('نشانی پیش‌فرض', 'navy') : ''}</div>
    <p class="muted mt-s">${text}</p>
    <p class="small muted">کد پستی: ${postal} · گیرنده: ${who}</p>
    <div class="row mt-s">
      <button class="btn btn--line" type="button" data-demo-toast="فرم ویرایش نشانی باز شد.">${icon('edit')} ویرایش</button>
      ${def ? '' : `<button class="btn btn--line" type="button" data-demo-toast="این نشانی، نشانی پیش‌فرض شما شد.">پیش‌فرض شود</button>`}
      <button class="btn btn--line" type="button" data-demo-toast="نشانی از فهرست شما برداشته شد.">${icon('trash')} حذف</button>
    </div></div>`;
  const body = `${head('نشانی‌های من', 'تا ۱۰ نشانی می‌توانید ذخیره کنید. نشانی پیش‌فرض در صفحه‌ی پرداخت از اول انتخاب شده است. فعلاً در تهران و اصفهان تحویل داریم.')}
  <div class="grid grid--3 mb">
    ${addr('خانه', true, 'تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲، واحد ۴', '۱۹۹۸۷۴۵۶۲۱', 'سارا محمدی، ۰۹۱۲ ـــ ۴۸۳۱')}
    ${addr('خانه‌ی پدر و مادر', false, 'اصفهان، خیابان مرداویج، کوچه‌ی بهار، پلاک ۸، واحد ۲', '۸۱۶۵۹۴۷۳۲۱', 'سارا محمدی، ۰۹۱۲ ـــ ۴۸۳۱')}
    ${addr('محل کار', false, 'تهران، ونک، خیابان ملاصدرا، پلاک ۴۵، طبقه‌ی سوم', '۱۹۹۱۶۴۵۸۳۷', 'سارا محمدی، ۰۹۱۲ ـــ ۴۸۳۱')}
  </div>
  <div class="card">
    <h2 style="font-size:19px;margin-bottom:6px">افزودن نشانی تازه</h2>
    <p class="muted small mb">پین را روی نقشه بگذارید تا شهر و محله خودکار پر شود؛ بعد نشانی و کد پستی ۱۰ رقمی را کامل کنید.</p>
    <form id="ad-form" data-demo-form data-toast="نشانی تازه‌ی شما ذخیره شد.">
      <div class="map-ph mb" role="img" aria-label="نقشه‌ی انتخاب نشانی"><span class="pin" style="top:38%;right:46%"></span><span>پین نشانی را روی نقشه بگذارید</span></div>
      <div class="grid grid--2">
        <div class="field"><label for="ad-title">نام نشانی</label><input class="input" id="ad-title" placeholder="مثلاً: خانه‌ی تازه"></div>
        <div class="field"><label for="ad-who">نام و نام خانوادگی گیرنده</label><input class="input" id="ad-who" value="سارا محمدی"></div>
        <div class="field"><label for="ad-phone">موبایل گیرنده</label><input class="input" id="ad-phone" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ"></div>
        <div class="field"><label for="ad-city">شهر</label>
          <select class="input" id="ad-city"><option>تهران</option><option>اصفهان</option></select></div>
        <div class="field"><label for="ad-postal">کد پستی ۱۰ رقمی</label><input class="input" id="ad-postal" inputmode="numeric" placeholder="مثلاً: ۱۹۹۸۷۴۵۶۲۱"></div>
        <div class="field"><label for="ad-area">محله</label><input class="input" id="ad-area" placeholder="مثلاً: سعادت‌آباد"></div>
      </div>
      <div class="field"><label for="ad-text">نشانی کامل، با پلاک و واحد</label>
        <textarea class="input" id="ad-text" placeholder="خیابان، کوچه، پلاک و واحد را بنویسید."></textarea></div>
      <label class="check"><input type="checkbox"><span class="box"></span>این نشانی، نشانی پیش‌فرض من شود</label>
      <button class="btn btn--primary ac-hide-m mt-s" type="submit">ذخیره‌ی نشانی</button>
    </form>
  </div>
  <div class="m-actionbar"><button class="btn btn--primary" type="submit" form="ad-form">ذخیره‌ی نشانی</button></div>`;
  return subPage('نشانی‌ها', 'account/addresses/', body);
}

/* ================= علاقه‌مندی‌ها ================= */
function favorites() {
  const favs = ['p8', 'p2', 'p13', 'p12', 'p15', 'p20'];
  const notes = { p8: 'قیمتش از روزی که ذخیره‌اش کردید کمتر شده است.', p13: 'برای پذیرایی خانه‌ی تازه.' };
  const card = id => {
    const p = productById(id);
    return `<article class="pc">
      <div class="pc__img"><a href="${url('product/')}"><img src="${img(p.img)}" alt="${p.name}" loading="lazy"></a>
      ${p.off ? `<span class="pc__off">٪${fa(p.off)} تخفیف</span>` : ''}
      <button class="pc__fav on" type="button" data-fav aria-label="برداشتن از علاقه‌مندی‌ها">${icon('heart')}</button></div>
      <h3><a href="${url('product/')}">${p.name}</a></h3>
      <p class="pc__rate">${stars(p.rating)}<span>${fa(p.rating)} (${fa(p.reviews)} نظر)</span></p>
      ${notes[id] ? `<p class="pc__ship">${notes[id]}</p>` : ''}
      ${p.old ? `<p class="pc__old">${fa(p.old)}</p>` : ''}
      <p class="pc__price">${fa(p.price)} <small>تومان</small></p>
      <div class="row ac-fav-actions" style="gap:8px">
        <button class="btn btn--navy" type="button" data-add-cart style="flex:1;min-height:44px">افزودن به سبد</button>
        <button class="btn btn--line" type="button" data-demo-toast="کالا از علاقه‌مندی‌هایتان برداشته شد." aria-label="حذف از علاقه‌مندی‌ها">${icon('trash')}</button>
      </div></article>`;
  };
  const body = `${head('علاقه‌مندی‌های من', '۶ کالایی که برای خانه‌تان کنار گذاشته‌اید. اگر قیمت یکی کمتر شود، همین‌جا و با پیامک خبرتان می‌کنیم.',
    `<button class="btn btn--line" type="button" data-open-modal="modal-share">${icon('send')} اشتراک با خانواده</button>`)}
  <div class="favgrid">${favs.map(card).join('')}</div>
  <div class="alert alert--info mt"><span>${icon('truck')} <strong>یادآوری ارسال:</strong> خرید بالای ۵ میلیون تومان ارسال رایگان دارد و خرید کمتر، پس‌کرایه است. بیشتر کالاهای این فهرست به‌تنهایی هم ارسال رایگان دارند.</span></div>
  ${pager(1, 1)}`;
  return subPage('علاقه‌مندی‌ها', 'account/favorites/', body);
}

/* ================= مقایسه ================= */
function compare() {
  const list = ['p1', 'p19', 'p15'].map(productById);
  const best = list.reduce((a, b) => (b.price < a.price ? b : a));
  const row = (label, cells) => `<tr><th>${label}</th>${cells.map(c =>
    `<td${c && c.best ? ' class="best"' : ''}>${c && c.t !== undefined ? c.t : c}</td>`).join('')}</tr>`;
  const body = `${head('مقایسه‌ی کالاها', 'سه کالای لوازم خانگی بزرگ را کنار هم گذاشته‌ایم. کمترین قیمت هر ردیف با رنگ سبز مشخص است.',
    `<a class="btn btn--line" href="${url('category/')}">${icon('plus')} افزودن کالای دیگر</a>`)}
  <div class="tbl-wrap"><table class="tbl cmp">
    <thead><tr><th>کالا</th>${list.map(p => `<th>
      <img src="${img(p.img)}" alt="">
      <a href="${url('product/')}" style="display:block;margin-top:10px;line-height:1.7">${p.name}</a>
      <span class="small muted">${p.brand}</span></th>`).join('')}</tr></thead>
    <tbody>
      ${row('قیمت بهترین پیشنهاد', list.map(p => ({ t: toman(p.price), best: p.price === Math.min(...list.map(x => x.price)) })))}
      ${row('امتیاز خریداران', list.map(p => `${stars(p.rating)} ${fa(p.rating)} از ${fa(p.reviews)} نظر`))}
      ${row('فروشنده‌ی بهترین پیشنهاد', list.map(p => sellerById(p.offers[0].seller).name))}
      ${row('تعداد فروشنده', list.map(p => fa(p.offers.length) + ' فروشنده'))}
      ${row('زمان ارسال بهترین پیشنهاد', list.map(p => p.offers[0].ship))}
      ${row('گارانتی', list.map(p => p.offers[0].warranty))}
      ${row('خرید اقساطی', list.map(p => p.tag === 'خرید اقساطی' ? 'دارد، با بانک تجارت، بانک مهر، دیجی‌پی و تارا' : 'دارد، با بانک تجارت، بانک مهر، دیجی‌پی و تارا'))}
      ${row('مشخصات اصلی', list.map(p => p.specs.map(([k, v]) => `${k}: ${v}`).join(' · ')))}
      <tr><th>خرید</th>${list.map(p => `<td>
        <button class="btn ${p.id === best.id ? 'btn--primary' : 'btn--navy'}" type="button" data-add-cart style="min-height:44px">افزودن به سبد</button>
        <div class="mt-s"><button class="link" type="button" data-demo-toast="کالا از مقایسه برداشته شد." style="background:none;border:0;border-bottom:1.5px solid currentColor;padding:0">حذف از مقایسه</button></div>
      </td>`).join('')}</tr>
    </tbody></table></div>
  <p class="small muted mt-s">قیمت و موجودی هر کالا زنده است و از پیشنهاد فروشنده‌های همان کالا خوانده می‌شود. ارسال هر سه کالا رایگان است، چون مبلغشان بالای ۵ میلیون تومان است.</p>
  <div class="alert alert--info mt"><span>${icon('scale')} <strong>پیشنهاد ما:</strong> اگر فضای آشپزخانه‌تان بزرگ است، یخچال ساید بای ساید اسنوا گنجایش بیشتری دارد. برای بودجه‌ی کمتر، یخچال دوو همان کار را با قیمت پایین‌تری انجام می‌دهد.</span></div>`;
  return subPage('مقایسه‌ی کالاها', 'account/compare/', body);
}

/* ================= باشگاه ================= */
function club() {
  const mission = (ic, t, d, pts, done) => `<div class="mission">
    <span class="ic">${icon(ic)}</span>
    <div style="flex:1;min-width:0"><strong style="color:var(--navy)">${t}</strong>
    <div class="small muted">${d}</div>
    ${done ? '' : `<div class="prog" style="max-width:320px"><i style="width:0%"></i></div>`}</div>
    ${done ? badge('انجام شد، +' + fa(pts) + ' امتیاز', 'ok') : badge(fa(pts) + ' امتیاز', 'orange')}</div>`;
  const body = `${STYLE}
  <div class="hero-card mb">
    <p class="eyebrow eyebrow--light" style="margin-bottom:10px">باشگاه مشتریان دوسر سود</p>
    <h2>موجودی شما: ${fa(185)} امتیاز</h2>
    <p>هر امتیاز ${toman(1000)} ارزش دارد؛ یعنی ${toman(185000)} اعتبار خرید دارید و در هر سفارش تا ۲۰٪ مبلغ آن را می‌توانید با امتیاز بپردازید. سطح شما نقره‌ای است.</p>
    <div class="row mt"><a class="btn btn--primary" href="${url('category/')}">خرید با امتیاز باشگاه</a>
    <span class="badge badge--orange">${fa(1350)} امتیاز در انتظار قطعی شدن</span></div>
  </div>
  <div class="grid grid--4 mb">
    ${statCard('امتیاز قابل استفاده', fa(185), 'معادل ' + toman(185000))}
    ${statCard('در انتظار قطعی شدن', fa(1350), 'پس از مهلت ۷ روزه‌ی مرجوعی')}
    ${statCard('امتیاز تجمعی و سطح', fa(250), 'سطح نقره‌ای، از ۲۰۰ امتیاز')}
    ${statCard('نزدیک به انقضا', fa(40) + ' امتیاز', 'تا ۳۰ روز دیگر، خبرتان می‌کنیم')}
  </div>
  <div class="card mb">
    <div class="row row--between"><h2 style="font-size:18px">راه شما تا سطح طلایی</h2>${badge('سطح طلایی از ۵۰۰ امتیاز تجمعی', 'orange')}</div>
    <div class="prog" role="img" aria-label="۲۵۰ امتیاز از ۵۰۰ امتیاز سطح طلایی"><i style="width:50%"></i></div>
    <p class="small muted">${fa(250)} امتیاز از ${fa(500)} امتیاز را دارید. امتیازهای در انتظار خریدهای اخیرتان که قطعی شود، به سطح طلایی می‌رسید و مزیت‌های آن سطح برایتان فعال می‌شود.</p>
  </div>
  <div class="grid grid--2">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:6px">مأموریت‌های امتیازی</h2>
      ${mission('user', 'کامل کردن پروفایل', 'نام، ایمیل و تاریخ تولدتان کامل است.', 20, true)}
      ${mission('msg', 'نظر برای کالای خریداری‌شده', 'برای فرش مشهد نظرتان ثبت و تأیید شد.', 5, true)}
      ${mission('star', 'نظر همراه با عکس', 'برای یخچال اسنوا نظر عکس‌دار بنویسید.', 10, false)}
      ${mission('users', 'دعوت از دوستان', 'پس از اولین خرید دوستتان، هر دو نفر ۵۰ امتیاز می‌گیرید.', 50, false)}
      <div class="field mt-s"><label for="invite">پیوند دعوت شما</label>
        <div class="input-wrap"><input class="input lat" id="invite" value="https://2sarsod.com/invite/sara4831" readonly dir="ltr" style="text-align:left;padding-left:100px">
        <button class="btn btn--navy" type="button" data-demo-toast="پیوند دعوت شما کپی شد." style="position:absolute;left:6px;top:6px;min-height:36px;padding:0 16px">کپی</button></div></div>
    </div>
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:12px">قواعد باشگاه، شفاف و یک‌جا</h2>
      <div class="kv"><span>امتیاز هر خرید</span><b>هر ۱۰۰ هزار تومان خرید، ۱ امتیاز</b></div>
      <div class="kv"><span>ارزش هر امتیاز</span><b>${toman(1000)}</b></div>
      <div class="kv"><span>استفاده در هر سفارش</span><b>تا ۲۰٪ مبلغ سفارش</b></div>
      <div class="kv"><span>سقف موجودی</span><b>${fa(5000)} امتیاز</b></div>
      <div class="kv"><span>اعتبار هر امتیاز</span><b>۱۲ ماه، با یادآوری پیش از انقضا</b></div>
      <div class="kv"><span>کش‌بک هر سفارش</span><b>۲٪ مبلغ، تا سقف ${toman(500000)}، به کیف پول</b></div>
      <p class="small muted mt-s">امتیاز و کش‌بک پس از پایان مهلت ۷ روزه‌ی مرجوعی قطعی می‌شود. با لغو یا مرجوعی، امتیاز همان خرید کم و امتیاز خرج‌شده برگردانده می‌شود.</p>
    </div>
  </div>
  <div class="card mt">
    <div class="row row--between"><h2 style="font-size:18px">سوت نقره‌ی شما</h2>${badge(fa(2340) + ' سوت، برابر ' + fa(2) + ' گرم نقره و ' + fa(340) + ' سوت', 'orange')}</div>
    <p class="small muted" style="line-height:2">${SILVER.earn} ${SILVER.rate} ${SILVER.card}</p>
    <div class="silver-cards">
      <div class="silver-card"><span>کارت نقره‌ی دوسر سود</span><b>۱ گرم نقره</b><span>در کیف پول نقره‌ی شما</span></div>
      <div class="silver-card"><span>کارت نقره‌ی دوسر سود</span><b>۱ گرم نقره</b><span>در کیف پول نقره‌ی شما</span></div>
      <div class="silver-card"><span>سوت‌های در راه کارت بعدی</span><b>${fa(340)} سوت</b><span>از ${fa(1000)} سوت تا کارت یک‌گرمی بعدی</span></div>
    </div>
    <div class="prog" role="img" aria-label="۳۴۰ سوت از ۱۰۰۰ سوت کارت نقره‌ی بعدی"><i style="width:34%"></i></div>
    <p class="small muted" style="line-height:2">${SILVER.pickup} ${SILVER.sell} ${SILVER.fee}</p>
    <div class="row mt-s"><a class="btn btn--navy" href="${url('account/wallet/')}">کیف پول نقره‌ی من</a>
    <a class="btn btn--line" href="${url('loyalty/silver/')}">سوت نقره چطور کار می‌کند؟</a></div>
  </div>
  <h2 class="st">تاریخچه‌ی امتیاز و کش‌بک</h2>
  <div class="tbl-wrap"><table class="tbl ac-tx-table ac-club-table">
    <thead><tr><th>تاریخ</th><th>دلیل</th><th>امتیاز</th><th>کش‌بک کیف پول</th><th>وضعیت</th></tr></thead>
    <tbody>
      <tr><td>۱۱ آذر ۱۴۰۵</td><td>خرید یخچال ساید بای ساید اسنوا، سفارش DS-10482</td><td class="plus">+${fa(920)}</td><td class="plus">+${toman(500000)}</td><td>${badge('در انتظار قطعی شدن', 'warn')}</td></tr>
      <tr><td>۱۲ آذر ۱۴۰۵</td><td>خرید مبل راحتی چوبینه، سفارش DS-10503</td><td class="plus">+${fa(285)}</td><td class="plus">+${toman(500000)}</td><td>${badge('در انتظار قطعی شدن', 'warn')}</td></tr>
      <tr><td>۱۱ آذر ۱۴۰۵</td><td>خرید سرویس غذاخوری، روتختی و قهوه‌ساز، سفارش DS-10491</td><td class="plus">+${fa(145)}</td><td class="plus">+${toman(290000)}</td><td>${badge('در انتظار قطعی شدن', 'warn')}</td></tr>
      <tr><td>۹ آذر ۱۴۰۵</td><td>خرید فرش ماشینی فرش مشهد، سفارش DS-10377</td><td class="plus">+${fa(215)}</td><td class="plus">+${toman(430000)}</td><td>${badge('قطعی شد', 'ok')}</td></tr>
      <tr><td>۵ آذر ۱۴۰۵</td><td>استفاده از امتیاز در سفارش فرش</td><td class="minus">−${fa(65)}</td><td>ـ</td><td>${badge('خرج شد')}</td></tr>
      <tr><td>۳ آذر ۱۴۰۵</td><td>مأموریت کامل کردن پروفایل و نظر تأییدشده</td><td class="plus">+${fa(25)}</td><td>ـ</td><td>${badge('قطعی شد', 'ok')}</td></tr>
    </tbody></table></div>`;
  return subPage('باشگاه مشتریان من', 'account/club/', body);
}

/* ================= کیف پول ================= */
function wallet() {
  const body = `${STYLE}
  <div class="grid grid--2 mb">
    <div class="hero-card">
      <p class="eyebrow eyebrow--light" style="margin-bottom:10px">کیف پول دوسر سود</p>
      <h2>موجودی شما: ${toman(680000)}</h2>
      <p>در صفحه‌ی پرداخت، همه یا بخشی از مبلغ سفارش را با کیف پول بپردازید. کش‌بک خریدها و بازگشت وجه هم، اگر خودتان بخواهید، به همین کیف پول می‌نشیند.</p>
      <div class="row mt"><span class="badge badge--orange">${toman(1290000)} کش‌بک در انتظار نشستن</span></div>
    </div>
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:12px">شارژ کیف پول</h2>
      <form data-demo-form data-toast="برای شارژ کیف پول به درگاه بانکی می‌روید.">
        <div class="row mb" style="gap:8px">
          ${[200000, 500000, 1000000, 2000000].map(v => `<button class="chip${v === 500000 ? ' on' : ''}" type="button" data-demo-toast="مبلغ شارژ ${toman(v)} انتخاب شد.">${toman(v)}</button>`).join('')}
        </div>
        <div class="field"><label for="wl-amt">مبلغ دلخواه (تومان)</label>
          <input class="input" id="wl-amt" inputmode="numeric" value="۵۰۰٬۰۰۰">
          <p class="hint">شارژ از ${toman(10000)} تا ${toman(50000000)} ممکن است و سقف موجودی کیف پول ${toman(100000000)} است.</p></div>
        <button class="btn btn--primary btn--block" type="submit">شارژ از درگاه بانکی</button>
      </form>
    </div>
  </div>
  <div class="card mb">
    <div class="row row--between"><h2 style="font-size:18px">کیف پول نقره</h2>${badge(fa(2) + ' کارت یک‌گرمی · ' + fa(340) + ' سوت در راه', 'orange')}</div>
    <p class="small muted" style="line-height:2">${SILVER.wallet} ${SILVER.earn} ${SILVER.rate} ${SILVER.card}</p>
    <div class="silver-cards">
      <div class="silver-card"><span>کارت نقره‌ی دوسر سود</span><b>۱ گرم نقره</b><span>در کیف پول نقره‌ی شما</span></div>
      <div class="silver-card"><span>کارت نقره‌ی دوسر سود</span><b>۱ گرم نقره</b><span>در کیف پول نقره‌ی شما</span></div>
      <div class="silver-card"><span>سوت‌های در راه کارت بعدی</span><b>${fa(340)} سوت</b><span>از ${fa(1000)} سوت تا کارت یک‌گرمی بعدی</span></div>
    </div>
    <p class="small muted" style="line-height:2">${SILVER.pickup} ${SILVER.sell} ${SILVER.fee}</p>
    <div class="row mt-s">
      <button class="btn btn--navy" type="button" data-demo-toast="درخواست تحویل فیزیکی کارت نقره از نمایندگی معرفی‌شده ثبت شد.">تحویل فیزیکی کارت نقره</button>
      <button class="btn btn--line" type="button" data-demo-toast="فروش نقره به پلتفرم با کارمزد ۱۰٪ و نشستن مبلغ در کیف پول انتخاب شد.">فروش نقره، مبلغ در کیف پول بماند (کارمزد ۱۰٪)</button>
      <button class="btn btn--line" type="button" data-demo-toast="فروش نقره به پلتفرم و گرفتن نقدی مبلغ با کارمزد ۱۵٪ انتخاب شد.">فروش نقره و گرفتن نقدی (کارمزد ۱۵٪)</button>
      <a class="btn btn--line" href="${url('loyalty/silver/')}">سوت نقره چطور کار می‌کند؟</a>
    </div>
  </div>
  <h2 class="st">تراکنش‌های کیف پول</h2>
  <div class="tbl-wrap"><table class="tbl ac-tx-table ac-wallet-table">
    <thead><tr><th>تاریخ</th><th>دلیل</th><th>مبلغ</th><th>مانده پس از تراکنش</th></tr></thead>
    <tbody>
      <tr><td>۹ آذر ۱۴۰۵</td><td>پرداخت بخشی از سفارش یخچال اسنوا، DS-10482</td><td class="minus">−${toman(200000)}</td><td>${toman(680000)}</td></tr>
      <tr><td>۹ آذر ۱۴۰۵</td><td>کش‌بک ۲٪ خرید فرش مشهد، سفارش DS-10377</td><td class="plus">+${toman(430000)}</td><td>${toman(880000)}</td></tr>
      <tr><td>۸ آذر ۱۴۰۵</td><td>بازگشت وجه سفارش لغوشده به کیف پول، به انتخاب خودتان</td><td class="plus">+${toman(250000)}</td><td>${toman(450000)}</td></tr>
      <tr><td>۷ آذر ۱۴۰۵</td><td>شارژ کیف پول از درگاه بانکی</td><td class="plus">+${toman(200000)}</td><td>${toman(200000)}</td></tr>
    </tbody></table></div>
  <div class="alert alert--info mt"><span>${icon('info')} <strong>برداشت از کیف پول</strong> به شبای هم‌نام خودتان و پس از تأیید هویت سطح ۲ انجام می‌شود و حداکثر تا ۳ روز کاری می‌نشیند. برای فعال کردنش از <a class="link" href="${url('account/profile/')}">پروفایل</a> کد ملی و تاریخ تولدتان را ثبت کنید.</span></div>`;
  return subPage('کیف پول', 'account/wallet/', body);
}

/* ================= کارت هدیه ================= */
function giftCards() {
  const body = `${head('کارت هدیه‌های من', 'کارت‌های هدیه‌ی شما این‌جاست؛ در صفحه‌ی پرداخت کد کارت را وارد کنید تا مبلغش از سفارش کم شود.',
    `<a class="btn btn--line" href="${url('gift-card/')}">${icon('gift')} خرید کارت هدیه برای عزیزانتان</a>`)}
  <div class="grid grid--2 mb">
    <div class="gift">
      <div class="row row--between" style="position:relative;z-index:1"><strong>کارت هدیه‌ی دوسر سود</strong>${badge('فعال', 'ok')}</div>
      <p class="amt mt-s" style="position:relative;z-index:1">${toman(2000000)}</p>
      <p class="small" style="position:relative;z-index:1;color:#C9D6E8">مانده‌ی کارت: ${toman(1350000)} · اعتبار تا ۳۰ اسفند ۱۴۰۶</p>
      <p class="small mt-s" style="position:relative;z-index:1">کد کارت: <span class="lat" dir="ltr">DSG-4821-••</span></p>
    </div>
    <div class="gift used">
      <div class="row row--between"><strong>کارت هدیه‌ی دوسر سود</strong>${badge('استفاده‌شده')}</div>
      <p class="amt mt-s">${toman(1000000)}</p>
      <p class="small muted">در سفارش فرش مشهد، DS-10377، به‌طور کامل استفاده شد.</p>
      <p class="small muted mt-s">کد کارت: <span class="lat" dir="ltr">DSG-1930-••</span></p>
    </div>
  </div>
  <div class="grid grid--2">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:12px">فعال‌سازی کارت هدیه‌ی تازه</h2>
      <form data-demo-form data-toast="کارت هدیه به حساب شما اضافه شد.">
        <div class="field"><label for="gc-code">کد کارت هدیه</label>
          <input class="input lat" id="gc-code" dir="ltr" style="text-align:left" placeholder="DSG-____-____"></div>
        <div class="field"><label for="gc-pin">رمز کارت</label>
          <input class="input" id="gc-pin" inputmode="numeric" placeholder="رمز چهاررقمی روی کارت"></div>
        <button class="btn btn--primary btn--block" type="submit">فعال‌سازی و افزودن به حساب</button>
      </form>
    </div>
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:10px">خوب است بدانید</h2>
      <div class="kv"><span>استفاده در چند سفارش</span><b>بله، تا تمام شدن مانده‌ی کارت</b></div>
      <div class="kv"><span>ترکیب با کیف پول و امتیاز</span><b>بله، سهم هر کدام جدا دیده می‌شود</b></div>
      <div class="kv"><span>خرید اقساطی با کارت هدیه</span><b>مبلغ کارت از مبلغ اعتبار کم می‌شود</b></div>
      <p class="small muted mt-s">اگر سفارشی را که با کارت هدیه پرداخته‌اید برگردانید، مبلغ کارت به همان کارت برمی‌گردد.</p>
    </div>
  </div>`;
  return subPage('کارت هدیه‌های من', 'account/gift-cards/', body);
}

/* ================= نظرها و پرسش‌ها ================= */
function reviews() {
  const body = `${head('نظرها و پرسش‌های من', 'نظرهایتان به خریداران دیگر کمک می‌کند خانه‌شان را بهتر بچینند. نظر تأییدشده ۵ امتیاز و نظر همراه با عکس ۱۰ امتیاز باشگاه دارد.')}
  ${tabs([['mine', 'نظرهای من'], ['waiting', 'منتظر نظر شما'], ['qa', 'پرسش‌های من']], 'نظرها و پرسش‌ها')}
  ${panel('mine', `<article class="ocard">
      <div class="row" style="align-items:flex-start">${itemRow(['p9', 1, 's4']).replace('class="irow"', 'class="irow" style="flex:1;border:0;padding:0"')}
      ${badge('منتشر شد', 'ok')}</div>
      <p class="mt-s">${stars(5)} <strong style="color:var(--navy)">رنگش دقیقاً همان است که در آریس دیدم</strong></p>
      <p class="muted">با آریس فرش را روی کف پذیرایی دیدم و بعد خریدم. رنگ زمینه همان سرمه‌ای عکس است و بافتش روی کف سر نمی‌خورد. با مبل طوسی ما خیلی خوب ست شد.</p>
      <p class="small muted mt-s">ثبت در ۱۰ آذر ۱۴۰۵ · خرید تأییدشده · فروشنده: فرش‌سرای نقش جهان · +۵ امتیاز باشگاه</p>
      <div class="row mt-s">
        <button class="btn btn--line" type="button" data-demo-toast="فرم ویرایش نظر باز شد.">ویرایش نظر</button>
        <button class="btn btn--line" type="button" data-demo-toast="عکس به نظرتان اضافه شد و ۵ امتیاز دیگر می‌گیرید.">افزودن عکس، ۵ امتیاز دیگر</button>
      </div></article>`, true)}
  ${panel('waiting', `<article class="ocard">
      ${itemRow(['p1', 1, 's5'])}
      <p class="muted small">یخچال‌تان ۱۱ آذر تحویل داده شد. تجربه‌تان از آن، به خانواده‌های دیگر برای انتخاب کمک می‌کند.</p>
      <form data-demo-form data-toast="نظرتان ثبت شد و پس از بررسی منتشر می‌شود." class="mt">
        <div class="field"><label>امتیاز شما به این کالا</label>
          <div class="row" style="gap:6px">${[1, 2, 3, 4, 5].map(n =>
            `<button class="icon-btn" type="button" data-demo-toast="امتیاز ${fa(n)} از ۵ انتخاب شد." aria-label="${fa(n)} ستاره" style="color:#E8A33D;font-size:19px">★</button>`).join('')}</div></div>
        <div class="field"><label for="rv-title">عنوان نظر</label>
          <input class="input" id="rv-title" placeholder="مثلاً: جادار و بی‌صدا"></div>
        <div class="field"><label for="rv-text">متن نظر</label>
          <textarea class="input" id="rv-text" placeholder="از کیفیت، ارسال و برخورد فروشنده بنویسید."></textarea></div>
        <div class="field"><label for="rv-photo">عکس کالا در خانه‌ی شما، تا ۵ عکس</label>
          <input class="input" id="rv-photo" type="file" accept="image/*" multiple>
          <p class="hint">نظر همراه با عکس ۱۰ امتیاز باشگاه دارد.</p></div>
        <button class="btn btn--primary" type="submit">ثبت نظر</button>
      </form></article>`)}
  ${panel('qa', `
    <article class="ocard">
      ${itemRow(['p4', 1, 's3'])}
      <p class="mt-s"><strong style="color:var(--navy)">پرسش شما:</strong> پارچه‌ی مبل ضدلک است؟ برای خانه‌ای که بچه‌ی کوچک دارد مناسب است؟</p>
      <p class="muted mt-s"><strong style="color:var(--navy)">پاسخ مبلمان چوبینه:</strong> بله، پارچه ضدلک است و لکه‌ی چای و آبمیوه با دستمال مرطوب پاک می‌شود. برای خانه‌ی بچه‌دار انتخاب خوبی است.</p>
      <p class="small muted mt-s">پرسیده‌شده در ۱۱ آذر ۱۴۰۵ · پاسخ در همان روز ${badge('پاسخ داده شد', 'ok')}</p>
    </article>
    <article class="ocard">
      ${itemRow(['p12', 1, 's6'])}
      <p class="mt-s"><strong style="color:var(--navy)">پرسش شما:</strong> نور لوستر برای پذیرایی ۳۰ متری کافی است یا آباژور هم لازم می‌شود؟</p>
      <p class="small muted mt-s">پرسیده‌شده در ۱۲ آذر ۱۴۰۵ · فروشنده تا ۴۸ ساعت پاسخ می‌دهد و خبرتان می‌کنیم. ${badge('منتظر پاسخ فروشنده', 'warn')}</p>
    </article>`)}`;
  return subPage('نظرها و پرسش‌های من', 'account/reviews/', body);
}

/* ================= تیکت‌ها ================= */
function tickets() {
  const ticket = (id, t, when, status, kind) => `<article class="ocard ac-ticket" style="margin-bottom:10px;padding:16px 18px">
    <div class="row row--between"><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)"><a href="#ticket-thread">${t}</a></strong>${badge(status, kind)}</div>
    <p class="small muted mt-s">شماره‌ی پیگیری: <span class="lat" dir="ltr">${id}</span> · ${when}</p></article>`;
  const body = `${head('تیکت و پشتیبانی', 'پشتیبانی دوسر سود شبانه‌روزی و همه‌ی روزهای هفته پاسخ‌گوی شماست: تلفن، گفت‌وگوی آنلاین و تیکت.')}
  <div class="alert alert--ok mb"><span>${icon('phone')} <strong>اگر عجله دارید</strong> با <a class="link" href="tel:+982182802984">۰۲۱۸۲۸۰۲۹۸۰ تا ۸۴</a> تماس بگیرید؛ هر ساعت از شبانه‌روز پاسخ می‌دهیم.</span></div>
  <div class="grid grid--2">
    <div>
      <h2 style="font-size:18px;margin-bottom:14px">تیکت‌های شما</h2>
      ${ticket('TK-8841', 'زمان تحویل مبل راحتی', '۱۲ آذر ۱۴۰۵', 'پاسخ داده شد', 'ok')}
      ${ticket('TK-8790', 'پرسش درباره‌ی خرید اقساطی یخچال', '۹ آذر ۱۴۰۵', 'بسته شد', '')}
      ${ticket('TK-8712', 'تغییر بازه‌ی تحویل سفارش فرش', '۳ آذر ۱۴۰۵', 'بسته شد', '')}
      <div class="card mt" id="ticket-thread">
        <h2 style="font-size:18px;margin-bottom:12px">گفت‌وگوی تیکت TK-8841</h2>
        <div class="thread">
          <p class="bubble bubble--me">سلام، مبل راحتی را برای خانه‌ی اصفهان سفارش داده‌ام. روز تحویلش مشخص شده است؟ چون باید آن روز خانه باشیم.</p>
          <p class="bubble">سلام سارا خانم، سفارش شما در حال آماده‌سازی است و فروشنده تا دو روز دیگر روز و بازه‌ی تحویل را در جزئیات سفارش ثبت می‌کند. همان لحظه پیامک و اعلان برایتان می‌آید تا برنامه‌تان را بچینید.</p>
          <p class="bubble bubble--me">ممنونم، منتظر پیامک می‌مانم.</p>
        </div>
        <form data-demo-form data-toast="پیامتان در همین تیکت ثبت شد." class="mt-s">
          <div class="field"><label for="tk-reply">پاسخ شما در همین تیکت</label>
            <textarea class="input" id="tk-reply" placeholder="پیامتان را بنویسید."></textarea></div>
          <button class="btn btn--navy" type="submit">ارسال پاسخ</button>
        </form>
      </div>
    </div>
    <div class="card" style="align-self:start">
      <h2 style="font-size:18px;margin-bottom:12px">تیکت تازه</h2>
      <form data-demo-form data-toast="تیکت شما ثبت شد و شماره‌ی پیگیری‌اش پیامک شد.">
        <div class="field"><label for="tk-topic">موضوع</label>
          <select class="input" id="tk-topic">
            <option>سفارش و ارسال</option><option>پرداخت و کیف پول</option><option>مرجوعی و گارانتی</option>
            <option>خرید اقساطی</option><option>کالا و فروشنده</option><option>حساب کاربری</option><option>مشکل فنی</option><option>سایر</option>
          </select></div>
        <div class="field"><label for="tk-order">سفارش مربوط، اگر هست</label>
          <select class="input" id="tk-order">
            <option>به سفارش خاصی مربوط نیست</option>
            ${ORDERS.map(o => `<option>سفارش ${o.id}، ${o.date}</option>`).join('')}
          </select></div>
        <div class="field"><label for="tk-text">متن پیام</label>
          <textarea class="input" id="tk-text" placeholder="هر چه کامل‌تر بنویسید، زودتر به نتیجه می‌رسیم."></textarea></div>
        <div class="field"><label for="tk-file">پیوست، اگر لازم است</label>
          <input class="input" id="tk-file" type="file">
          <p class="hint">عکس یا فایل تا ۱۰ مگابایت.</p></div>
        <button class="btn btn--primary btn--block" type="submit">ثبت تیکت</button>
      </form>
    </div>
  </div>`;
  return subPage('تیکت و پشتیبانی', 'account/tickets/', body);
}

/* ================= اعلان‌ها ================= */
function notifications() {
  const notif = (ic, t, d, when, unread, href) => `<div class="notif${unread ? ' unread' : ''}">
    <span class="dot${unread ? '' : ' read'}" aria-hidden="true"></span>
    <span class="ic">${icon(ic)}</span>
    <div style="flex:1;min-width:0"><strong>${t}</strong><span class="small muted">${d}</span>
    <div class="mt-s"><a class="link" href="${url(href)}">دیدن جزئیات</a></div></div>
    <span class="small muted">${when}</span></div>`;
  const sw = (t, d, on) => `<div class="switch-row"><div><strong>${t}</strong><span class="small muted">${d}</span></div>
    <label class="switch"><input type="checkbox" ${on ? 'checked' : ''} aria-label="${t}"><span class="tr"></span></label></div>`;
  const body = `${head('اعلان‌ها', '۳ اعلان خوانده‌نشده دارید. اعلان‌ها تا ۹۰ روز در حساب شما می‌مانند.',
    `<button class="btn btn--line" type="button" data-demo-toast="همه‌ی اعلان‌ها خوانده‌شده شدند.">همه خوانده شود</button>`)}
  ${notif('truck', 'سفارش شما ارسال شد', 'سرویس غذاخوری، روتختی و قهوه‌ساز از فروشنده‌ها حرکت کرد و در راه تهران است.', 'امروز، ۰۹:۱۵', true, 'account/order/')}
  ${notif('msg', 'پشتیبانی به تیکت شما پاسخ داد', 'درباره‌ی زمان تحویل مبل راحتی پاسخ تازه‌ای در تیکت TK-8841 هست.', 'امروز، ۰۸:۴۰', true, 'account/tickets/')}
  ${notif('tag', 'قیمت علاقه‌مندی شما کمتر شد', 'جاروی رباتیک پارس خزر ارزان‌تر از روزی است که ذخیره‌اش کردید.', 'دیروز', true, 'account/favorites/')}
  ${notif('star', 'امتیاز خرید فرش قطعی شد', '۲۱۵ امتیاز باشگاه و ۴۳۰ هزار تومان کش‌بک به حساب شما نشست.', '۹ آذر', false, 'account/club/')}
  ${notif('check', 'یخچال شما تحویل داده شد', 'سفارش DS-10482 تحویل شد. تا ۱۸ آذر برای مرجوعی فرصت دارید و نظرتان به دیگران کمک می‌کند.', '۱۱ آذر', false, 'account/order/')}
  ${notif('gift', 'کارت هدیه‌ی شما فعال است', 'مانده‌ی کارت هدیه‌تان ۱٬۳۵۰٬۰۰۰ تومان است و تا پایان اسفند ۱۴۰۶ اعتبار دارد.', '۵ آذر', false, 'account/gift-cards/')}
  <div class="card mt">
    <h2 style="font-size:18px;margin-bottom:6px">تنظیم اطلاع‌رسانی</h2>
    <p class="small muted mb">پیام‌های خدماتی مثل وضعیت سفارش و کد ورود همیشه می‌رسد. بقیه را خودتان انتخاب کنید.</p>
    ${sw('پیامک وضعیت سفارش و مرجوعی', 'ثبت، ارسال، تحویل و بازگشت پول', true)}
    ${sw('ایمیل فاکتور و رسیدها', 'فاکتور هر سفارش و رسید پرداخت', true)}
    ${sw('اعلان باشگاه و کیف پول', 'قطعی شدن امتیاز، کش‌بک و نزدیک شدن انقضا', true)}
    ${sw('افت قیمت علاقه‌مندی‌ها', 'وقتی کالای ذخیره‌شده‌تان ارزان‌تر شود', true)}
    ${sw('خبرنامه و پیشنهادها', 'پیشنهادهای شگفت‌انگیز و جشنواره‌ها، فقط با اجازه‌ی شما', false)}
  </div>`;
  return subPage('اعلان‌ها', 'account/notifications/', body);
}

/* ================= پروفایل ================= */
function profile() {
  const body = `${head('پروفایل و تنظیمات', 'اطلاعاتتان را این‌جا کامل و به‌روز نگه دارید تا خرید و تحویل برایتان ساده‌تر شود.')}
  <div class="grid grid--2">
    <div class="card">
      <div class="row mb"><span class="avatar" style="width:64px;height:64px;font-size:26px">س</span>
        <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:18px">سارا محمدی</strong>
        <div class="small muted">عضو باشگاه نقره‌ای از آذر ۱۴۰۵</div></div>
        <button class="btn btn--line" type="button" data-demo-toast="عکس پروفایل شما به‌روز شد." style="margin-right:auto">تغییر عکس</button></div>
      <form id="pf-form" data-demo-form data-toast="اطلاعات پروفایل شما ذخیره شد.">
        <div class="grid grid--2">
          <div class="field"><label for="pf-name">نام</label><input class="input" id="pf-name" value="سارا"></div>
          <div class="field"><label for="pf-family">نام خانوادگی</label><input class="input" id="pf-family" value="محمدی"></div>
        </div>
        <div class="field"><label for="pf-mobile">شماره‌ی موبایل، نام کاربری حساب شما</label>
          <div class="row" style="flex-wrap:nowrap"><input class="input" id="pf-mobile" value="۰۹۱۲ ـــ ۴۸۳۱" readonly>
          <button class="btn btn--line" type="button" data-demo-toast="کد تأیید به شماره‌ی تازه پیامک می‌شود.">تغییر شماره</button></div>
          <p class="hint">تغییر شماره با کد پیامکی به شماره‌ی تازه انجام می‌شود.</p></div>
        <div class="field"><label for="pf-email">ایمیل ${badge('تأییدشده', 'ok')}</label>
          <input class="input lat" id="pf-email" dir="ltr" style="text-align:left" value="sara.mohammadi@example.com">
          <p class="hint">فاکتور و رسید سفارش‌ها به همین ایمیل می‌آید.</p></div>
        <div class="grid grid--2">
          <div class="field"><label for="pf-national">کد ملی، اختیاری</label>
            <input class="input" id="pf-national" inputmode="numeric" placeholder="فقط برای خرید اقساطی و فاکتور رسمی لازم است"></div>
          <div class="field"><label for="pf-birth">تاریخ تولد</label>
            <input class="input" id="pf-birth" placeholder="مثلاً: ۱۴ اردیبهشت ۱۳۷۲"></div>
        </div>
        <div class="switch-row">
          <div><strong>خبرنامه‌ی دوسر سود</strong><span class="small muted">پیشنهادهای شگفت‌انگیز و راهنمای چیدن خانه، هفته‌ای یک بار</span></div>
          <label class="switch"><input type="checkbox" checked aria-label="خبرنامه"><span class="tr"></span></label>
        </div>
        <button class="btn btn--primary ac-hide-m mt" type="submit">ذخیره‌ی اطلاعات</button>
      </form>
    </div>
    <div>
      <div class="card mb">
        <h2 style="font-size:18px;margin-bottom:10px">سطح تأیید هویت شما</h2>
        <div class="kv"><span>سطح ۱، تأیید موبایل</span><b class="plus">انجام شده است</b></div>
        <div class="kv"><span>سطح ۲، کد ملی و تاریخ تولد</span><b>برداشت از کیف پول و فاکتور رسمی را باز می‌کند</b></div>
        <div class="kv"><span>سطح ۳، کارت ملی و عکس چهره</span><b>برای خرید اقساطی، طبق روال ارائه‌دهنده‌ی اعتبار</b></div>
        <p class="small muted mt-s">کد ملی در خرید نقدی معمولی از شما خواسته نمی‌شود.</p>
      </div>
      <div class="card">
        <h2 style="font-size:18px;margin-bottom:10px">میانبرهای حساب</h2>
        <div class="kv"><span>نشانی پیش‌فرض</span><b>خانه، تهران، سعادت‌آباد</b></div>
        <div class="kv"><span>موجودی کیف پول</span><b>${toman(680000)}</b></div>
        <div class="kv"><span>امتیاز باشگاه</span><b>${fa(185)} امتیاز، سطح نقره‌ای</b></div>
        <div class="row mt-s">
          <a class="btn btn--line" href="${url('account/addresses/')}">نشانی‌ها</a>
          <a class="btn btn--line" href="${url('account/security/')}">امنیت و رمز عبور</a>
          <button class="btn btn--line" type="button" data-demo-toast="گزارش خرید شما آماده و دانلود شد.">${icon('download')} گزارش خرید من</button>
        </div>
      </div>
    </div>
  </div>
  <div class="m-actionbar"><button class="btn btn--primary" type="submit" form="pf-form">ذخیره‌ی اطلاعات</button></div>`;
  return subPage('پروفایل و تنظیمات', 'account/profile/', body);
}

/* ================= امنیت ================= */
function security() {
  const device = (ic, name, info, current) => `<div class="device">
    <span class="ic" style="width:44px;height:44px;border-radius:12px;background:var(--tint);display:grid;place-items:center;color:var(--steel)">${icon(ic)}</span>
    <div style="flex:1;min-width:0"><strong style="color:var(--navy)">${name}</strong>
    <div class="small muted">${info}</div></div>
    ${current ? badge('دستگاه فعلی شما', 'ok') : `<button class="btn btn--line" type="button" data-demo-toast="این دستگاه از حساب شما خارج شد.">خروج این دستگاه</button>`}
  </div>`;
  const body = `${head('امنیت و رمز عبور', 'ورود به حساب شما با موبایل و کد پیامکی است؛ اگر رمز هم بگذارید، با رمز هم می‌توانید وارد شوید.')}
  <div class="grid grid--2">
    <div class="card">
      <h2 style="font-size:18px;margin-bottom:12px">تغییر رمز عبور</h2>
      <form id="sc-form" data-demo-form data-toast="رمز عبور شما عوض شد و نشست‌های دیگر بسته شد.">
        <div class="field"><label for="sc-current">رمز فعلی</label>
          <input class="input" id="sc-current" type="password" autocomplete="current-password"></div>
        <div class="field"><label for="sc-new">رمز تازه</label>
          <input class="input" id="sc-new" type="password" autocomplete="new-password">
          <p class="hint">دست‌کم ۸ کاراکتر، با حرف و رقم. با عوض شدن رمز، نشست‌های دیگر بسته می‌شود.</p></div>
        <div class="field"><label for="sc-again">تکرار رمز تازه</label>
          <input class="input" id="sc-again" type="password" autocomplete="new-password"></div>
        <button class="btn btn--primary ac-hide-m" type="submit">تغییر رمز عبور</button>
      </form>
      <hr class="divider">
      <div class="switch-row">
        <div><strong>ورود دومرحله‌ای با برنامه‌ی رمزساز</strong>
        <span class="small muted">یک لایه‌ی امنیت بیشتر، کنار کد پیامکی</span></div>
        <label class="switch"><input type="checkbox" aria-label="ورود دومرحله‌ای"><span class="tr"></span></label>
      </div>
      <p class="small muted mt-s">اگر رمز را فراموش کنید، با کد پیامکی به موبایلتان رمز تازه می‌گذارید. پس از ۵ رمز اشتباه، ورود با رمز ۱۵ دقیقه بسته می‌شود ولی ورود با کد پیامکی باز می‌ماند.</p>
    </div>
    <div class="card" style="align-self:start">
      <h2 style="font-size:18px;margin-bottom:6px">دستگاه‌های واردشده به حساب شما</h2>
      ${device('phone', 'گوشی شما، اپ دوسر سود', 'تهران · آخرین فعالیت: همین حالا', true)}
      ${device('grid', 'مرورگر کروم روی لپ‌تاپ', 'تهران · آخرین فعالیت: دیروز، ساعت ۲۱:۱۴', false)}
      ${device('grid', 'مرورگر سافاری روی تبلت', 'اصفهان · آخرین فعالیت: ۵ آذر ۱۴۰۵', false)}
      <button class="btn btn--line mt" type="button" data-open-modal="modal-logout-all">${icon('out')} خروج از همه‌ی دستگاه‌ها</button>
      <div class="alert alert--info mt"><span>${icon('shield')} اگر دستگاهی را نمی‌شناسید، همان‌جا خارجش کنید و رمزتان را عوض کنید. پشتیبانی ۲۴ ساعته هم کنارتان است.</span></div>
    </div>
  </div>
  <div class="modal" id="modal-logout-all" role="dialog" aria-modal="true" aria-label="خروج از همه‌ی دستگاه‌ها">
    <div class="modal__box">
      <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
      <h2 style="font-size:21px;margin-bottom:8px">از همه‌ی دستگاه‌ها خارج شوید؟</h2>
      <p class="muted mb">در همه‌ی دستگاه‌ها، از جمله همین دستگاه، از حساب خارج می‌شوید و برای ورود دوباره کد پیامکی می‌گیرید. سفارش‌ها و موجودی کیف پولتان سر جایش می‌ماند.</p>
      <div class="row">
        <button class="btn btn--navy" type="button" data-demo-toast="از همه‌ی دستگاه‌ها خارج شدید.">بله، خروج از همه</button>
        <button class="btn btn--line" type="button" data-close>نه، بمانم</button>
      </div>
    </div>
  </div>
  <div class="m-actionbar"><button class="btn btn--primary" type="submit" form="sc-form">تغییر رمز عبور</button></div>`;
  return subPage('امنیت و رمز عبور', 'account/security/', body);
}

export default {
  'account/': dashboard,
  'account/orders/': orders,
  'account/order/': orderDetail,
  'account/returns/': returns,
  'account/addresses/': addresses,
  'account/favorites/': favorites,
  'account/compare/': compare,
  'account/club/': club,
  'account/wallet/': wallet,
  'account/gift-cards/': giftCards,
  'account/reviews/': reviews,
  'account/tickets/': tickets,
  'account/notifications/': notifications,
  'account/profile/': profile,
  'account/security/': security,
};
