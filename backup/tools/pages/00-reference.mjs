// صفحه‌ی اصلی، آرشیو دسته‌بندی و صفحه‌ی کالا (مرجع زبان طراحی)
import { shell, url, img, icon, eyebrow, productGrid, productCard, crumbs, filters, sortBar, pager, stars, badge } from '../lib.mjs';
import { CATS, PRODUCTS, POSTS, fa, toman, sellerById, productById } from '../data.mjs';
import { postCard, recGrid } from '../lib.mjs';

function home() {
  const featured = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[3], PRODUCTS[2], PRODUCTS[4], PRODUCTS[5], PRODUCTS[6], PRODUCTS[7]];
  const body = `
<section class="hero"><div class="wrap hero__in">
  <div class="hero__text">
    ${eyebrow('برای خانه‌ی تازه')}
    <h1>جهیزیه‌تان را<br>یک‌جا بچینید.</h1>
    <p class="lead">از یخچال و اجاق تا فرش و مبل، از چند فروشنده‌ی مختلف در یک سبد. هر کالا را با بهترین پیشنهاد فروشنده‌ها مقایسه کنید و اگر خواستید، قسطی بخرید.</p>
    <div class="hero__cta">
      <a class="btn btn--primary" href="${url('jahizieh/')}">شروع فهرست جهیزیه</a>
      <a class="btn btn--ghost" href="${url('instalments/')}">خرید اقساطی چطور است؟</a>
    </div>
    <ul class="hero__facts">
      <li><b>۷ روز</b> مهلت بازگشت کالا</li>
      <li><b>رایگان</b> ارسال بالای ۵ میلیون تومان</li>
      <li><b>۲۴ ساعته</b> پشتیبانی</li>
    </ul>
  </div>
  <div class="hero__art">
    <div class="hexphoto"><img src="${img('hero.webp')}" alt="پذیرایی یک خانه‌ی تازه با مبل روشن، فرش و میز ناهارخوری چوبی" fetchpriority="high"></div>
    <span class="ring" aria-hidden="true"></span>
    <div class="checklist" data-checklist aria-label="نمونه‌ی فهرست جهیزیه">
      <div class="checklist__head"><strong>فهرست جهیزیه‌ی من</strong><span data-ck-count>۲ از ۶</span></div>
      <div class="bar"><i data-ck-bar style="width:33%"></i></div>
      <ul>
        <li><button type="button" class="ck on" aria-pressed="true">یخچال و فریزر</button></li>
        <li><button type="button" class="ck on" aria-pressed="true">اجاق گاز</button></li>
        <li><button type="button" class="ck" aria-pressed="false">ماشین لباسشویی</button></li>
        <li><button type="button" class="ck" aria-pressed="false">فرش پذیرایی</button></li>
        <li><button type="button" class="ck" aria-pressed="false">مبل راحتی</button></li>
        <li><button type="button" class="ck" aria-pressed="false">تخت و کمد</button></li>
      </ul>
      <a class="checklist__more" href="${url('jahizieh/')}">کامل کردن فهرست</a>
    </div>
  </div>
</div></section>

<section class="providers" aria-labelledby="prov-h"><div class="wrap providers__in">
  <h2 id="prov-h">خرید اقساطی با</h2>
  <ul class="providers__list"><li>بانک تجارت</li><li>بانک مهر</li><li>دیجی‌پی</li><li>تارا</li></ul>
  <a class="link" href="${url('instalments/')}">شرایط هر کدام</a>
</div></section>

<section class="sec" aria-labelledby="cat-h"><div class="wrap">
  <div class="sec__head"><h2 id="cat-h">هر چه خانه لازم دارد</h2>
    <a class="link" href="${url('category/')}">همه‌ی دسته‌ها</a></div>
  <div class="cats">
    <a class="cat cat--feature" href="${url('jahizieh/')}">
      <span class="cat__tag">پیشنهاد ما</span>
      <strong>جهیزیه، اتاق به اتاق</strong>
      <span>فهرست آماده برای آشپزخانه، پذیرایی، اتاق خواب و شست‌وشو. هر قلم را که خریدید، تیک بزنید.</span>
      <span class="cat__go">دیدن فهرست</span>
    </a>
    ${[['fridge.webp','یخچال و فریزر'],['washer.webp','لباسشویی'],['stove.webp','اجاق گاز'],['sofa.webp','مبل'],
       ['bed.webp','تخت و سرویس خواب'],['dining.webp','میز ناهارخوری'],['kitchen.webp','ظرف و ظروف'],['light.webp','لوستر و روشنایی']]
      .map(([i,t])=>`<a class="cat" href="${url('category/')}"><img src="${img(i)}" alt="" loading="lazy"><span>${t}</span></a>`).join('')}
  </div>
</div></section>

<section class="sec sec--white" aria-labelledby="of-h"><div class="wrap">
  <div class="sec__head">
    <div><h2 id="of-h">پیشنهادهای شگفت‌انگیز</h2>
    <p class="sec__note">تخفیف‌های امروز، تا پایان شمارش معکوس.</p></div>
    <div class="row"><div class="countdown" data-countdown="26" aria-label="زمان باقی‌مانده"></div>
    <a class="link" href="${url('offers/')}">همه‌ی پیشنهادها</a></div>
  </div>
  ${productGrid(PRODUCTS.filter(p=>p.off).slice(0,4))}
</div></section>

<section class="sec" aria-labelledby="pr-h"><div class="wrap">
  <div class="sec__head">
    <div><h2 id="pr-h">پرفروش‌های جهیزیه</h2>
    <p class="sec__note">قیمت‌ها و تعداد فروشنده‌ها در این نسخه نمونه‌اند.</p></div>
    <div class="tabs" role="tablist" aria-label="اتاق">
      <button type="button" role="tab" aria-selected="true" class="tab on" data-f="all">همه</button>
      <button type="button" role="tab" aria-selected="false" class="tab" data-f="kitchen">آشپزخانه</button>
      <button type="button" role="tab" aria-selected="false" class="tab" data-f="living">پذیرایی</button>
      <button type="button" role="tab" aria-selected="false" class="tab" data-f="bedroom">اتاق خواب</button>
    </div>
  </div>
  ${productGrid(featured)}
</div></section>

<section class="inst" aria-labelledby="in-h"><div class="wrap inst__in">
  <div class="inst__text">
    ${eyebrow('خرید اقساطی', true)}
    <h2 id="in-h">سبد را بچینید، قسطش را<br>از تأمین‌کننده‌ی خودتان بگیرید.</h2>
    <ol class="steps">
      <li><b>۱</b><span>کالاها را در سبد بگذارید، از هر فروشنده‌ای که خواستید.</span></li>
      <li><b>۲</b><span>در صفحه‌ی پرداخت، «پرداخت اقساطی» و یکی از چهار تأمین‌کننده را انتخاب کنید.</span></li>
      <li><b>۳</b><span>اعتبارسنجی طبق روال همان تأمین‌کننده انجام می‌شود.</span></li>
      <li><b>۴</b><span>بعد از تأیید، کالا به خانه‌تان ارسال می‌شود.</span></li>
    </ol>
  </div>
  <div class="calc" aria-label="پیش‌نمایش خرید اقساطی">
    <label class="calc__lbl" for="amt">مبلغ سبد خرید</label>
    <output class="calc__amt" id="amt-out" for="amt">۸۵٬۰۰۰٬۰۰۰ <small>تومان</small></output>
    <input id="amt" type="range" min="1000000" max="300000000" step="1000000" value="85000000">
    <div class="calc__scale"><span>۱ میلیون</span><span>۳۰۰ میلیون</span></div>
    <fieldset class="calc__prov"><legend>تأمین‌کننده‌ی اعتبار</legend>
      <label><input type="radio" name="pv" value="بانک تجارت" checked><span>بانک تجارت</span></label>
      <label><input type="radio" name="pv" value="بانک مهر"><span>بانک مهر</span></label>
      <label><input type="radio" name="pv" value="دیجی‌پی"><span>دیجی‌پی</span></label>
      <label><input type="radio" name="pv" value="تارا"><span>تارا</span></label>
    </fieldset>
    <ul class="calc__res">
      <li id="ship-line"><span class="ok" aria-hidden="true"></span>این سبد ارسال رایگان دارد.</li>
      <li><span class="info" aria-hidden="true"></span><span id="prov-line">تعداد قسط‌ها و مبلغ هر قسط، پیش از پرداخت و طبق شرایط بانک تجارت نشان داده می‌شود.</span></li>
    </ul>
    <a class="btn btn--primary btn--block" href="${url('instalments/')}">دیدن شرایط تأمین‌کننده‌ها</a>
  </div>
</div></section>

<section class="aris" aria-labelledby="ar-h"><div class="wrap aris__in">
  <div class="aris__media">
    <img src="${img('aris-room.webp')}" alt="فرش دستباف با زمینه‌ی سرمه‌ای روی کف یک اتاق" loading="lazy">
    <div class="aris__ui" aria-hidden="true">
      <span class="aris__chip">اتاق شما</span><span class="aris__size">۲ × ۳ متر</span>
      <div class="aris__swatches"><i class="s1"></i><i class="s2 on"></i><i class="s3"></i></div>
    </div>
  </div>
  <div class="aris__text">
    ${eyebrow('آریس')}
    <h2 id="ar-h">فرش را قبل از خرید،<br>در اتاق خودتان ببینید.</h2>
    <ol class="mini-steps">
      <li>از کف اتاق یک عکس بگیرید.</li>
      <li>فرش و اندازه‌اش را انتخاب کنید.</li>
      <li>فرش را روی کف همان اتاق ببینید.</li>
    </ol>
    <p class="aris__ar"><strong>برای مبلمان هم:</strong> مدل سه‌بعدی کالا را بچرخانید و با واقعیت افزوده (AR)، آن را در خانه‌تان جا بیندازید.</p>
    <a class="btn btn--navy" href="${url('aris/')}">امتحان آریس</a>
  </div>
</div></section>

<section class="trust" aria-labelledby="tr-h"><div class="wrap">
  <h2 id="tr-h" class="sr">چرا با خیال راحت بخرید</h2>
  <ul class="trust__list">
    <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 11h14a6 6 0 010 12h-6"/><path d="M10 7l-4 4 4 4"/></svg>
      <strong>۷ روز مهلت بازگشت</strong><span>تا ۷ روز بعد از تحویل، درخواست بازگشت بدهید. اگر کالا معیوب یا اشتباه باشد، ارسال برگشت با ماست.</span></li>
    <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9h16v13H3zM19 13h5l4 4v5h-9"/><circle cx="8" cy="23" r="2.5"/><circle cx="23" cy="23" r="2.5"/></svg>
      <strong>ارسال رایگان بالای ۵ میلیون</strong><span>زیر این مبلغ، هزینه‌ی ارسال پس‌کرایه است. ارسال سریع هم داریم.</span></li>
    <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 17v-3a10 10 0 0120 0v3"/><rect x="4" y="17" width="5" height="8" rx="2"/><rect x="23" y="17" width="5" height="8" rx="2"/></svg>
      <strong>پشتیبانی ۲۴ ساعته</strong><span>تلفن، گفت‌وگوی آنلاین و تیکت، هر روز هفته و هر ساعت.</span></li>
    <li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4l3.5 7.2 7.9 1.1-5.7 5.6 1.3 7.9L16 22l-7 3.8 1.3-7.9-5.7-5.6 7.9-1.1z"/></svg>
      <strong>امتیاز و بازگشت اعتبار</strong><span>با هر ۱۰۰ هزار تومان خرید یک امتیاز بگیرید. ۲٪ مبلغ خرید هم، تا ۵۰۰ هزار تومان، به کیف پولتان برمی‌گردد.</span></li>
  </ul>
</div></section>

<section class="sec rec-sec" aria-labelledby="rec-h"><div class="wrap">
  <div class="sec__head"><div><h2 id="rec-h">پیشنهاد دوسر سود برای شما</h2>
    <p class="rec-sec__sub">بر اساس آخرین بازدیدهای شما</p></div>
    <a class="link" href="${url('bestsellers/')}">دیدن پیشنهادهای بیشتر</a></div>
  ${recGrid([PRODUCTS[8], PRODUCTS[3], PRODUCTS[12], PRODUCTS[0], PRODUCTS[15], PRODUCTS[5], PRODUCTS[1], PRODUCTS[7]])}
  <p class="rec-sec__note">سابقه‌ی بازدیدی ندارید؟ در این حالت پرفروش‌های این هفته را این‌جا می‌بینید.</p>
</div></section>

<section class="story" aria-labelledby="st-h"><div class="wrap story__in">
  <div class="story__mark" aria-hidden="true">
    <span class="story__hx">فروشنده</span><span class="story__ln"></span><span class="story__rg">خانواده</span>
  </div>
  <div class="story__text">
    <h2 id="st-h">چرا اسمش «دوسر سود» است؟</h2>
    <p>چون این‌جا هر دو سرِ خرید سود می‌کنند: خانواده‌ای که خانه‌اش را می‌چیند و فروشنده‌ای که کالایش را می‌فروشد.</p>
    <ul class="story__list">
      <li><strong>شبکه‌ی نمایندگان</strong><span>کسب‌وکارهای محلی که دوسر سود را به خانواده‌های شهر خودشان می‌رسانند.</span></li>
      <li><strong>درمانگری مالی</strong><span>محتوا و راهنمایی برای این‌که خرید قسطی، فشار مالی نشود.</span></li>
      <li><strong>صندوق تأثیر</strong><span>پشتیبانی از کارهایی که برای جامعه اثر خوب دارند.</span></li>
    </ul>
    <a class="link link--light" href="${url('about/')}">درباره‌ی دوسر سود</a>
  </div>
</div></section>

<section class="seller" aria-labelledby="se-h"><div class="wrap"><div class="seller__in">
  <div>
    <h2 id="se-h">فروشنده‌ی کالای خانه هستید؟</h2>
    <p>کالایتان را در دوسر سود ثبت کنید و به خانواده‌های تهران و اصفهان بفروشید. خریدار می‌تواند قسطی بخرد، بی‌آن‌که شما به او اعتبار بدهید.</p>
    <ul class="seller__pts">
      <li>پنل فروشنده برای کالا، سفارش و تسویه</li>
      <li>بررسی مدارک پیش از فعال شدن فروشگاه</li>
      <li>پشتیبانی فروشندگان در همه‌ی مرحله‌ها</li>
    </ul>
  </div>
  <div class="seller__cta">
    <a class="btn btn--white" href="${url('sell/')}">ثبت‌نام فروشنده</a>
    <a class="link link--light" href="${url('terms-seller/')}">قوانین فروشندگان</a>
  </div>
</div></div></section>`;
  return shell({ title: 'بازار آنلاین کالای خانه و جهیزیه', body });
}

function category() {
  const list = PRODUCTS.filter(p => p.cat === 'appliances').concat(PRODUCTS.filter(p => p.cat !== 'appliances').slice(0, 8));
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه',''],['لوازم خانگی بزرگ']])}
    <div class="page__head"><h1>لوازم خانگی بزرگ</h1>
      <p class="page__sub">یخچال، لباسشویی، اجاق و ظرفشویی از چند فروشنده؛ قیمت و شرایط هر فروشنده را کنار هم ببینید و بهترین را انتخاب کنید.</p></div>
    <div class="row mb" style="gap:8px">
      ${CATS[0].subs.map((s,i)=>`<a class="chip${i===0?' on':''}" href="${url('category/')}">${s}</a>`).join('')}
    </div>
    <div class="archive">
      ${filters('')}
      <div>
        ${sortBar(128)}
        <div class="products" data-archive-grid>${list.map(productCard).join('')}</div>
        <div data-archive-empty hidden class="mt">${''}</div>
        ${pager(1, 6)}
      </div>
    </div>
  </div></section>`;
  return shell({ title: 'لوازم خانگی بزرگ', body });
}

function product() {
  const p = productById('p9');
  const related = PRODUCTS.filter(x => x.cat === 'carpet' || x.room === 'living').slice(0, 4);
  const offers = p.offers.map((o, i) => {
    const s = sellerById(o.seller);
    return `<div class="offer${i===0?' best':''}">
      <span class="avatar">${s.initial}</span>
      <div>
        <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)"><a href="${url('shop/')}">${s.name}</a></strong>
        ${i===0?badge('بهترین پیشنهاد','ok'):''}
        <div class="small muted" style="margin-top:4px">${stars(s.rating)} ${fa(s.rating)} از ${fa(s.reviews)} نظر · ${s.city}</div>
        <div class="small muted">${icon('truck')} ${o.ship} · ${o.warranty}</div>
      </div>
      <div class="offer__price">
        <strong>${toman(o.price)}</strong>
        <span class="small muted">قابل خرید اقساطی</span>
        <div class="mt-s"><button class="btn ${i===0?'btn--primary':'btn--navy'}" type="button" data-add-cart style="min-height:44px">افزودن به سبد</button></div>
      </div>
    </div>`;
  }).join('');
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه',''],['فرش و گلیم','category/'],['فرش ماشینی','category/'],[p.name]])}
    <div class="pdp">
      <div>
        <div class="gallery__main" data-open-modal="modal-gallery">
          <img id="gallery-main" src="${img(p.img)}" alt="${p.name}">
          <span class="tag">قابل دیدن با آریس</span>
          ${p.off?`<span class="pc__off">٪${fa(p.off)} تخفیف</span>`:''}
        </div>
        <div class="gallery__thumbs">
          ${[p.img,'aris-room.webp','room-sofa-wall.webp','room-living.webp'].map((im,i)=>
            `<button type="button" class="${i===0?'on':''}" data-src="${img(im)}" aria-label="عکس ${fa(i+1)}"><img src="${img(im)}" alt=""></button>`).join('')}
        </div>
        <div class="alert alert--info mt"><span><strong>با آریس ببینید:</strong> از کف اتاقتان عکس بگیرید و همین فرش را روی آن ببینید، قبل از این‌که بخرید. <a class="link" href="${url('aris/')}">امتحان آریس</a></span></div>
      </div>
      <div>
        <p class="small muted">برند: <a class="link" href="${url('brand/')}">${p.brand}</a> · دسته: <a class="link" href="${url('category/')}">فرش ماشینی</a></p>
        <h1 style="font-size:27px;margin:10px 0">${p.name}</h1>
        <p class="pc__rate" style="margin:0">${stars(p.rating)}<span>${fa(p.rating)} از ${fa(p.reviews)} نظر خریداران</span>
          <span style="margin-right:auto" class="row">
            <button class="icon-btn" type="button" data-fav aria-label="علاقه‌مندی">${icon('heart')}</button>
            <button class="icon-btn" type="button" data-open-modal="modal-share" aria-label="اشتراک‌گذاری">${icon('send')}</button>
          </span></p>
        <p class="muted mt-s" style="line-height:1.95">${p.desc}</p>
        <div class="card mt" style="padding:18px 20px">
          <div class="row row--between">
            <div><span class="small muted">بهترین قیمت از ${fa(p.offers.length)} فروشنده</span>
              ${p.old?`<div class="pc__old" style="margin:2px 0">${fa(p.old)}</div>`:''}
              <strong class="num" style="font-size:26px">${toman(p.price)}</strong></div>
            <span class="badge badge--ok">موجود در انبار فروشندگان</span>
          </div>
          <hr class="divider" style="margin:16px 0">
          <ul class="small" style="display:grid;gap:8px;color:var(--muted)">
            <li>${icon('truck')} ارسال رایگان، چون مبلغ سفارش بالای ۵ میلیون تومان است.</li>
            <li>${icon('refresh')} ۷ روز مهلت بازگشت کالا بعد از تحویل.</li>
            <li>${icon('card')} قابل خرید اقساطی با بانک تجارت، بانک مهر، دیجی‌پی و تارا.</li>
            <li>${icon('star')} با خرید این کالا ${fa(215)} امتیاز باشگاه می‌گیرید.</li>
          </ul>
        </div>
        <h2 style="font-size:19px;margin:26px 0 14px">پیشنهاد فروشنده‌ها</h2>
        ${offers}
        <p class="small muted">قیمت هر فروشنده و شرایط ارسال و گارانتی او را شفاف می‌بینید. <a class="link" href="${url('pricing/')}">شیوه‌ی قیمت‌گذاری ما</a></p>
      </div>
    </div>

    <div class="tabs mt" role="tablist" aria-label="جزئیات کالا" style="margin-top:48px">
      <button type="button" role="tab" class="tab on" data-panel="specs">مشخصات</button>
      <button type="button" role="tab" class="tab" data-panel="reviews">نظر خریداران (${fa(p.reviews)})</button>
      <button type="button" role="tab" class="tab" data-panel="qa">پرسش و پاسخ</button>
    </div>
    <div class="card mt" data-tab-panel="specs">
      <table class="spec-table"><tbody>
        ${p.specs.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
        <tr><th>برند</th><td>${p.brand}</td></tr>
        <tr><th>کشور سازنده</th><td>ایران</td></tr>
      </tbody></table>
    </div>
    <div class="card mt" data-tab-panel="reviews" hidden>
      ${[['مریم از تهران',5,'رنگ فرش دقیقاً همان چیزی بود که در آریس دیدم. بافتش هم خیلی خوب است و روی کف سر نمی‌خورد.','۲ هفته پیش'],
         ['علی از اصفهان',4,'ارسال پنج روز طول کشید ولی بسته‌بندی و خود فرش عالی بود. برای جهیزیه گرفتیم و راضی هستیم.','۱ ماه پیش'],
         ['زهرا از تهران',5,'با مبل طوسی ما خیلی خوب ست شد. قیمتش هم از مغازه‌های محل کمتر بود.','۱ ماه پیش']]
        .map(([n,r,t,d])=>`<div class="review">
          <div class="review__head"><span class="avatar" style="width:42px;height:42px;font-size:16px">${n[0]}</span>
            <div><strong style="color:var(--navy)">${n}</strong><div class="small muted">${d} · خرید تأییدشده</div></div>
            <span style="margin-right:auto">${stars(r)}</span></div>
          <p class="muted" style="line-height:1.95">${t}</p></div>`).join('')}
      <button class="btn btn--line mt" type="button" data-demo-toast>نوشتن نظر</button>
    </div>
    <div class="card mt" data-tab-panel="qa" hidden>
      <div class="review"><p><strong style="color:var(--navy)">پرسش:</strong> این فرش برای اتاق ۱۲ متری مناسب است؟</p>
        <p class="muted mt-s"><strong style="color:var(--navy)">پاسخ فروشنده:</strong> بله، اندازه‌ی ۲ در ۳ برای اتاق ۱۲ متری اندازه‌ی خوبی است. با آریس هم می‌توانید روی کف اتاقتان ببینیدش.</p></div>
      <form data-demo-form data-toast="پرسشتان ثبت شد و پاسخش برایتان پیامک می‌شود." class="mt">
        <div class="field"><label for="qa-q">پرسشتان درباره‌ی این کالا</label>
        <textarea class="input" id="qa-q" placeholder="مثلاً: رنگ زمینه‌اش دقیقاً سرمه‌ای است یا آبی؟"></textarea></div>
        <button class="btn btn--navy" type="submit">ثبت پرسش</button>
      </form>
    </div>

    <section class="sec" style="padding-bottom:0" aria-labelledby="rel-h">
      <div class="sec__head"><h2 id="rel-h" style="font-size:26px">کالاهای مرتبط</h2></div>
      ${productGrid(related)}
    </section>
  </div></section>
  <div class="modal" id="modal-gallery" role="dialog" aria-modal="true" aria-label="گالری عکس کالا">
    <div class="modal__box modal__box--wide">
      <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
      <img src="${img(p.img)}" alt="${p.name}" style="border-radius:14px;width:100%">
      <p class="small muted mt-s" style="text-align:center">${p.name}</p>
    </div>
  </div>`;
  return shell({ title: p.name, body });
}

export default { '': home, 'category/': category, 'product/': product };
