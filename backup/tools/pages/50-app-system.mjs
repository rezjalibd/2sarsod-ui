// اپ موبایل، قالب‌های سیستمی (ایمیل و پیامک) و نمایشگاه کامپوننت‌های مشترک
import {
  appShell, appBar, shell, url, img, icon, productCard, shopCard, brandCard,
  postCard, emptyState, badge, stars, crumbs, pager, eyebrow, motif, statCard,
} from '../lib.mjs';
import { CATS, BRANDS, SELLERS, PRODUCTS, POSTS, ORDERS, fa, toman, sellerById, productById } from '../data.mjs';

/* استایل‌های همین بخش: قاب اپ، کارت‌های موبایل، ایمیل، پیامک و کامپوننت‌ها */
const CSS = `<style>
/* قاب اپ: روی موبایل تمام‌عرض و تمام‌قد، روی دسکتاپ قاب گوشی وسط صفحه */
.phone__screen{overflow:hidden}
.appnav{height:63px;position:relative}
.a-screen{height:calc(100% - 63px);display:flex;flex-direction:column;background:var(--canvas)}
.a-screen--full{height:100%}
.a-scroll{flex:1;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain}
.a-scroll::-webkit-scrollbar{display:none}
@media (max-width:760px){
  section.page:has(.phone){padding:0}
  .wrap:has(>.phone){padding:0}
  .wrap:has(>.phone)>p,.wrap:has(>.phone)>h1{display:none}
  .phone{width:100%;border:0;border-radius:0;box-shadow:none}
  .phone__screen{height:100dvh;min-height:600px}
}
.a-wrap{padding:16px 16px 30px}
.a-sec{margin-top:28px}
.a-sec__head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}
.a-sec__head h2{font-size:18px}
.a-sec__head .link{font-size:13px;white-space:nowrap;display:inline-flex;align-items:center;min-height:44px;margin-block:-9px}
.a-sec>.link,.a-scroll button.link{display:inline-flex;align-items:center;min-height:44px}
.a-rail{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:2px 16px 10px;scroll-snap-type:x proximity}
.a-rail::-webkit-scrollbar{display:none}
.a-rail>*{scroll-snap-align:start}
.a-grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.a-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px}
.a-note{font-size:12px;color:var(--muted);text-align:center;margin-top:26px;line-height:1.9}

/* کارت کالای اپ */
.apc{background:#fff;border:1px solid var(--line);border-radius:14px;padding:10px;display:flex;flex-direction:column;flex:none;width:158px}
.apc--grid{width:auto}
.apc--grid .apc__tag{display:none}
.apc__img{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:1;background:var(--canvas)}
.apc__img img{width:100%;height:100%;object-fit:cover}
.apc__off{position:absolute;top:8px;left:8px;background:var(--orange);color:#fff;font-size:11px;font-weight:700;padding:2px 8px;border-radius:20px}
.apc__tag{position:absolute;top:8px;right:8px;background:#fff;color:var(--steel);font-size:11px;font-weight:700;padding:2px 8px;border-radius:20px;border:1px solid #D5DFEC}
.apc h3{font-family:IRANSansX,Tahoma,sans-serif;font-size:13px;font-weight:700;color:var(--text);line-height:1.7;margin:10px 2px 4px;min-height:calc(2*1.7em);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.apc h3 a{display:block;min-height:44px}
.apc h3 a:hover{color:var(--steel)}
.apc__rate{font-size:11.5px;color:var(--muted);margin:0 2px;display:flex;gap:4px;align-items:center}
.apc__old{font-size:12px;color:var(--muted);text-decoration:line-through;margin:6px 2px 0;min-height:1.5em}
.apc__price{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;font-size:16px;color:var(--navy);margin:0 2px 2px}
.apc__price small{font-family:IRANSansX,Tahoma,sans-serif;font-weight:400;font-size:11px;color:var(--muted)}
.apc__sellers{font-size:11.5px;color:var(--muted);margin:0 2px}

/* سربرگ و جست‌وجوی اپ */
.a-top{background:#fff;padding:14px 16px 12px;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
.a-top__row{display:flex;align-items:center;gap:10px}
.a-top__row img{width:66px;height:auto}
.a-city{display:flex;align-items:center;gap:4px;font-size:12.5px;color:var(--muted);margin-right:auto}
.a-city svg{width:16px;height:16px;fill:none;stroke:var(--steel);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.a-city b{color:var(--navy)}
.a-bell{position:relative}
.a-bell .n{position:absolute;top:-5px;left:-5px;min-width:18px;height:18px;border-radius:9px;background:var(--orange);color:#fff;font-size:10.5px;font-weight:700;display:grid;place-items:center;padding:0 5px}
.a-search{display:flex;align-items:center;gap:9px;background:var(--canvas);border:1.5px solid transparent;border-radius:12px;padding:0 14px;min-height:47px;margin-top:12px;color:var(--muted);font-size:13.5px;width:100%;text-align:right;cursor:pointer}
.a-search svg{width:19px;height:19px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;flex:none}
.a-search:focus-within{border-color:var(--steel);background:#fff}
.a-search input{border:0;background:transparent;outline:0;width:100%;font-size:14px;color:var(--text)}
.a-search input::placeholder{color:#6B7684}

/* بنرهای اپ */
.a-banner{flex:none;width:308px;min-height:148px;border-radius:18px;padding:20px;color:#fff;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;gap:6px}
.a-banner strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:20px;line-height:1.5;position:relative;z-index:1}
.a-banner span{font-size:13px;color:#DCE4EF;position:relative;z-index:1;line-height:1.85}
.a-banner .go{font-weight:700;font-size:13px;color:#fff;border-bottom:1.5px solid var(--orange);align-self:flex-start;padding-bottom:1px;position:relative;z-index:1}
.a-banner--navy{background:var(--navy)}
.a-banner--navy::before{content:"";position:absolute;top:-64px;left:-56px;width:190px;height:170px;background:var(--steel);clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}
.a-banner--navy::after{content:"";position:absolute;top:-30px;left:-30px;width:94px;height:94px;border:13px solid var(--orange);border-radius:50%}
.a-banner--steel{background:var(--steel)}
.a-banner--img{padding:0;justify-content:flex-end}
.a-banner--img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.a-banner--img .veil{position:absolute;inset:0;background:linear-gradient(to top,rgba(15,33,58,.88),rgba(15,33,58,.08) 62%)}
.a-banner--img .in{position:relative;z-index:1;padding:18px 20px;display:flex;flex-direction:column;gap:5px}
.a-cats{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:2px 16px 8px}
.a-cats::-webkit-scrollbar{display:none}
.a-cat{flex:none;width:68px;text-align:center;font-size:12px;font-weight:700;color:var(--navy);line-height:1.6}
.a-cat img{width:62px;height:62px;border-radius:50%;object-fit:cover;margin:0 auto 7px;border:2px solid #fff;box-shadow:var(--shadow-s);background:var(--tint)}
.a-offers{background:#FDEEE9;border:1px solid #F6C9BC;border-radius:18px;padding:16px;margin:0 -4px}
.a-offers .a-sec__head{margin-bottom:12px}
.a-count .cd{min-width:45px;padding:5px 4px;border-radius:9px}
.a-count .cd b{font-size:16px}
.a-count .cd span{font-size:9.5px}
.a-check{background:#fff;border:1px solid var(--line);border-radius:16px;padding:18px}
.a-providers{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.a-providers span{border:1.5px solid var(--line);border-radius:11px;background:#fff;padding:11px 8px;text-align:center;font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;color:var(--steel);font-size:14.5px}
.a-trust{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.a-trust li{background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:3px}
.a-trust svg{width:24px;height:24px;fill:none;stroke:var(--navy);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-bottom:3px}
.a-trust strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:14.5px;color:var(--navy)}
.a-trust span{font-size:12px;color:var(--muted);line-height:1.8}
.a-post{flex:none;width:228px;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}
.a-post img{aspect-ratio:16/9;object-fit:cover;width:100%}
.a-post div{padding:13px 15px 15px}
.a-post h3{font-size:14.5px;line-height:1.65}
.a-post span{font-size:12px;color:var(--muted)}

/* ردیف‌های فهرستی اپ */
.a-row{display:flex;align-items:center;gap:13px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 16px;width:100%;text-align:right;cursor:pointer}
.a-row:hover{border-color:#C9D0D9}
.a-row__ic{width:42px;height:42px;border-radius:12px;background:var(--tint);display:grid;place-items:center;flex:none;color:var(--steel)}
.a-row__ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.a-row__tx{flex:1;min-width:0}
.a-row__tx strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:14.5px;color:var(--navy);display:block;line-height:1.6}
.a-row__tx span{font-size:12.5px;color:var(--muted);line-height:1.8;display:block}
.a-row .chev{color:#9AA4B1;font-size:19px;flex:none;line-height:1}
.a-row .n{background:var(--orange);color:#fff;font-size:11px;font-weight:700;min-width:20px;height:20px;border-radius:10px;display:grid;place-items:center;padding:0 6px;flex:none}
.a-list{display:grid;gap:10px}

/* نوار چسبان پایین اپ */
.a-sticky{background:#fff;border-top:1px solid var(--line);padding:12px 16px calc(12px + env(safe-area-inset-bottom));display:flex;gap:14px;align-items:center;box-shadow:0 -10px 26px -20px rgba(15,33,58,.4);flex:none}
.a-sticky__price{flex:none}
.a-sticky__price span{font-size:11.5px;color:var(--muted);display:block;line-height:1.6}
.a-sticky__price strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:18px;color:var(--navy);line-height:1.4}
.a-sticky__price small{font-family:IRANSansX,Tahoma,sans-serif;font-weight:400;font-size:11px;color:var(--muted)}
.a-sticky .btn{flex:1;min-height:52px}
.a-qty button{width:44px;height:44px}
.a-qty output{min-width:30px}

/* اسپلش و آنبوردینگ */
.a-splash{flex:1;background:var(--navy);color:#fff;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:44px 34px;gap:0}
.a-splash::before{content:"";position:absolute;top:-110px;right:-90px;width:300px;height:264px;background:var(--steel);opacity:.5;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}
.a-splash::after{content:"";position:absolute;bottom:-86px;left:-66px;width:220px;height:220px;border:30px solid var(--steel);border-radius:50%;opacity:.55}
.a-splash__mark{display:flex;align-items:center;position:relative;z-index:1;margin-bottom:34px}
.a-splash__hx{width:104px;height:92px;background:var(--steel);clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)}
.a-splash__ln{width:64px;height:3px;background:repeating-linear-gradient(to left,#fff 0 10px,transparent 10px 18px);opacity:.75}
.a-splash__rg{width:88px;height:88px;border:15px solid var(--orange);border-radius:50%}
.a-splash img{width:196px;height:auto;position:relative;z-index:1}
.a-splash h2{color:#fff;font-size:35px;margin-top:16px;position:relative;z-index:1}
.a-splash p{color:#C9D6E8;font-size:15px;margin-top:10px;line-height:1.95;position:relative;z-index:1;max-width:19em}
.a-splash__load{width:132px;height:5px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden;margin:38px 0 26px;position:relative;z-index:1}
.a-splash__load i{display:block;height:100%;width:42%;background:var(--orange);border-radius:3px;animation:a-load 1.5s var(--ease) infinite alternate}
@keyframes a-load{from{transform:translateX(90px)}to{transform:translateX(-46px)}}
.a-splash .btn{position:relative;z-index:1;min-width:190px}
.a-splash small{color:#8FA3BE;font-size:12px;margin-top:18px;position:relative;z-index:1}
.a-ob{flex:1;display:flex;flex-direction:column;background:#fff;min-height:0}
.a-ob__skip{align-self:flex-start;margin:10px 12px 0;font-weight:700;font-size:13.5px;color:var(--steel);padding:12px 10px;min-height:44px;display:inline-flex;align-items:center}
.a-ob__slides{flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;min-height:0}
.a-ob__slides::-webkit-scrollbar{display:none}
.a-ob__slide{flex:none;width:100%;scroll-snap-align:start;padding:14px 26px 8px;display:flex;flex-direction:column;align-items:center;text-align:center;overflow-y:auto;scrollbar-width:none}
.a-ob__slide::-webkit-scrollbar{display:none}
.a-ob__img{width:100%;max-width:312px;aspect-ratio:1.06;border-radius:26px;object-fit:cover;background:var(--tint)}
.a-ob__slide h2{font-size:24px;margin-top:26px;line-height:1.5}
.a-ob__slide p{color:var(--muted);font-size:14.5px;line-height:2;margin-top:11px;max-width:21em}
.a-ob__facts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:18px}
.a-ob__foot{padding:14px 26px calc(24px + env(safe-area-inset-bottom));flex:none}
.a-dots{display:flex;gap:7px;justify-content:center;margin-bottom:18px}
.a-dots i{width:8px;height:8px;border-radius:5px;background:#D8DEE6;transition:all .25s var(--ease)}
.a-dots i.on{width:26px;background:var(--navy)}

/* دسته‌بندی اپ */
.a-catlayout{display:flex;align-items:flex-start;background:#fff}
.a-catrail{flex:none;width:88px;background:var(--canvas);border-left:1px solid var(--line);position:sticky;top:0;max-height:min(672px,calc(100dvh - 190px));overflow-y:auto;scrollbar-width:none;padding:8px 0}
.a-catrail::-webkit-scrollbar{display:none}
.a-catrail button{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding:13px 6px;background:none;border:0;border-right:3px solid transparent;cursor:pointer;font-size:11.5px;color:var(--muted);line-height:1.55;text-align:center}
.a-catrail button img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:var(--tint)}
.a-catrail button.on{background:#fff;color:var(--navy);font-weight:700;border-right-color:var(--orange)}
.a-catpanel{flex:1;min-width:0;padding:16px 14px 30px}
.a-catpanel[hidden]{display:none}
.a-catpanel__banner{border-radius:16px;overflow:hidden;position:relative;margin-bottom:16px}
.a-catpanel__banner img{width:100%;height:118px;object-fit:cover}
.a-catpanel__banner strong{position:absolute;right:14px;bottom:12px;background:rgba(15,33,58,.88);color:#fff;font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:15px;padding:6px 14px;border-radius:20px}
.a-subs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:22px}
.a-subs a{background:var(--canvas);border:1px solid var(--line);border-radius:12px;padding:13px 12px;font-size:13px;font-weight:700;color:var(--navy);text-align:center;line-height:1.7}
.a-subs a:hover{border-color:var(--navy)}

/* جست‌وجوی اپ */
.a-chips{display:flex;gap:8px;flex-wrap:wrap}
.a-chips .chip{font-size:13px;min-height:44px;padding:6px 13px}
.a-trend{display:grid;gap:2px}
.a-trend a{display:flex;align-items:center;gap:13px;padding:11px 6px;border-bottom:1px solid var(--line);font-size:14px;color:var(--text)}
.a-trend a:last-child{border-bottom:0}
.a-trend b{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--steel);font-size:16px;width:22px;text-align:center;flex:none}
.a-trend .chev{margin-right:auto;color:#9AA4B1}

/* کالای اپ */
.a-gallery{background:#fff}
.a-gallery .gallery__main{border:0;border-radius:0;aspect-ratio:1.04;cursor:default}
.a-gallery .gallery__thumbs{padding:12px 16px 4px;margin:0;overflow-x:auto;scrollbar-width:none}
.a-gallery .gallery__thumbs::-webkit-scrollbar{display:none}
.a-gallery .gallery__thumbs button{width:64px;height:54px;flex:none}
.a-offer{display:flex;gap:12px;align-items:center;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:14px;margin-bottom:10px;cursor:pointer}
.a-offer:has(input:checked){border-color:var(--navy);box-shadow:var(--shadow-s)}
.a-offer input{position:absolute;opacity:0}
.a-offer .avatar{width:44px;height:44px;font-size:17px;border-radius:12px}
.a-offer__tx{flex:1;min-width:0}
.a-offer__tx strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:14px;color:var(--navy)}
.a-offer__price{text-align:left;flex:none}
.a-offer__price strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:16px;color:var(--navy);display:block;line-height:1.5}
.a-offer__price span{font-size:11px;color:var(--muted)}

/* سبد و تسویه‌ی اپ */
.a-cartitem{display:flex;gap:13px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px;margin-bottom:11px}
.a-cartitem img{width:82px;height:82px;border-radius:11px;object-fit:cover;background:var(--canvas);flex:none}
.a-cartitem h3{font-family:IRANSansX,Tahoma,sans-serif;font-size:13.5px;font-weight:700;color:var(--text);line-height:1.75}
.a-pick{display:flex;gap:12px;align-items:flex-start;background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:15px 16px;margin-bottom:10px;cursor:pointer}
.a-pick:has(input:checked){border-color:var(--navy);background:#FBFCFE}
.a-pick input{position:absolute;opacity:0}
.a-pick .dot{width:21px;height:21px;border-radius:50%;border:1.5px solid #B9C2CE;flex:none;margin-top:3px;background:#fff}
.a-pick:has(input:checked) .dot{background:var(--navy);box-shadow:inset 0 0 0 4px #fff;border-color:var(--navy)}
.a-pick__tx{flex:1;min-width:0}
.a-pick__tx strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:14.5px;color:var(--navy);display:block}
.a-pick__tx>span{font-size:12.5px;color:var(--muted);line-height:1.85;display:block}
.a-steps{display:flex;align-items:center;gap:7px;margin-bottom:18px}
.a-steps li{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--muted)}
.a-steps .dot-n{width:27px;height:27px;border-radius:50%;border:2px solid #C9D0D9;display:grid;place-items:center;font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;font-size:12.5px;background:#fff;flex:none}
.a-steps li.on{color:var(--navy);font-weight:700}
.a-steps li.on .dot-n{border-color:var(--orange);color:var(--orange-d)}
.a-steps li.done .dot-n{background:var(--navy);border-color:var(--navy);color:#fff}
.a-steps .bar-l{flex:1;height:2px;background:var(--line);min-width:14px}
.a-prov{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.a-prov label{cursor:pointer}
.a-prov input{position:absolute;opacity:0}
.a-prov span{display:flex;justify-content:center;align-items:center;min-height:46px;border:1.5px solid var(--line);border-radius:11px;background:#fff;font-weight:700;font-size:13.5px;color:var(--muted)}
.a-prov input:checked+span{border-color:var(--navy);color:var(--navy);background:var(--tint)}

/* حساب و اعلان اپ */
.a-profile{background:var(--navy);color:#fff;border-radius:20px;padding:20px;position:relative;overflow:hidden}
.a-profile::after{content:"";position:absolute;left:-44px;top:-44px;width:140px;height:140px;border:18px solid var(--orange);border-radius:50%}
.a-profile__row{display:flex;gap:14px;align-items:center;position:relative;z-index:1}
.a-profile .avatar{width:58px;height:58px;font-size:23px;background:var(--steel);border:2px solid rgba(255,255,255,.35)}
.a-profile strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:18px;display:block}
.a-profile span{font-size:12.5px;color:#C9D6E8}
.a-profile__stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px;position:relative;z-index:1}
.a-profile__stats div{background:rgba(255,255,255,.09);border-radius:13px;padding:11px 8px;text-align:center}
.a-profile__stats b{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:16px;display:block;line-height:1.5}
.a-profile__stats small{font-size:11px;color:#C9D6E8}
.a-clubbar{height:8px;background:var(--tint);border-radius:4px;overflow:hidden;margin-top:10px}
.a-clubbar i{display:block;height:100%;background:var(--navy);border-radius:4px}
.a-orders{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.a-orders a{background:#fff;border:1px solid var(--line);border-radius:14px;padding:13px 4px 11px;text-align:center;font-size:11.5px;color:var(--muted);line-height:1.6;position:relative}
.a-orders svg{width:23px;height:23px;fill:none;stroke:var(--navy);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block;margin:0 auto 5px}
.a-orders .n{position:absolute;top:7px;left:7px;background:var(--orange);color:#fff;font-size:10.5px;font-weight:700;min-width:18px;height:18px;border-radius:9px;display:grid;place-items:center;padding:0 5px}
.a-notif{display:flex;gap:13px;background:#fff;border:1px solid var(--line);border-radius:16px;padding:15px 16px;margin-bottom:10px;position:relative}
.a-notif.unread{border-color:#D5DFEC;background:#FBFCFE}
.a-notif.unread::before{content:"";position:absolute;top:16px;left:14px;width:9px;height:9px;border-radius:50%;background:var(--orange)}
.a-notif__ic{width:44px;height:44px;border-radius:13px;background:var(--tint);display:grid;place-items:center;flex:none;color:var(--steel)}
.a-notif__ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.a-notif strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-size:14.5px;color:var(--navy);display:block;line-height:1.65;padding-left:16px}
.a-notif p{font-size:13px;color:var(--muted);line-height:1.9;margin-top:3px}
.a-notif time{font-size:11.5px;color:#8A94A3;display:block;margin-top:7px}

/* ایمیل‌های سیستمی */
.sys-intro{max-width:52em}
.sys-grid{display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:start}
.sys-mail{background:#fff;border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:var(--shadow-s)}
.sys-mail__meta{padding:16px 20px;border-bottom:1px solid var(--line);background:var(--canvas)}
.sys-mail__meta .subj{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;color:var(--navy);font-size:15.5px;line-height:1.7}
.sys-mail__meta .from{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12.5px;color:var(--muted)}
.sys-mail__meta .avatar{width:34px;height:34px;font-size:14px;border-radius:10px}
.sys-mail__body{padding:0 0 22px}
.sys-mail__head{background:var(--navy);padding:20px 24px;display:flex;align-items:center;justify-content:space-between;gap:14px}
.sys-mail__head img{width:104px;height:auto}
.sys-mail__head span{color:#C9D6E8;font-size:12px}
.sys-mail__in{padding:24px 24px 0;font-size:14.5px;line-height:2;color:var(--text)}
.sys-mail__in h3{font-size:19px;margin-bottom:10px}
.sys-mail__in p{margin-bottom:12px;color:var(--muted)}
.sys-mail__in p b{color:var(--navy)}
.sys-code{display:flex;gap:8px;direction:ltr;justify-content:center;margin:20px 0}
.sys-code i{width:46px;height:56px;border:1.5px solid #D5DFEC;background:var(--tint);border-radius:12px;display:grid;place-items:center;font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;font-size:24px;color:var(--navy);font-style:normal}
.sys-items{border:1px solid var(--line);border-radius:14px;overflow:hidden;margin:16px 0}
.sys-items .it{display:flex;gap:13px;align-items:center;padding:13px 15px}
.sys-items .it+.it{border-top:1px solid var(--line)}
.sys-items img{width:56px;height:50px;border-radius:9px;object-fit:cover;background:var(--canvas);flex:none}
.sys-items strong{font-size:13.5px;color:var(--navy);display:block;line-height:1.7}
.sys-items span{font-size:12px;color:var(--muted)}
.sys-items .pr{margin-right:auto;font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;color:var(--navy);font-size:14px;white-space:nowrap}
.sys-mail__foot{margin:22px 24px 0;padding-top:18px;border-top:1px solid var(--line);font-size:12px;color:var(--muted);line-height:2}
.sys-mail__foot a{color:var(--steel);font-weight:700}
.sys-vars{margin-top:40px}
@media (max-width:980px){.sys-grid{grid-template-columns:1fr}}

/* پیامک‌ها */
.sms-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;align-items:start}
.sms-phone{width:100%;max-width:330px;margin:0 auto;background:#E9EDF2;border-radius:36px;border:9px solid #10151d;overflow:hidden;box-shadow:var(--shadow-m)}
.sms-phone__head{background:#fff;padding:14px 18px 12px;text-align:center;border-bottom:1px solid var(--line)}
.sms-phone__head .avatar{width:46px;height:46px;font-size:18px;margin:0 auto 7px;border-radius:50%}
.sms-phone__head strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:14.5px;display:block}
.sms-phone__head span{font-size:11.5px;color:var(--muted)}
.sms-phone__body{padding:18px 15px 22px;min-height:300px}
.sms-day{text-align:center;font-size:11px;color:#8A94A3;margin-bottom:14px}
.sms-bubble{background:#fff;border-radius:18px;border-bottom-right-radius:5px;padding:13px 15px;font-size:13.5px;line-height:2;color:var(--text);box-shadow:0 1px 3px rgba(15,33,58,.08);max-width:94%}
.sms-bubble b{color:var(--navy)}
.sms-bubble .code{font-family:Peyda,IRANSansX,Tahoma,sans-serif;font-weight:700;font-size:21px;color:var(--navy);letter-spacing:2px;display:block;text-align:center;padding:6px 0 2px}
.sms-bubble a{color:var(--steel);font-weight:700;word-break:break-all}
.sms-time{font-size:11px;color:#8A94A3;margin-top:7px;padding-right:6px}
.sms-cap{text-align:center;margin-top:14px}
.sms-cap strong{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:15px;display:block}
.sms-cap span{font-size:12.5px;color:var(--muted)}
@media (max-width:1100px){.sms-grid{grid-template-columns:1fr 1fr}}
@media (max-width:700px){.sms-grid{grid-template-columns:1fr}}

/* نمایشگاه کامپوننت‌ها */
.cmp-nav{display:flex;gap:8px;flex-wrap:wrap;position:sticky;top:126px;z-index:10;background:var(--canvas);padding:12px 0}
.cmp-sec{margin-top:44px;scroll-margin-top:190px}
.cmp-sec>h2{font-size:24px;margin-bottom:6px}
.cmp-sec>.sub{color:var(--muted);font-size:14px;margin-bottom:18px;max-width:46em;line-height:1.95}
.cmp-box{background:#fff;border:1px solid var(--line);border-radius:var(--r-m);padding:24px}
.cmp-box+.cmp-box{margin-top:16px}
.cmp-box h3{font-size:16px;margin-bottom:16px}
.cmp-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.cmp-lbl{font-size:12px;color:var(--muted);display:block;margin-top:8px;text-align:center}
.cmp-swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.cmp-swatch{border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#fff}
.cmp-swatch i{display:block;height:74px}
.cmp-swatch div{padding:11px 14px;font-size:12.5px;color:var(--muted);line-height:1.8}
.cmp-swatch b{font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:13.5px;display:block}
.cmp-type div{padding:13px 0;border-bottom:1px solid var(--line);display:flex;align-items:baseline;gap:18px;flex-wrap:wrap}
.cmp-type div:last-child{border-bottom:0}
.cmp-type small{color:var(--muted);font-size:12px;white-space:nowrap}
.cmp-spin{width:17px;height:17px;border:2.5px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:cmp-rot .7s linear infinite;flex:none}
@keyframes cmp-rot{to{transform:rotate(360deg)}}
.btn[disabled]{opacity:.45;cursor:not-allowed}
.cmp-skel-card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px}
.cmp-sec .grid>*{min-width:0}
.otp{gap:8px}
.otp input{width:min(54px,12vw);height:min(60px,13.5vw)}
@media (max-width:900px){.cmp-swatches{grid-template-columns:1fr 1fr}.cmp-nav{top:0;position:static}}
</style>`;

const screen = (content, bar = '') =>
  `${CSS}<div class="a-screen"><div class="a-scroll">${content}</div>${bar}</div>`;
const fullScreen = content => `${CSS}<div class="a-screen a-screen--full">${content}</div>`;

const apc = (p, grid = false) => `<article class="apc${grid ? ' apc--grid' : ''}" data-name="${p.name} ${p.brand}" data-flag="${p.tag === 'خرید اقساطی' ? 'instalment' : p.tag === 'آریس' ? 'aris' : ''} ${p.off ? 'discount' : ''}">
  <div class="apc__img"><a href="${url('app/product/')}" aria-label="${p.name}"><img src="${img(p.img)}" alt="${p.name}" loading="lazy"></a>
    ${p.tag ? `<span class="apc__tag">${p.tag}</span>` : ''}${p.off ? `<span class="apc__off">٪${fa(p.off)}</span>` : ''}</div>
  <h3><a href="${url('app/product/')}">${p.name}</a></h3>
  <p class="apc__rate">${stars(p.rating)}<span>${fa(p.rating)} (${fa(p.reviews)})</span></p>
  <p class="apc__old">${p.old ? fa(p.old) : ''}</p>
  <p class="apc__price">${fa(p.price)} <small>تومان</small></p>
  <p class="apc__sellers">${fa(p.offers.length)} فروشنده</p>
</article>`;

const secHead = (title, href = 'app/categories/', link = 'همه را ببینید') =>
  `<div class="a-sec__head"><h2>${title}</h2><a class="link" href="${url(href)}">${link}</a></div>`;

const listRow = (ic, title, sub, href, n = '') => `<a class="a-row" href="${url(href)}">
  <span class="a-row__ic">${icon(ic)}</span>
  <span class="a-row__tx"><strong>${title}</strong>${sub ? `<span>${sub}</span>` : ''}</span>
  ${n ? `<span class="n">${n}</span>` : ''}<span class="chev" aria-hidden="true">‹</span></a>`;

const stickyBar = (label, amount, btn, href, attrs = '') => `<div class="a-sticky">
  <div class="a-sticky__price"><span>${label}</span><strong>${fa(amount)} <small>تومان</small></strong></div>
  <a class="btn btn--primary" href="${url(href)}" ${attrs}>${btn}</a>
</div>`;

const appNote = `<p class="a-note">این نسخه برای بررسی طراحی اپ است و داده‌های آن نمونه‌اند.<br>حساب، سبد و سفارش شما در اپ و وب‌سایت یکی است.</p>`;

/* ================= اسپلش ================= */
function splash() {
  const body = fullScreen(`
  <div class="a-splash">
    <div class="a-splash__mark" aria-hidden="true">
      <span class="a-splash__hx"></span><span class="a-splash__ln"></span><span class="a-splash__rg"></span>
    </div>
    <img src="${url('assets/logo/2sarsoud-logo-white.svg')}" alt="نشان دوسر سود">
    <h2>دوسر سود</h2>
    <p>بازار آنلاین کالای خانه و جهیزیه، از چند فروشنده، با امکان خرید اقساطی.</p>
    <div class="a-splash__load" aria-hidden="true"><i></i></div>
    <a class="btn btn--white" href="${url('app/onboarding/')}">ورود به اپ</a>
    <small>پشتیبانی ۲۴ ساعته، همه‌ی روزهای هفته</small>
  </div>`);
  return appShell({ title: 'اسپلش اپ', active: '', nav: false, body });
}

/* ================= آنبوردینگ ================= */
function onboarding() {
  const slides = [
    ['hero.webp', 'جهیزیه‌تان را یک‌جا بچینید',
      'از یخچال و اجاق تا فرش و مبل، از چند فروشنده‌ی مختلف در یک سبد. فهرست جهیزیه را اتاق به اتاق کامل کنید و هر قلم را که خریدید، تیک بزنید.',
      ['ارسال رایگان بالای ۵ میلیون تومان', '۷ روز مهلت بازگشت']],
    ['kitchen.webp', 'سبد را بچینید، قسطی بخرید',
      'اگر خواستید، مبلغ سبد را قسطی پرداخت کنید. تأمین‌کننده را خودتان انتخاب می‌کنید و شرایط هر کدام، پیش از پرداخت کامل نشان داده می‌شود.',
      ['بانک تجارت', 'بانک مهر', 'دیجی‌پی', 'تارا']],
    ['aris-room.webp', 'با آریس، در اتاق خودتان ببینید',
      'از کف اتاق عکس بگیرید و فرش را همان‌جا ببینید. برای مبلمان هم مدل سه‌بعدی کالا را با واقعیت افزوده در خانه‌تان جا بیندازید.',
      ['فرش روی کف اتاق شما', 'مدل سه‌بعدی مبلمان']],
  ];
  const body = fullScreen(`
  <div class="a-ob">
    <a class="a-ob__skip" href="${url('app/')}">رد کردن</a>
    <div class="a-ob__slides" id="ob-slides">
      ${slides.map(([im, t, d, facts]) => `<section class="a-ob__slide">
        <img class="a-ob__img" src="${img(im)}" alt="">
        <h2>${t}</h2><p>${d}</p>
        <div class="a-ob__facts">${facts.map(f => badge(f)).join('')}</div>
      </section>`).join('')}
    </div>
    <div class="a-ob__foot">
      <div class="a-dots" id="ob-dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
      <button class="btn btn--primary btn--block" type="button" id="ob-next" style="min-height:54px">بعدی</button>
      <p class="small muted" style="text-align:center;margin-top:14px">حساب دارید؟ <a class="link" href="${url('app/account/')}">وارد شوید</a></p>
    </div>
  </div>
  <script>
  (function(){
    var box=document.getElementById('ob-slides'),dots=document.querySelectorAll('#ob-dots i'),btn=document.getElementById('ob-next');
    function idx(){return Math.round(Math.abs(box.scrollLeft)/box.clientWidth);}
    function paint(){var i=Math.min(2,idx());dots.forEach(function(d,j){d.classList.toggle('on',j===i);});
      btn.textContent=i===2?'شروع خرید':'بعدی';}
    box.addEventListener('scroll',paint,{passive:true});paint();
    btn.addEventListener('click',function(){var i=idx();
      if(i>=2){location.href='${url('app/')}';return;}
      box.scrollTo({left:-(i+1)*box.clientWidth,behavior:'smooth'});});
  })();
  </script>`);
  return appShell({ title: 'آنبوردینگ اپ', active: '', nav: false, body });
}

/* ================= خانه‌ی اپ ================= */
function appHome() {
  const offers = PRODUCTS.filter(p => p.off).slice(0, 6);
  const best = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const body = screen(`
  <div class="a-top">
    <div class="a-top__row">
      <img src="${url('assets/logo/2sarsoud-logo.svg')}" alt="دوسر سود">
      <span class="a-city">${icon('pin')} ارسال به <b>تهران</b></span>
      <a class="icon-btn a-bell" href="${url('app/notifications/')}" aria-label="اعلان‌ها" style="width:40px;height:40px">${icon('bell')}<span class="n">۳</span></a>
    </div>
    <a class="a-search" href="${url('app/search/')}">${icon('search')}<span>جست‌وجو در کالاهای خانه، مثلاً یخچال دوقلو</span></a>
  </div>
  <div class="a-wrap" style="padding-top:16px">
    <div class="a-rail" aria-label="پیشنهادهای دوسر سود">
      <a class="a-banner a-banner--navy" href="${url('app/categories/')}">
        <strong>جهیزیه، اتاق به اتاق</strong>
        <span>فهرست آماده برای آشپزخانه، پذیرایی و اتاق خواب.</span>
        <span class="go">دیدن فهرست</span></a>
      <a class="a-banner a-banner--steel" href="${url('app/checkout/')}">
        <strong>خرید اقساطی با چهار تأمین‌کننده</strong>
        <span>بانک تجارت، بانک مهر، دیجی‌پی و تارا. شرایط هر کدام پیش از پرداخت روشن است.</span>
        <span class="go">چطور کار می‌کند؟</span></a>
      <a class="a-banner a-banner--img" href="${url('app/product/')}">
        <img src="${img('aris-room.webp')}" alt=""><span class="veil"></span>
        <span class="in"><strong>آریس: فرش در اتاق شما</strong>
        <span>قبل از خرید، فرش را روی کف اتاقتان ببینید.</span>
        <span class="go">امتحان آریس</span></span></a>
    </div>

    <section class="a-sec" aria-label="دسته‌بندی‌ها">
      ${secHead('هر چه خانه لازم دارد')}
      <div class="a-cats">
        ${CATS.map(c => `<a class="a-cat" href="${url('app/categories/')}"><img src="${img(c.img)}" alt="" loading="lazy">${c.name}</a>`).join('')}
      </div>
    </section>

    <section class="a-sec a-offers" aria-label="پیشنهادهای شگفت‌انگیز">
      <div class="a-sec__head">
        <h2>پیشنهادهای شگفت‌انگیز</h2>
        <div class="countdown a-count" data-countdown="14" aria-label="زمان باقی‌مانده‌ی پیشنهادها"></div>
      </div>
      <div class="a-rail" style="margin:0 -16px">${offers.map(p => apc(p)).join('')}</div>
      <a class="link" href="${url('app/search/')}">همه‌ی پیشنهادهای امروز</a>
    </section>

    <section class="a-sec" aria-label="فهرست جهیزیه">
      <div class="a-check" data-checklist>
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
        <a class="checklist__more" href="${url('app/categories/')}">کامل کردن فهرست، اتاق به اتاق</a>
      </div>
    </section>

    <section class="a-sec" aria-label="پرفروش‌ها">
      ${secHead('پرفروش‌های جهیزیه', 'app/search/')}
      <div class="a-grid2">${best.map(p => apc(p, true)).join('')}</div>
    </section>

    <section class="a-sec" aria-label="خرید اقساطی">
      ${secHead('خرید اقساطی با', 'app/checkout/', 'شرایط هر کدام')}
      <div class="a-providers"><span>بانک تجارت</span><span>بانک مهر</span><span>دیجی‌پی</span><span>تارا</span></div>
      <p class="small muted mt-s" style="line-height:1.9">تعداد قسط‌ها و مبلغ هر قسط، پیش از پرداخت و طبق شرایط همان تأمین‌کننده نشان داده می‌شود.</p>
    </section>

    <section class="a-sec" aria-label="چرا دوسر سود">
      <ul class="a-trust">
        <li>${icon('refresh')}<strong>۷ روز مهلت بازگشت</strong><span>تا ۷ روز بعد از تحویل، درخواست بازگشت بدهید.</span></li>
        <li>${icon('truck')}<strong>ارسال رایگان بالای ۵ میلیون</strong><span>زیر این مبلغ، هزینه‌ی ارسال پس‌کرایه است.</span></li>
        <li>${icon('msg')}<strong>پشتیبانی ۲۴ ساعته</strong><span>تلفن، گفت‌وگوی آنلاین و تیکت، هر ساعت.</span></li>
        <li>${icon('star')}<strong>امتیاز باشگاه</strong><span>هر ۱۰۰ هزار تومان خرید، یک امتیاز برای شما.</span></li>
      </ul>
    </section>

    <section class="a-sec" aria-label="برندها">
      ${secHead('برندهای خانه', 'app/categories/', 'همه‌ی برندها')}
      <div class="a-chips">${BRANDS.slice(0, 8).map(b => `<a class="chip" href="${url('app/search/')}">${b.name}</a>`).join('')}</div>
    </section>

    <section class="a-sec" aria-label="مجله‌ی دوسر سود">
      ${secHead('مجله‌ی دوسر سود', 'app/', 'همه‌ی مقاله‌ها')}
      <div class="a-rail">${POSTS.slice(0, 4).map(p => `<a class="a-post" href="${url('app/')}">
        <img src="${img(p.img)}" alt="" loading="lazy">
        <div><span>${p.cat} · خواندن: ${p.read}</span><h3>${p.title}</h3></div></a>`).join('')}
      </div>
    </section>
    ${appNote}
  </div>`);
  return appShell({ title: 'خانه‌ی اپ', active: 'app/', body });
}

/* ================= دسته‌بندی اپ ================= */
function appCategories() {
  const panels = CATS.map((c, i) => {
    const items = PRODUCTS.filter(p => p.cat === c.slug);
    const shown = (items.length ? items : PRODUCTS.slice(i, i + 3)).slice(0, 4);
    return `<section class="a-catpanel" data-cat-panel="${c.slug}" ${i ? 'hidden' : ''} aria-label="${c.name}">
      <div class="a-catpanel__banner"><img src="${img(c.img)}" alt="" loading="lazy"><strong>${c.name}</strong></div>
      <div class="a-subs">${c.subs.map(s => `<a href="${url('app/search/')}">${s}</a>`).join('')}
        <a href="${url('app/search/')}" style="color:var(--steel)">همه‌ی ${c.name}</a></div>
      <div class="a-sec__head"><h2 style="font-size:16px">پیشنهادهای این دسته</h2></div>
      <div class="a-grid2">${shown.map(p => apc(p, true)).join('')}</div>
    </section>`;
  }).join('');
  const body = screen(`
  ${appBar('دسته‌بندی‌ها')}
  <div style="padding:14px 16px 4px;background:#fff">
    <a class="a-search" href="${url('app/search/')}" style="margin:0">${icon('search')}<span>جست‌وجو در همه‌ی کالاها</span></a>
  </div>
  <div class="a-catlayout">
    <nav class="a-catrail" aria-label="دسته‌های اصلی">
      ${CATS.map((c, i) => `<button type="button" data-cat-btn="${c.slug}" class="${i ? '' : 'on'}" aria-pressed="${i ? 'false' : 'true'}">
        <img src="${img(c.img)}" alt="">${c.name}</button>`).join('')}
    </nav>
    <div style="flex:1;min-width:0">${panels}</div>
  </div>
  ${appNote}
  <script>
  (function(){
    var btns=document.querySelectorAll('[data-cat-btn]'),panels=document.querySelectorAll('[data-cat-panel]');
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b?'true':'false');});
      panels.forEach(function(p){p.hidden=p.dataset.catPanel!==b.dataset.catBtn;});
    });});
  })();
  </script>`);
  return appShell({ title: 'دسته‌بندی اپ', active: 'app/categories/', body });
}

/* ================= جست‌وجوی اپ ================= */
function appSearch() {
  const results = PRODUCTS.slice(0, 12);
  const body = screen(`
  <div class="a-top">
    <div class="a-top__row">
      <a class="icon-btn" href="${url('app/')}" aria-label="بازگشت" style="width:40px;height:40px">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></a>
      <label class="a-search" style="margin:0;flex:1">${icon('search')}
        <input id="a-q" type="search" value="فرش" placeholder="جست‌وجو در کالاهای خانه" aria-label="جست‌وجو" autocomplete="off"></label>
    </div>
    <div class="a-chips" style="margin-top:13px" role="group" aria-label="فیلتر سریع">
      <button class="chip on" type="button" data-flag="">همه</button>
      <button class="chip" type="button" data-flag="instalment">قابل خرید اقساطی</button>
      <button class="chip" type="button" data-flag="discount">تخفیف‌دار</button>
      <button class="chip" type="button" data-flag="aris">قابل دیدن با آریس</button>
    </div>
  </div>
  <div class="a-wrap">
    <section aria-label="جست‌وجوهای اخیر">
      <div class="a-sec__head"><h2 style="font-size:16px">جست‌وجوهای اخیر شما</h2>
        <button class="link" type="button" data-demo-toast="جست‌وجوهای اخیر شما پاک شد." style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer">پاک کردن</button></div>
      <div class="a-chips">
        ${['یخچال ساید', 'مبل راحتی', 'سرویس غذاخوری'].map(t =>
          `<button class="chip" type="button" data-term="${t}">${icon('clock')}${t}</button>`).join('')}
      </div>
    </section>
    <section class="a-sec" aria-label="جست‌وجوهای پرطرفدار">
      <div class="a-sec__head"><h2 style="font-size:16px">پرطرفدارهای این روزها</h2></div>
      <div class="a-card" style="padding:6px 16px">
        <div class="a-trend">
          ${['جهیزیه', 'تلویزیون ۵۵ اینچ', 'فرش ماشینی', 'ماشین لباسشویی', 'لوستر مدرن'].map((t, i) =>
            `<a href="#" data-term="${t}"><b>${fa(i + 1)}</b>${t}<span class="chev" aria-hidden="true">‹</span></a>`).join('')}
        </div>
      </div>
    </section>
    <section class="a-sec" aria-label="نتیجه‌های جست‌وجو">
      <div class="a-sec__head"><h2 style="font-size:16px" id="a-res-title">نتیجه‌ها</h2>
        <span class="small muted" id="a-res-count"></span></div>
      <div class="a-grid2" id="a-results">${results.map(p => apc(p, true)).join('')}</div>
      <div id="a-no-result" hidden>
        ${emptyState('برای این جست‌وجو کالایی پیدا نشد',
          'نام کالا را ساده‌تر بنویسید یا یکی از دسته‌بندی‌ها را ببینید. اگر کالای خاصی می‌خواهید، پشتیبانی ۲۴ ساعته کنارتان است.',
          'دیدن دسته‌بندی‌ها', 'app/categories/')}
      </div>
    </section>
    ${appNote}
  </div>
  <script>
  (function(){
    var q=document.getElementById('a-q'),cards=[].slice.call(document.querySelectorAll('#a-results .apc')),
        count=document.getElementById('a-res-count'),empty=document.getElementById('a-no-result'),
        title=document.getElementById('a-res-title'),flag='';
    var faN=function(n){return Number(n).toLocaleString('fa-IR');};
    function apply(){
      var v=q.value.trim(),shown=0;
      cards.forEach(function(c){
        var ok=(!v||c.dataset.name.indexOf(v)>-1)&&(!flag||(c.dataset.flag||'').indexOf(flag)>-1);
        c.style.display=ok?'':'none';if(ok)shown++;
      });
      count.textContent=faN(shown)+' کالا';
      title.textContent=v?'نتیجه‌ها برای «'+v+'»':'نتیجه‌ها';
      empty.hidden=shown>0;
    }
    q.addEventListener('input',apply);
    document.querySelectorAll('[data-flag]').forEach(function(b){b.addEventListener('click',function(){
      document.querySelectorAll('[data-flag]').forEach(function(x){x.classList.toggle('on',x===b);});
      flag=b.dataset.flag;apply();});});
    document.querySelectorAll('[data-term]').forEach(function(b){b.addEventListener('click',function(e){
      e.preventDefault();q.value=b.dataset.term;apply();
      document.getElementById('a-results').scrollIntoView({behavior:'smooth',block:'start'});});});
    apply();
  })();
  </script>`);
  return appShell({ title: 'جست‌وجوی اپ', active: 'app/search/', body });
}

/* ================= کالای اپ ================= */
function appProduct() {
  const p = productById('p9');
  const related = PRODUCTS.filter(x => x.id !== p.id && (x.cat === 'carpet' || x.room === 'living')).slice(0, 6);
  const offers = p.offers.map((o, i) => {
    const s = sellerById(o.seller);
    return `<label class="a-offer">
      <input type="radio" name="a-seller" ${i ? '' : 'checked'}>
      <span class="avatar">${s.initial}</span>
      <span class="a-offer__tx">
        <strong>${s.name}</strong> ${i ? '' : badge('بهترین پیشنهاد', 'ok')}
        <span class="small muted" style="display:block;line-height:1.85">${stars(s.rating)} ${fa(s.rating)} از ${fa(s.reviews)} نظر · ${s.city}<br>${o.ship} · ${o.warranty}</span>
      </span>
      <span class="a-offer__price"><strong>${fa(o.price)}</strong><span>تومان · قابل خرید اقساطی</span></span>
    </label>`;
  }).join('');
  const content = `
  ${appBar('جزئیات کالا', 'app/search/')}
  <div class="a-gallery">
    <div class="gallery__main">
      <img id="gallery-main" src="${img(p.img)}" alt="${p.name}">
      <span class="tag">قابل دیدن با آریس</span>
      <span class="pc__off">٪${fa(p.off)} تخفیف</span>
      <button class="pc__fav" type="button" data-fav aria-label="افزودن به علاقه‌مندی‌ها">${icon('heart')}</button>
    </div>
    <div class="gallery__thumbs">
      ${[p.img, 'aris-room.webp', 'room-sofa-wall.webp', 'room-living.webp'].map((im, i) =>
        `<button type="button" class="${i ? '' : 'on'}" data-src="${img(im)}" aria-label="عکس ${fa(i + 1)}"><img src="${img(im)}" alt=""></button>`).join('')}
    </div>
  </div>
  <div class="a-wrap" style="padding-top:14px">
    <p class="small muted">برند: <a class="link" href="${url('app/search/')}">${p.brand}</a> · <a class="link" href="${url('app/categories/')}">فرش ماشینی</a></p>
    <h1 style="font-size:20px;margin:9px 0;line-height:1.6">${p.name}</h1>
    <p class="pc__rate" style="margin:0">${stars(p.rating)}<span>${fa(p.rating)} از ${fa(p.reviews)} نظر خریداران</span>
      <span style="margin-right:auto" class="row">
        <button class="icon-btn" type="button" data-demo-toast="پیوند این کالا برای اشتراک‌گذاری آماده شد." aria-label="اشتراک‌گذاری" style="width:38px;height:38px">${icon('send')}</button>
      </span></p>
    <div class="a-card mt-s">
      <div class="row row--between">
        <div><span class="small muted">بهترین قیمت از ${fa(p.offers.length)} فروشنده</span>
          <div class="pc__old" style="margin:3px 0">${fa(p.old)} تومان</div>
          <strong class="num" style="font-size:23px">${toman(p.price)}</strong></div>
        ${badge('موجود', 'ok')}
      </div>
      <hr class="divider" style="margin:14px 0">
      <ul class="small" style="display:grid;gap:8px;color:var(--muted);line-height:1.9">
        <li>${icon('truck')} ارسال رایگان است، چون مبلغ سفارش بالای ۵ میلیون تومان است.</li>
        <li>${icon('refresh')} ۷ روز مهلت بازگشت کالا بعد از تحویل دارید.</li>
        <li>${icon('card')} قابل خرید اقساطی با بانک تجارت، بانک مهر، دیجی‌پی و تارا.</li>
        <li>${icon('star')} با خرید این کالا ${fa(215)} امتیاز باشگاه می‌گیرید.</li>
      </ul>
    </div>

    <div class="alert alert--info mt-s"><span><strong>با آریس ببینید:</strong> از کف اتاقتان عکس بگیرید و همین فرش را روی آن ببینید، قبل از این‌که بخرید.</span></div>
    <button class="btn btn--navy btn--block mt-s" type="button" data-demo-toast="در اپ واقعی، دوربین برای عکس گرفتن از کف اتاق باز می‌شود.">${icon('eye')} دیدن فرش در اتاق من</button>

    <section class="a-sec" aria-label="پیشنهاد فروشنده‌ها">
      <div class="a-sec__head"><h2>پیشنهاد فروشنده‌ها</h2><span class="small muted">${fa(p.offers.length)} فروشنده</span></div>
      ${offers}
      <p class="small muted" style="line-height:1.9">قیمت، زمان ارسال و ضمانت هر فروشنده را شفاف می‌بینید و انتخاب با شماست.</p>
    </section>

    <section class="a-sec" aria-label="درباره‌ی کالا">
      <div class="a-sec__head"><h2>درباره‌ی این فرش</h2></div>
      <p class="muted" style="line-height:2;font-size:14.5px">${p.desc}</p>
      <div class="a-card mt-s" style="padding:6px 16px">
        <table class="spec-table"><tbody>
          ${p.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
          <tr><th>برند</th><td>${p.brand}</td></tr>
          <tr><th>کشور سازنده</th><td>ایران</td></tr>
        </tbody></table>
      </div>
    </section>

    <section class="a-sec" aria-label="نظر خریداران">
      <div class="a-sec__head"><h2>نظر خریداران</h2><a class="link" href="${url('app/product/')}">همه‌ی ${fa(p.reviews)} نظر</a></div>
      ${[['مریم از تهران', 5, 'رنگ فرش دقیقاً همان چیزی بود که در آریس دیدم. بافتش هم خیلی خوب است و روی کف سر نمی‌خورد.', '۲ هفته پیش'],
         ['زهرا از تهران', 5, 'با مبل طوسی ما خیلی خوب ست شد. قیمتش هم از مغازه‌های محل کمتر بود.', '۱ ماه پیش']]
        .map(([n, r, t, d]) => `<div class="a-card" style="margin-bottom:10px">
          <div class="row"><span class="avatar" style="width:40px;height:40px;font-size:15px">${n[0]}</span>
            <div><strong style="color:var(--navy);font-size:14px">${n}</strong>
            <div class="small muted">${d} · خرید تأییدشده</div></div>
            <span style="margin-right:auto">${stars(r)}</span></div>
          <p class="muted mt-s" style="line-height:1.95;font-size:14px">${t}</p></div>`).join('')}
    </section>

    <section class="a-sec" aria-label="پرسش و پاسخ">
      <div class="a-sec__head"><h2>پرسش و پاسخ</h2></div>
      <div class="acc">
        <div class="acc__item open">
          <button class="acc__btn" type="button" style="font-size:14.5px;padding:16px">این فرش برای اتاق ۱۲ متری مناسب است؟<span class="chev">${icon('chev')}</span></button>
          <div class="acc__body" style="padding:0 16px 16px">بله، اندازه‌ی ۲ در ۳ برای اتاق ۱۲ متری اندازه‌ی خوبی است. با آریس هم می‌توانید روی کف اتاقتان ببینیدش.</div>
        </div>
        <div class="acc__item">
          <button class="acc__btn" type="button" style="font-size:14.5px;padding:16px">اگر رنگش با خانه‌ام جور نشد چه کار کنم؟<span class="chev">${icon('chev')}</span></button>
          <div class="acc__body" style="padding:0 16px 16px">تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید. اگر کالا معیوب یا اشتباه باشد، ارسال برگشت با ماست.</div>
        </div>
      </div>
      <form data-demo-form data-toast="پرسشتان ثبت شد و پاسخش برایتان پیامک می‌شود." class="mt-s">
        <div class="field"><label for="a-qa">پرسشتان درباره‌ی این کالا</label>
          <textarea class="input" id="a-qa" placeholder="مثلاً: رنگ زمینه‌اش دقیقاً سرمه‌ای است یا آبی؟" style="min-height:84px"></textarea></div>
        <button class="btn btn--line" type="submit">ثبت پرسش</button>
      </form>
    </section>

    <section class="a-sec" aria-label="کالاهای مرتبط">
      ${secHead('کالاهای مرتبط', 'app/search/')}
      <div class="a-rail">${related.map(x => apc(x)).join('')}</div>
    </section>
    ${appNote}
  </div>`;
  const bar = `<div class="a-sticky">
    <div class="a-sticky__price"><span>بهترین قیمت</span><strong>${fa(p.price)} <small>تومان</small></strong></div>
    <button class="btn btn--primary" type="button" data-add-cart>افزودن به سبد خرید</button>
  </div>`;
  return appShell({ title: 'کالای اپ', active: 'app/', body: screen(content, bar) });
}

/* ================= سبد خرید اپ ================= */
const CART = [[productById('p11'), 1], [productById('p14'), 2], [productById('p20'), 1]];
const CART_TOTAL = CART.reduce((s, [p, q]) => s + p.price * q, 0);

function appCart() {
  const groups = [
    ['فروشگاه خانه‌ی سبز', 'تهران', [CART[0], CART[1]]],
    ['لوازم خانگی پارس', 'تهران', [CART[2]]],
  ];
  const content = `
  ${appBar('سبد خرید')}
  <div class="a-wrap">
    <div class="alert alert--ok" style="margin-bottom:16px"><span>سبد شما به سقف ارسال رایگان رسیده است؛ ارسال این سفارش <strong>رایگان</strong> است.</span></div>
    ${groups.map(([name, city, items]) => `
    <div class="row" style="margin:6px 2px 11px">
      <span class="avatar" style="width:36px;height:36px;font-size:14px;border-radius:10px">${name.replace('فروشگاه ', '').replace('لوازم خانگی ', '')[0]}</span>
      <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:14.5px">${name}</strong>
      <span class="small muted">ارسال از ${city}</span>
    </div>
    ${items.map(([p, q]) => `<div class="a-cartitem">
      <img src="${img(p.img)}" alt="${p.name}">
      <div style="flex:1;min-width:0">
        <h3>${p.name}</h3>
        <p class="small muted" style="line-height:1.85">${p.offers[0].warranty} · ${p.offers[0].ship}</p>
        <div class="row row--between mt-s">
          <span class="qty a-qty"><button type="button" data-qty="-1" aria-label="کم کردن تعداد">−</button><output>${fa(q)}</output><button type="button" data-qty="1" aria-label="زیاد کردن تعداد">+</button></span>
          <strong class="num">${toman(p.price * q)}</strong>
        </div>
        <div class="row mt-s" style="gap:16px">
          <button class="link" type="button" data-demo-toast="کالا برای خرید بعدی ذخیره شد." style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer;font-size:13px">ذخیره برای بعد</button>
          <button class="link" type="button" data-demo-toast="کالا از سبد شما برداشته شد." style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer;font-size:13px;color:var(--err)">حذف از سبد</button>
        </div>
      </div>
    </div>`).join('')}`).join('')}

    <form data-demo-form data-toast="کد تخفیف بررسی شد. اگر معتبر باشد، مبلغش از جمع سبد کم می‌شود." class="a-card mt">
      <div class="field" style="margin:0"><label for="a-code">کد تخفیف دارید؟</label>
        <div class="row" style="flex-wrap:nowrap">
          <input class="input" id="a-code" placeholder="کد را این‌جا بنویسید" style="flex:1">
          <button class="btn btn--navy" type="submit" style="min-height:48px">اعمال</button>
        </div>
        <p class="hint">کدهای باشگاه و جشنواره‌ها این‌جا اعمال می‌شوند.</p></div>
    </form>

    <div class="a-card mt">
      <div class="price-line"><span>جمع کالاها (${fa(CART.length)} کالا)</span><span>${toman(CART_TOTAL)}</span></div>
      <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
      <div class="price-line"><span>امتیاز باشگاه این خرید</span><span>${fa(Math.floor(CART_TOTAL / 100000))} امتیاز</span></div>
      <div class="price-line total"><span>مبلغ قابل پرداخت</span><span>${toman(CART_TOTAL)}</span></div>
      <p class="small muted mt-s" style="line-height:1.9">${icon('card')} می‌توانید همین سبد را قسطی هم بخرید؛ در مرحله‌ی پرداخت، تأمین‌کننده را انتخاب می‌کنید.</p>
    </div>

    <section class="a-sec" aria-label="خرید دوباره">
      ${secHead('شاید این‌ها را هم لازم داشته باشید', 'app/search/')}
      <div class="a-rail">${[productById('p3'), productById('p8'), productById('p12'), productById('p2')].map(p => apc(p)).join('')}</div>
    </section>
    ${appNote}
  </div>`;
  const bar = stickyBar('مبلغ قابل پرداخت', CART_TOTAL, 'ادامه و تسویه', 'app/checkout/');
  return appShell({ title: 'سبد خرید اپ', active: 'app/cart/', body: screen(content, bar) });
}

/* ================= تسویه‌ی اپ ================= */
function appCheckout() {
  const content = `
  ${appBar('تسویه و پرداخت', 'app/cart/')}
  <div class="a-wrap">
    <ol class="a-steps" aria-label="مرحله‌های خرید">
      <li class="done"><span class="dot-n">✓</span><span>سبد خرید</span></li><li class="bar-l" aria-hidden="true"></li>
      <li class="on"><span class="dot-n">۲</span><span>نشانی و ارسال</span></li><li class="bar-l" aria-hidden="true"></li>
      <li><span class="dot-n">۳</span><span>پرداخت</span></li>
    </ol>

    <section aria-label="نشانی تحویل">
      <div class="a-sec__head"><h2 style="font-size:16px">نشانی تحویل</h2>
        <button class="link" type="button" data-demo-toast="فرم نشانی تازه در اپ واقعی این‌جا باز می‌شود." style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer">نشانی تازه</button></div>
      <label class="a-pick"><input type="radio" name="a-addr" checked><span class="dot"></span>
        <span class="a-pick__tx"><strong>خانه ${badge('پیش‌فرض', 'ok')}</strong>
          <span>تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳<br>گیرنده: سارا محمدی · کد پستی: ۱۱۳۴۵۶۷۸۹۰</span></span></label>
      <label class="a-pick"><input type="radio" name="a-addr"><span class="dot"></span>
        <span class="a-pick__tx"><strong>خانه‌ی اصفهان</strong>
          <span>اصفهان، خیابان نمونه، پلاک ۴، واحد ۱<br>گیرنده: سارا محمدی</span></span></label>
      <p class="small muted" style="line-height:1.9">فعلاً در تهران و اصفهان ارسال داریم و شهرهای دیگر به‌زودی اضافه می‌شوند.</p>
    </section>

    <section class="a-sec" aria-label="شیوه‌ی ارسال">
      <div class="a-sec__head"><h2 style="font-size:16px">شیوه‌ی ارسال</h2></div>
      <label class="a-pick"><input type="radio" name="a-ship" checked><span class="dot"></span>
        <span class="a-pick__tx"><strong>ارسال عادی · رایگان</strong>
          <span>تحویل ۱ تا ۳ روز کاری، با هماهنگی قبلی. چون مبلغ سفارش بالای ۵ میلیون تومان است، هزینه‌ی ارسال نمی‌پردازید.</span></span></label>
      <label class="a-pick"><input type="radio" name="a-ship"><span class="dot"></span>
        <span class="a-pick__tx"><strong>ارسال سریع</strong>
          <span>تحویل فردا در بازه‌ای که خودتان انتخاب می‌کنید. هزینه‌اش پیش از پرداخت نشان داده می‌شود.</span></span></label>
      <div class="field mt-s"><label for="a-slot">بازه‌ی تحویل دلخواهتان</label>
        <select class="input" id="a-slot">
          <option>شنبه، ۹ تا ۱۲</option><option>شنبه، ۱۲ تا ۱۵</option>
          <option>شنبه، ۱۵ تا ۱۸</option><option>یکشنبه، ۹ تا ۱۲</option>
        </select></div>
    </section>

    <section class="a-sec" aria-label="پرداخت">
      <div class="a-sec__head"><h2 style="font-size:16px">پرداخت</h2></div>
      <label class="a-pick"><input type="radio" name="a-pay" checked><span class="dot"></span>
        <span class="a-pick__tx"><strong>پرداخت آنلاین</strong>
          <span>با کارت بانکی، از درگاه امن پرداخت.</span></span></label>
      <label class="a-pick"><input type="radio" name="a-pay"><span class="dot"></span>
        <span class="a-pick__tx"><strong>پرداخت اقساطی</strong>
          <span>تأمین‌کننده را انتخاب کنید؛ اعتبارسنجی طبق روال همان تأمین‌کننده انجام می‌شود و تعداد و مبلغ قسط‌ها پیش از پرداخت نشان داده می‌شود.</span></span></label>
      <fieldset style="border:0;padding:0;margin:4px 0 14px">
        <legend class="small muted" style="margin-bottom:9px;padding:0">تأمین‌کننده‌ی اعتبار</legend>
        <div class="a-prov">
          <label><input type="radio" name="a-prov" checked><span>بانک تجارت</span></label>
          <label><input type="radio" name="a-prov"><span>بانک مهر</span></label>
          <label><input type="radio" name="a-prov"><span>دیجی‌پی</span></label>
          <label><input type="radio" name="a-prov"><span>تارا</span></label>
        </div>
      </fieldset>
      <div class="a-card">
        <div class="row row--between">
          <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:14.5px">استفاده از کیف پول</strong>
            <span class="small muted" style="display:block">موجودی شما: ${toman(680000)}</span></div>
          <label class="switch"><input type="checkbox" checked aria-label="استفاده از کیف پول"><span class="tr"></span></label>
        </div>
        <p class="small muted mt-s" style="line-height:1.9">با روشن بودن این گزینه، موجودی کیف پول از مبلغ قابل پرداخت کم می‌شود.</p>
      </div>
    </section>

    <section class="a-sec" aria-label="خلاصه‌ی سفارش">
      <div class="a-sec__head"><h2 style="font-size:16px">خلاصه‌ی سفارش</h2>
        <a class="link" href="${url('app/cart/')}">ویرایش سبد</a></div>
      <div class="a-card">
        ${CART.map(([p, q]) => `<div class="row" style="margin-bottom:12px;flex-wrap:nowrap">
          <img src="${img(p.img)}" alt="" style="width:52px;height:46px;border-radius:9px;object-fit:cover;background:var(--canvas);flex:none">
          <span style="flex:1;min-width:0;font-size:13px;line-height:1.7">${p.name}${q > 1 ? ' × ' + fa(q) : ''}</span>
          <strong class="num" style="font-size:13.5px;white-space:nowrap">${fa(p.price * q)}</strong></div>`).join('')}
        <hr class="divider" style="margin:14px 0">
        <div class="price-line"><span>جمع کالاها</span><span>${toman(CART_TOTAL)}</span></div>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
        <div class="price-line"><span>پرداخت از کیف پول</span><span>− ${toman(680000)}</span></div>
        <div class="price-line total"><span>مبلغ قابل پرداخت</span><span>${toman(CART_TOTAL - 680000)}</span></div>
        <p class="small muted mt-s" style="line-height:1.9">با این خرید ${fa(Math.floor(CART_TOTAL / 100000))} امتیاز باشگاه می‌گیرید. پرداخت شما به معنای پذیرش قوانین خرید است.</p>
      </div>
    </section>
    ${appNote}
  </div>`;
  const bar = `<div class="a-sticky">
    <div class="a-sticky__price"><span>مبلغ قابل پرداخت</span><strong>${fa(CART_TOTAL - 680000)} <small>تومان</small></strong></div>
    <button class="btn btn--primary" type="button" data-demo-toast="در اپ واقعی، این‌جا به درگاه پرداخت یا روال تأمین‌کننده‌ی قسط می‌روید.">پرداخت و ثبت سفارش</button>
  </div>`;
  return appShell({ title: 'تسویه‌ی اپ', active: 'app/cart/', body: screen(content, bar) });
}

/* ================= حساب کاربری اپ ================= */
function appAccount() {
  const body = screen(`
  ${appBar('حساب من')}
  <div class="a-wrap">
    <div class="a-profile">
      <div class="a-profile__row">
        <span class="avatar">س</span>
        <div><strong>سارا محمدی</strong><span dir="ltr">0912 ••• 4831</span><br>
          <span>سطح باشگاه: نقره‌ای</span></div>
        <a class="icon-btn" href="${url('app/account/')}" aria-label="ویرایش پروفایل" style="margin-right:auto;position:relative;z-index:1;width:40px;height:40px">${icon('edit')}</a>
      </div>
      <div class="a-profile__stats">
        <div><b>${fa(ORDERS.length)}</b><small>سفارش</small></div>
        <div><b>${fa(185)}</b><small>امتیاز باشگاه</small></div>
        <div><b>${fa(680000)}</b><small>تومان در کیف پول</small></div>
      </div>
    </div>

    <section class="a-sec" aria-label="سفارش‌های من">
      <div class="a-sec__head"><h2>سفارش‌های من</h2><a class="link" href="${url('app/account/')}">همه‌ی سفارش‌ها</a></div>
      <div class="a-orders">
        <a href="${url('app/account/')}">${icon('box')}در حال آماده‌سازی<span class="n">۱</span></a>
        <a href="${url('app/account/')}">${icon('truck')}در حال ارسال<span class="n">۱</span></a>
        <a href="${url('app/account/')}">${icon('check')}تحویل شده</a>
        <a href="${url('app/account/')}">${icon('refresh')}مرجوعی</a>
      </div>
      <div class="a-card mt-s">
        <div class="row row--between">
          <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy);font-size:14.5px">سفارش <span dir="ltr">DS-10491</span></strong>
          ${badge('در حال ارسال', 'warn')}
        </div>
        <p class="small muted mt-s" style="line-height:1.9">ثبت‌شده در ۱۱ آذر ۱۴۰۵ · ${toman(14500000)} · تحویل به تهران</p>
        <div class="row mt-s">
          <a class="btn btn--navy" href="${url('app/notifications/')}" style="min-height:44px">پیگیری سفارش</a>
          <button class="btn btn--line" type="button" data-demo-toast="فاکتور این سفارش برایتان آماده شد.">دریافت فاکتور</button>
        </div>
      </div>
    </section>

    <section class="a-sec" aria-label="باشگاه و کیف پول">
      <div class="a-card">
        <div class="row row--between">
          <strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)">${icon('star')} باشگاه مشتریان</strong>
          ${badge('نقره‌ای', 'navy')}
        </div>
        <p class="small muted mt-s" style="line-height:1.95">شما ${fa(185)} امتیاز قابل استفاده دارید و امتیاز تجمعی‌تان ${fa(250)} است. هر ۱۰۰ هزار تومان خرید، یک امتیاز تازه برایتان می‌آورد. تا سطح طلایی ${fa(250)} امتیاز دیگر مانده است.</p>
        <div class="a-clubbar" aria-hidden="true"><i style="width:50%"></i></div>
        <div class="row row--between mt-s"><span class="small muted">نقره‌ای از ${fa(200)} امتیاز</span><span class="small muted">طلایی از ${fa(500)} امتیاز</span></div>
      </div>
      <div class="a-list mt-s">
        ${listRow('wallet', 'کیف پول', `موجودی شما ${toman(680000)} است`, 'app/account/')}
        ${listRow('gift', 'کارت هدیه‌های من', 'کارت هدیه را این‌جا فعال و استفاده کنید', 'app/account/')}
      </div>
    </section>

    <section class="a-sec" aria-label="خریدهای شما">
      <div class="a-sec__head"><h2>خریدهای شما</h2></div>
      <div class="a-list">
        ${listRow('heart', 'علاقه‌مندی‌ها', 'کالاهایی که برای بعد نگه داشته‌اید', 'app/search/', '۶')}
        ${listRow('scale', 'مقایسه‌ی کالاها', 'تا چهار کالای یک دسته را کنار هم ببینید', 'app/search/')}
        ${listRow('pin', 'نشانی‌ها', 'نشانی پیش‌فرض: خانه، تهران', 'app/checkout/')}
        ${listRow('msg', 'نظرها و پرسش‌های من', 'نظر و پرسش‌هایی که ثبت کرده‌اید', 'app/product/')}
        ${listRow('refresh', 'مرجوعی و گارانتی', 'درخواست‌های بازگشت و وضعیت آن‌ها', 'app/account/')}
      </div>
    </section>

    <section class="a-sec" aria-label="تنظیمات و پشتیبانی">
      <div class="a-sec__head"><h2>تنظیمات و پشتیبانی</h2></div>
      <div class="a-list">
        ${listRow('bell', 'اعلان‌ها', 'خبر سفارش، باشگاه و پیشنهادها', 'app/notifications/', '۳')}
        ${listRow('ticket', 'تیکت و پشتیبانی', 'پشتیبانی ۲۴ ساعته، هر روز هفته', 'app/account/')}
        ${listRow('user', 'پروفایل و تنظیمات', 'نام، ایمیل و تنظیمات اعلان', 'app/account/')}
        ${listRow('shield', 'امنیت و رمز عبور', 'رمز عبور و نشست‌های فعال', 'app/account/')}
        ${listRow('out', 'خروج از حساب', '', 'app/splash/')}
      </div>
    </section>
    ${appNote}
  </div>`);
  return appShell({ title: 'حساب کاربری اپ', active: 'app/account/', body });
}

/* ================= اعلان‌های اپ ================= */
function appNotifications() {
  const item = (ic, title, text, time, unread = false, href = 'app/account/') => `
  <a class="a-notif${unread ? ' unread' : ''}" href="${url(href)}">
    <span class="a-notif__ic">${icon(ic)}</span>
    <span style="flex:1;min-width:0"><strong>${title}</strong><p>${text}</p><time>${time}</time></span>
  </a>`;
  const body = screen(`
  ${appBar('اعلان‌ها', 'app/account/')}
  <div class="a-wrap">
    <div class="row row--between" style="margin-bottom:16px">
      <p class="muted" style="font-size:13.5px">۳ اعلان خوانده‌نشده دارید.</p>
      <button class="link" type="button" data-demo-toast="همه‌ی اعلان‌ها خوانده‌شده علامت خوردند." style="background:none;border:0;border-bottom:1.5px solid currentColor;cursor:pointer">خواندن همه</button>
    </div>
    <div class="tabs" role="tablist" aria-label="دسته‌ی اعلان‌ها" style="margin-bottom:18px">
      <button type="button" role="tab" class="tab on" data-panel="n-all">همه</button>
      <button type="button" role="tab" class="tab" data-panel="n-order">سفارش</button>
      <button type="button" role="tab" class="tab" data-panel="n-club">باشگاه</button>
      <button type="button" role="tab" class="tab" data-panel="n-offer">پیشنهادها</button>
    </div>
    <div data-tab-panel="n-all">
      ${item('truck', 'سفارش شما ارسال شد', 'سفارش DS-10491 راه افتاده و در بازه‌ی انتخابی شما تحویل داده می‌شود. کد رهگیری در جزئیات سفارش هست.', 'امروز، ۱۰:۲۴', true)}
      ${item('star', 'امتیاز تازه گرفتید', 'از خرید اخیرتان ۱۴۵ امتیاز به باشگاه شما اضافه شد. موجودی امتیازتان را در حساب کاربری ببینید.', 'دیروز، ۱۸:۰۵', true)}
      ${item('tag', 'پیشنهادهای شگفت‌انگیز امروز', 'تخفیف‌های امروز تا پایان شمارش معکوس فعال‌اند. چند کالای جهیزیه هم میانشان هست.', 'دیروز، ۰۹:۰۰', true, 'app/')}
      ${item('check', 'سفارش شما تحویل شد', 'سفارش DS-10482 تحویل داده شد. تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید.', '۹ آذر، ۱۶:۴۰')}
      ${item('msg', 'پاسخ پرسش شما رسید', 'فروشگاه خانه‌ی سبز به پرسشتان درباره‌ی سرویس غذاخوری پاسخ داد.', '۸ آذر، ۱۲:۱۵', false, 'app/product/')}
    </div>
    <div data-tab-panel="n-order" hidden>
      ${item('truck', 'سفارش شما ارسال شد', 'سفارش DS-10491 راه افتاده و در بازه‌ی انتخابی شما تحویل داده می‌شود.', 'امروز، ۱۰:۲۴', true)}
      ${item('box', 'سفارش شما در حال آماده‌سازی است', 'سفارش DS-10503 نزد فروشنده در حال آماده‌سازی است و به‌زودی ارسال می‌شود.', '۱۲ آذر، ۰۹:۳۰')}
      ${item('check', 'سفارش شما تحویل شد', 'سفارش DS-10482 تحویل داده شد. امیدواریم از خریدتان راضی باشید.', '۹ آذر، ۱۶:۴۰')}
    </div>
    <div data-tab-panel="n-club" hidden>
      ${item('star', 'امتیاز تازه گرفتید', 'از خرید اخیرتان ۱۴۵ امتیاز به باشگاه شما اضافه شد.', 'دیروز، ۱۸:۰۵', true)}
      ${item('gift', 'به سطح نقره‌ای رسیدید', 'سطح باشگاه شما نقره‌ای شد. مزیت‌های هر سطح در صفحه‌ی باشگاه نوشته شده است.', '۲ آذر، ۱۱:۰۰')}
    </div>
    <div data-tab-panel="n-offer" hidden>
      ${item('tag', 'پیشنهادهای شگفت‌انگیز امروز', 'تخفیف‌های امروز تا پایان شمارش معکوس فعال‌اند.', 'دیروز، ۰۹:۰۰', true, 'app/')}
      ${item('heart', 'کالای علاقه‌مندی‌تان تخفیف خورد', 'یکی از کالاهایی که نگه داشته‌اید، امروز ارزان‌تر شده است.', '۵ آذر، ۱۴:۲۰', false, 'app/search/')}
    </div>
    <div class="a-list mt">
      ${listRow('gear', 'تنظیمات اعلان', 'انتخاب کنید کدام خبرها برایتان بیاید', 'app/account/')}
    </div>
    ${appNote}
  </div>`);
  return appShell({ title: 'اعلان‌های اپ', active: 'app/account/', body });
}

/* ================= قالب ایمیل‌های سیستمی ================= */
const mailFoot = (marketing = false) => `<div class="sys-mail__foot">
  <p>پشتیبانی دوسر سود شبانه‌روزی پاسخ‌گوی شماست: <a href="tel:+982182804980">۰۲۱-۸۲۸۰۴۹۸۰</a> تا ۸۴ · <a href="mailto:info@2sarsod.com" dir="ltr">info@2sarsod.com</a></p>
  <p>شرکت «کسب و کار ارزش آفرینی رشد و نوآوری» · <span dir="ltr">2sarsod.com</span>${marketing ? ' · <a href="#">لغو اشتراک خبرنامه</a>' : ''}</p>
</div>`;

const mailCard = (label, subject, inner, marketing = false) => `<article>
  <p class="eyebrow" style="margin-bottom:12px">${motif()}${label}</p>
  <div class="sys-mail">
    <div class="sys-mail__meta">
      <p class="subj">موضوع: ${subject}</p>
      <div class="from"><span class="avatar">د</span>
        <span><b style="color:var(--navy)">دوسر سود</b> · <span dir="ltr">no-reply@2sarsod.com</span><br>به: سارا محمدی</span>
        <span style="margin-right:auto">۱۲ آذر ۱۴۰۵</span></div>
    </div>
    <div class="sys-mail__body">
      <div class="sys-mail__head">
        <img src="${url('assets/logo/2sarsoud-logo-white.svg')}" alt="دوسر سود">
        <span>بازار آنلاین کالای خانه و جهیزیه</span>
      </div>
      <div class="sys-mail__in">${inner}</div>
      ${mailFoot(marketing)}
    </div>
  </div>
</article>`;

function systemEmails() {
  const orderItems = [productById('p11'), productById('p14'), productById('p20')];
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه', ''], ['فنی و سیستمی', 'system/emails/'], ['قالب ایمیل‌های سیستمی']])}
    <div class="page__head sys-intro">
      ${eyebrow('قالب‌های سیستمی')}
      <h1>قالب ایمیل‌های سیستمی</h1>
      <p class="page__sub">پیش‌نمایش شش ایمیل اصلی دوسر سود برای تیم طراحی و توسعه. نام برند در همه‌ی ایمیل‌ها «دوسر سود» است، لحن با «شما» و صمیمانه است و هر ایمیل یک اقدام اصلی روشن دارد. عددها و نام‌های این پیش‌نمایش نمونه‌اند.</p>
    </div>
    <div class="sys-grid">
      ${mailCard('ایمیل خوش‌آمد', 'به دوسر سود خوش آمدید، سارا عزیز', `
        <h3>سلام سارا عزیز، خوش آمدید</h3>
        <p>حساب شما در دوسر سود ساخته شد. از این‌جا می‌توانید کالای خانه و جهیزیه را از چند فروشنده در یک سبد بچینید، پیشنهادها را مقایسه کنید و اگر خواستید، قسطی بخرید.</p>
        <ul class="small" style="display:grid;gap:9px;color:var(--muted);line-height:1.9;margin:14px 0 20px">
          <li>${icon('truck')} ارسال رایگان برای خریدهای بالای ۵ میلیون تومان</li>
          <li>${icon('refresh')} ۷ روز مهلت بازگشت کالا بعد از تحویل</li>
          <li>${icon('star')} هر ۱۰۰ هزار تومان خرید، یک امتیاز باشگاه</li>
          <li>${icon('msg')} پشتیبانی ۲۴ ساعته، همه‌ی روزهای هفته</li>
        </ul>
        <a class="btn btn--navy" href="${url('jahizieh/')}">شروع فهرست جهیزیه</a>
        <p style="margin-top:18px">اگر این حساب را شما نساخته‌اید، کافی است این ایمیل را نادیده بگیرید یا با پشتیبانی در تماس باشید.</p>`, true)}

      ${mailCard('ایمیل کد تایید', 'کد تایید دوسر سود: ۴۸۲۹۱۵', `
        <h3>کد تایید شما</h3>
        <p>برای ادامه‌ی ورود یا تایید نشانی ایمیلتان، این کد را در دوسر سود وارد کنید:</p>
        <div class="sys-code" aria-label="کد تایید نمونه"><i>۴</i><i>۸</i><i>۲</i><i>۹</i><i>۱</i><i>۵</i></div>
        <p>این کد <b>۱۰ دقیقه</b> اعتبار دارد و فقط برای همین درخواست است. کد را با هیچ‌کس، حتی کسی که خودش را پشتیبانی معرفی می‌کند، در میان نگذارید.</p>
        <p>اگر این درخواست از شما نبوده است، رمز عبورتان را عوض کنید و به پشتیبانی خبر بدهید.</p>`)}

      ${mailCard('ایمیل ثبت سفارش', 'سفارش شما ثبت شد: DS-10491', `
        <h3>سفارشتان ثبت شد، سارا عزیز</h3>
        <p>سفارش <b dir="ltr">DS-10491</b> در ۱۱ آذر ۱۴۰۵ ثبت شد و فروشنده‌ها در حال آماده‌سازی آن هستند. هر مرحله‌ی تازه را همین‌جا و با پیامک به شما خبر می‌دهیم.</p>
        <div class="sys-items">
          ${orderItems.map(p => `<div class="it"><img src="${img(p.img)}" alt="">
            <div><strong>${p.name}</strong><span>${sellerById(p.offers[0].seller).name} · ۱ عدد</span></div>
            <span class="pr">${fa(p.price)} تومان</span></div>`).join('')}
        </div>
        <div class="price-line"><span>جمع کالاها</span><span>${toman(14500000)}</span></div>
        <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
        <div class="price-line total"><span>مبلغ پرداخت‌شده</span><span>${toman(14500000)}</span></div>
        <p style="margin-top:14px">نشانی تحویل: تهران، خیابان ولیعصر، کوچه‌ی نمونه، پلاک ۱۲، واحد ۳</p>
        <a class="btn btn--navy" href="${url('track-order/')}">پیگیری سفارش</a>`)}

      ${mailCard('ایمیل ارسال سفارش', 'سفارش شما ارسال شد: DS-10491', `
        <h3>سفارشتان راه افتاد</h3>
        <p>مرسوله‌ی سفارش <b dir="ltr">DS-10491</b> ارسال شد و در بازه‌ای که انتخاب کرده‌اید تحویل داده می‌شود. پیش از رسیدن، همکار ارسال با شما هماهنگ می‌کند.</p>
        <div class="a-card" style="margin:16px 0">
          <div class="price-line"><span>کد رهگیری</span><b dir="ltr" style="color:var(--navy)">DS-TRK-884120</b></div>
          <div class="price-line"><span>بازه‌ی تحویل</span><span>شنبه، ۹ تا ۱۲</span></div>
          <div class="price-line"><span>گیرنده</span><span>سارا محمدی، تهران</span></div>
        </div>
        <ol class="timeline" style="margin:20px 0 6px">
          <li class="done"><strong>ثبت سفارش</strong><span>۱۱ آذر ۱۴۰۵</span></li>
          <li class="done"><strong>آماده‌سازی فروشنده</strong><span>۱۱ آذر ۱۴۰۵</span></li>
          <li class="now"><strong>ارسال شد</strong><span>۱۲ آذر ۱۴۰۵</span></li>
          <li><strong>تحویل به شما</strong><span>در بازه‌ی انتخابی</span></li>
        </ol>
        <a class="btn btn--navy" href="${url('track-order/')}">دیدن وضعیت سفارش</a>`)}

      ${mailCard('ایمیل مرجوعی', 'درخواست بازگشت شما ثبت شد: DS-10482', `
        <h3>درخواست بازگشتتان ثبت شد</h3>
        <p>درخواست بازگشت برای سفارش <b dir="ltr">DS-10482</b> ثبت شد. فروشنده حداکثر تا ۴۸ ساعت پاسخ می‌دهد و نتیجه را همین‌جا به شما خبر می‌دهیم.</p>
        <ol class="mini-steps" style="margin:18px 0">
          <li>کالا را با بسته‌بندی خودش آماده نگه دارید.</li>
          <li>زمان تحویل کالا به همکار ارسال با شما هماهنگ می‌شود.</li>
          <li>بعد از بررسی کالا، مبلغ حداکثر تا ۷ روز کاری به حسابتان یا کیف پولتان برمی‌گردد.</li>
        </ol>
        <p>اگر کالا معیوب یا اشتباه رسیده باشد، هزینه‌ی ارسال برگشت با ماست.</p>
        <a class="btn btn--navy" href="${url('account/returns/')}">دیدن وضعیت مرجوعی</a>`)}

      ${mailCard('ایمیل تسویه‌ی فروشنده', 'تسویه‌ی فروشگاه شما انجام شد', `
        <h3>تسویه‌تان انجام شد</h3>
        <p>تسویه‌ی دوره‌ی ۱ تا ۷ آذر ۱۴۰۵ برای <b>فروشگاه خانه‌ی سبز</b> به شبای ثبت‌شده‌ی فروشگاه واریز شد. جزئیات کامل در پنل فروشنده و صورتحساب دوره هست.</p>
        <div class="a-card" style="margin:16px 0">
          <div class="price-line"><span>فروش دوره</span><span>${toman(48500000)}</span></div>
          <div class="price-line"><span>کارمزد و هزینه‌های دوره</span><span>${toman(3880000)}</span></div>
          <div class="price-line total"><span>مبلغ تسویه‌شده</span><span>${toman(44620000)}</span></div>
        </div>
        <p>اگر پرسشی درباره‌ی این تسویه دارید، از پنل فروشنده تیکت ثبت کنید تا همان‌جا پاسخ بدهیم.</p>
        <a class="btn btn--navy" href="${url('seller/settlement/')}">دیدن تسویه در پنل</a>`)}
    </div>

    <div class="card sys-vars">
      <h2 style="font-size:20px;margin-bottom:8px">متغیرهای قالب‌ها</h2>
      <p class="muted" style="margin-bottom:18px;line-height:1.95">این متغیرها هنگام ارسال از سامانه پر می‌شوند. مبلغ‌ها با جداکننده‌ی هزارگان و رقم فارسی، تاریخ شمسی و ساعت به وقت تهران نوشته می‌شود.</p>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>متغیر</th><th>کاربرد</th><th>نمونه</th></tr></thead>
        <tbody>
          <tr><td>نام خریدار</td><td>سلام و خطاب ایمیل</td><td>سارا محمدی</td></tr>
          <tr><td>کد تایید</td><td>ایمیل کد تایید</td><td>۴۸۲۹۱۵</td></tr>
          <tr><td>شماره‌ی سفارش</td><td>موضوع و متن ایمیل‌های سفارش</td><td dir="ltr" style="text-align:right">DS-10491</td></tr>
          <tr><td>کد رهگیری</td><td>ایمیل ارسال سفارش</td><td dir="ltr" style="text-align:right">DS-TRK-884120</td></tr>
          <tr><td>مبلغ‌ها</td><td>جمع سفارش، ارسال و تسویه</td><td>${toman(14500000)}</td></tr>
          <tr><td>نام فروشگاه</td><td>ایمیل تسویه‌ی فروشنده</td><td>فروشگاه خانه‌ی سبز</td></tr>
        </tbody>
      </table></div>
      <div class="alert alert--info mt"><span>ایمیل‌های سفارش، کد تایید و تسویه تراکنشی‌اند و لغو اشتراک ندارند. لغو اشتراک فقط در ایمیل‌های خبرنامه و پیشنهادها می‌آید.</span></div>
    </div>
  </div></section>`;
  return shell({ title: 'قالب ایمیل‌های سیستمی', body, extraCss: CSS });
}

/* ================= قالب پیامک‌ها ================= */
const smsCard = (label, when, bubble) => `<article>
  <div class="sms-phone">
    <div class="sms-phone__head">
      <span class="avatar">د</span>
      <strong>دوسر سود</strong><span dir="ltr">2sarsod</span>
    </div>
    <div class="sms-phone__body">
      <p class="sms-day">امروز</p>
      <div class="sms-bubble">${bubble}</div>
      <p class="sms-time">۱۰:۲۴ · پیامک</p>
    </div>
  </div>
  <div class="sms-cap"><strong>${label}</strong><span>${when}</span></div>
</article>`;

function systemSms() {
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه', ''], ['فنی و سیستمی', 'system/sms/'], ['قالب پیامک‌ها']])}
    <div class="page__head sys-intro">
      ${eyebrow('قالب‌های سیستمی')}
      <h1>قالب پیامک‌ها</h1>
      <p class="page__sub">پیش‌نمایش شش پیامک اصلی دوسر سود، همان‌طور که روی گوشی خریدار و فروشنده دیده می‌شود. پیامک‌ها کوتاه، روشن و با نام «دوسر سود» شروع می‌شوند و عددها در آن‌ها فارسی‌اند. شماره‌ی سفارش و کدها در این پیش‌نمایش نمونه‌اند.</p>
    </div>
    <div class="sms-grid">
      ${smsCard('کد ورود', 'هنگام ورود با شماره‌ی موبایل', `
        <b>دوسر سود</b><br>کد ورود شما:
        <span class="code">۴۸۲۹۱۵</span>
        این کد ۲ دقیقه اعتبار دارد. آن را با هیچ‌کس در میان نگذارید.`)}
      ${smsCard('ثبت سفارش', 'بلافاصله بعد از پرداخت موفق', `
        <b>دوسر سود</b><br>سارا عزیز، سفارش <b dir="ltr">DS-10491</b> شما با مبلغ ${toman(14500000)} ثبت شد. ارسال این سفارش رایگان است.<br>
        پیگیری: <a href="${url('track-order/')}" dir="ltr">2sarsod.com/track</a>`)}
      ${smsCard('ارسال سفارش', 'هنگام تحویل مرسوله به همکار ارسال', `
        <b>دوسر سود</b><br>سفارش <b dir="ltr">DS-10491</b> شما ارسال شد و شنبه، ۹ تا ۱۲ تحویل داده می‌شود. کد رهگیری: <b dir="ltr">DS-TRK-884120</b>`)}
      ${smsCard('تحویل سفارش', 'بعد از ثبت تحویل به خریدار', `
        <b>دوسر سود</b><br>سفارش <b dir="ltr">DS-10482</b> تحویل داده شد. امیدواریم از خریدتان راضی باشید. تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید.`)}
      ${smsCard('مرجوعی', 'هنگام ثبت درخواست بازگشت', `
        <b>دوسر سود</b><br>درخواست بازگشت سفارش <b dir="ltr">DS-10482</b> ثبت شد. فروشنده حداکثر تا ۴۸ ساعت پاسخ می‌دهد و نتیجه را به شما خبر می‌دهیم.`)}
      ${smsCard('تسویه‌ی فروشنده', 'هنگام واریز تسویه به فروشنده', `
        <b>دوسر سود</b><br>تسویه‌ی فروشگاه خانه‌ی سبز به مبلغ ${toman(44620000)} به شبای ثبت‌شده‌ی شما واریز شد. جزئیات در پنل فروشنده هست.`)}
    </div>

    <div class="grid grid--3 mt" style="margin-top:44px">
      <div class="card"><h3 style="font-size:16px;margin-bottom:10px">${icon('shield')} کد ورود امن می‌ماند</h3>
        <p class="muted" style="line-height:1.95;font-size:14px">کد پیامکی ۲ دقیقه اعتبار دارد، ارسال دوباره‌اش پس از ۶۰ ثانیه فعال می‌شود و در پیامک همیشه یادآوری می‌کنیم که کد را با هیچ‌کس در میان نگذارید.</p></div>
      <div class="card"><h3 style="font-size:16px;margin-bottom:10px">${icon('msg')} هر تغییر وضعیت، یک خبر</h3>
        <p class="muted" style="line-height:1.95;font-size:14px">ثبت، آماده‌سازی، ارسال و تحویل سفارش با پیامک و اعلان داخل حساب خبر داده می‌شود تا خریدار هیچ مرحله‌ای را از دست ندهد.</p></div>
      <div class="card"><h3 style="font-size:16px;margin-bottom:10px">${icon('check')} پیام تبلیغاتی با رضایت شما</h3>
        <p class="muted" style="line-height:1.95;font-size:14px">پیامک پیشنهادها فقط برای کسی می‌رود که رضایت پیام بازاریابی داده باشد و راه لغو اشتراک در همان پیام هست.</p></div>
    </div>
  </div></section>`;
  return shell({ title: 'قالب پیامک‌ها', body, extraCss: CSS });
}

/* ================= کامپوننت‌های مشترک ================= */
function components() {
  const swatches = [
    ['سرمه‌ای', '#0F213A', 'رنگ اصلی برند، عنوان و دکمه‌ی تیره'],
    ['نارنجی', '#F54927', 'فقط اقدام اصلی هر نما و حلقه‌ی نشان'],
    ['آبی فولادی', '#1E4273', 'پیوند، آیکون و سطح دوم'],
    ['پس‌زمینه', '#F8F7F5', 'بوم صفحه‌ها'],
    ['رنگ ملایم', '#EEF3F9', 'سطح کارت و حالت انتخاب'],
    ['متن', '#141C24', 'متن اصلی'],
    ['متن کم‌رنگ', '#4A5666', 'توضیح و متن دوم'],
    ['خط جداکننده', '#E3E6EA', 'حاشیه‌ی کارت و جدول'],
  ];
  const body = `<section class="page"><div class="wrap">
    ${crumbs([['خانه', ''], ['فنی و سیستمی', 'components/'], ['کامپوننت‌های مشترک']])}
    <div class="page__head sys-intro">
      ${eyebrow('سیستم طراحی دوسر سود')}
      <h1>کامپوننت‌های مشترک</h1>
      <p class="page__sub">نمایشگاه زنده‌ی همه‌ی کامپوننت‌ها برای تیم طراحی و توسعه؛ همان قطعه‌هایی که در سایت، پنل‌ها و اپ به کار می‌روند. راست‌به‌چپ، رقم فارسی و فونت‌های پیداست برای عنوان و ایران‌سنس برای متن. در هر نما حداکثر یک دکمه‌ی نارنجی قوی می‌آید.</p>
    </div>
    <nav class="cmp-nav" aria-label="بخش‌های نمایشگاه">
      ${[['#cmp-color', 'رنگ و تایپوگرافی'], ['#cmp-btn', 'دکمه‌ها'], ['#cmp-form', 'ورودی‌ها'],
         ['#cmp-card', 'کارت‌ها'], ['#cmp-data', 'جدول و ناوبری'], ['#cmp-state', 'حالت‌ها'],
         ['#cmp-overlay', 'مودال و اعلان']]
        .map(([h, t]) => `<a class="chip" href="${h}">${t}</a>`).join('')}
    </nav>

    <section class="cmp-sec" id="cmp-color">
      <h2>رنگ و تایپوگرافی</h2>
      <p class="sub">هویت دوسر سود: سرمه‌ای و نارنجی روی بوم روشن، با نشانه‌ی شش‌ضلعی و حلقه. عنوان‌ها با فونت پیدا و متن با ایران‌سنس نوشته می‌شود.</p>
      <div class="cmp-swatches">
        ${swatches.map(([n, hex, use]) => `<div class="cmp-swatch"><i style="background:${hex}"></i>
          <div><b>${n}</b><span dir="ltr">${hex}</span><br>${use}</div></div>`).join('')}
      </div>
      <div class="cmp-box mt">
        <h3>نشانه و سربرگ بخش</h3>
        <div class="cmp-row" style="gap:34px">
          <div>${eyebrow('برای خانه‌ی تازه')}<span class="cmp-lbl">سربرگ بخش روی روشن</span></div>
          <div style="background:var(--navy);border-radius:14px;padding:18px 22px 6px">${eyebrow('خرید اقساطی', true)}<span class="cmp-lbl" style="color:#C9D6E8">سربرگ بخش روی سرمه‌ای</span></div>
          <div><span class="motif" style="font-size:20px"><i class="hx" style="width:22px;height:20px"></i><i class="ln" style="width:58px"></i><i class="rg" style="width:20px;height:20px;border-width:4px"></i></span>
            <span class="cmp-lbl">شش‌ضلعی، خط و حلقه</span></div>
        </div>
      </div>
      <div class="cmp-box">
        <h3>مقیاس تایپوگرافی</h3>
        <div class="cmp-type">
          <div><h1 style="font-size:40px">جهیزیه‌تان را یک‌جا بچینید</h1><small>عنوان اصلی · پیدا · ۴۰ تا ۶۰</small></div>
          <div><h2 style="font-size:30px">پیشنهادهای شگفت‌انگیز</h2><small>عنوان بخش · پیدا · ۳۰ تا ۳۴</small></div>
          <div><h3 style="font-size:20px">پیشنهاد فروشنده‌ها</h3><small>عنوان کارت · پیدا · ۱۸ تا ۲۰</small></div>
          <div><p style="font-size:16px;line-height:1.95">از یخچال و اجاق تا فرش و مبل، از چند فروشنده‌ی مختلف در یک سبد.</p><small>متن اصلی · ایران‌سنس · ۱۵ تا ۱۶</small></div>
          <div><p class="small muted">ارسال رایگان برای خریدهای بالای ۵ میلیون تومان است.</p><small>متن کوچک · ایران‌سنس · ۱۳</small></div>
          <div><strong class="num" style="font-size:24px">${toman(21500000)}</strong><small>قیمت · پیدا · رقم فارسی</small></div>
        </div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-btn">
      <h2>دکمه‌ها و حالت‌ها</h2>
      <p class="sub">دکمه‌ی نارنجی فقط برای اقدام اصلی همان نماست. بقیه‌ی اقدام‌ها سرمه‌ای، خطی یا پیوند ساده‌اند.</p>
      <div class="cmp-box">
        <h3>انواع دکمه</h3>
        <div class="cmp-row">
          <div><button class="btn btn--primary" type="button">افزودن به سبد خرید</button><span class="cmp-lbl">اصلی نارنجی</span></div>
          <div><button class="btn btn--navy" type="button">دیدن فروشگاه</button><span class="cmp-lbl">سرمه‌ای</span></div>
          <div><button class="btn btn--ghost" type="button">خرید اقساطی چطور است؟</button><span class="cmp-lbl">حاشیه‌دار</span></div>
          <div><button class="btn btn--line" type="button">فیلترها</button><span class="cmp-lbl">خطی کوچک</span></div>
          <div style="background:var(--navy);border-radius:14px;padding:14px"><button class="btn btn--white" type="button">ثبت‌نام فروشنده</button><span class="cmp-lbl" style="color:#C9D6E8">سفید روی سرمه‌ای</span></div>
          <div><a class="link" href="${url('instalments/')}">شرایط هر کدام</a><span class="cmp-lbl">پیوند</span></div>
        </div>
      </div>
      <div class="cmp-box">
        <h3>حالت‌ها و دکمه‌ی آیکونی</h3>
        <div class="cmp-row">
          <div><button class="btn btn--primary" type="button" disabled>در حال آماده‌سازی</button><span class="cmp-lbl">غیرفعال</span></div>
          <div><button class="btn btn--navy" type="button"><span class="cmp-spin" aria-hidden="true"></span> در حال ارسال</button><span class="cmp-lbl">در حال بارگذاری</span></div>
          <div><button class="btn btn--line" type="button">${icon('filter')} فیلترها</button><span class="cmp-lbl">با آیکون</span></div>
          <div><button class="icon-btn" type="button" aria-label="علاقه‌مندی">${icon('heart')}</button><span class="cmp-lbl">آیکونی</span></div>
          <div><button class="icon-btn" type="button" aria-label="اعلان‌ها">${icon('bell')}</button><span class="cmp-lbl">آیکونی</span></div>
          <div><span class="qty"><button type="button" data-qty="-1" aria-label="کم کردن">−</button><output>۱</output><button type="button" data-qty="1" aria-label="زیاد کردن">+</button></span><span class="cmp-lbl">تعداد</span></div>
        </div>
        <div class="mt" style="max-width:420px"><button class="btn btn--navy btn--block" type="button">دکمه‌ی تمام‌عرض</button></div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-form">
      <h2>ورودی‌ها و فرم</h2>
      <p class="sub">فرم‌ها کوتاه‌اند و فقط اطلاعات لازم را می‌خواهند. خطا همان‌جا و ساده نشان داده می‌شود و اطلاعات واردشده پاک نمی‌شود.</p>
      <div class="grid grid--2">
        <div class="cmp-box" style="margin:0">
          <h3>ورودی‌های متنی</h3>
          <form data-demo-form data-toast="فرم نمونه ثبت شد.">
            <div class="field"><label for="cmp-name">نام و نام خانوادگی</label>
              <input class="input" id="cmp-name" placeholder="مثلاً سارا محمدی"></div>
            <div class="field"><label for="cmp-phone">شماره‌ی موبایل</label>
              <input class="input" id="cmp-phone" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left">
              <p class="hint">کد ورود به همین شماره پیامک می‌شود.</p></div>
            <div class="field invalid"><label for="cmp-post">کد پستی</label>
              <input class="input" id="cmp-post" value="۱۱۳۴۵" aria-invalid="true">
              <p class="err-msg">کد پستی باید ۱۰ رقم باشد. لطفاً کاملش کنید.</p></div>
            <div class="field"><label for="cmp-city">شهر</label>
              <select class="input" id="cmp-city"><option>تهران</option><option>اصفهان</option></select></div>
            <div class="field"><label for="cmp-price">مبلغ سبد</label>
              <div class="input-wrap"><input class="input" id="cmp-price" value="۱۴٬۵۰۰٬۰۰۰"><span class="suffix">تومان</span></div></div>
            <div class="field"><label for="cmp-msg">پیام شما</label>
              <textarea class="input" id="cmp-msg" placeholder="پرسشتان را این‌جا بنویسید"></textarea></div>
            <button class="btn btn--navy" type="submit">ثبت فرم نمونه</button>
          </form>
        </div>
        <div>
          <div class="cmp-box" style="margin:0">
            <h3>انتخاب‌ها</h3>
            <label class="check"><input type="checkbox" checked><span class="box"></span>قابل خرید اقساطی</label>
            <label class="check"><input type="checkbox"><span class="box"></span>فقط تخفیف‌دارها</label>
            <label class="check radio"><input type="radio" name="cmp-r" checked><span class="box"></span>ارسال عادی، رایگان</label>
            <label class="check radio"><input type="radio" name="cmp-r"><span class="box"></span>ارسال سریع</label>
            <div class="row row--between mt-s">
              <span>استفاده از کیف پول</span>
              <label class="switch"><input type="checkbox" checked aria-label="استفاده از کیف پول"><span class="tr"></span></label>
            </div>
            <div class="field mt"><label for="cmp-range">مبلغ سبد خرید</label>
              <input id="cmp-range" type="range" min="1000000" max="300000000" step="1000000" value="85000000">
              <div class="calc__scale"><span>۱ میلیون</span><span>۳۰۰ میلیون</span></div></div>
          </div>
          <div class="cmp-box">
            <h3>کد ورود پیامکی</h3>
            <div class="otp" aria-label="کد ورود شش رقمی">
              <input inputmode="numeric" aria-label="رقم اول"><input inputmode="numeric" aria-label="رقم دوم">
              <input inputmode="numeric" aria-label="رقم سوم"><input inputmode="numeric" aria-label="رقم چهارم">
              <input inputmode="numeric" aria-label="رقم پنجم"><input inputmode="numeric" aria-label="رقم ششم">
            </div>
            <p class="hint" style="text-align:center;margin-top:12px">کد ۲ دقیقه اعتبار دارد. ارسال دوباره پس از ۶۰ ثانیه فعال می‌شود.</p>
          </div>
          <div class="cmp-box">
            <h3>چک‌لیست جهیزیه</h3>
            <div data-checklist>
              <div class="checklist__head"><strong>فهرست جهیزیه‌ی من</strong><span data-ck-count>۲ از ۴</span></div>
              <div class="bar"><i data-ck-bar style="width:50%"></i></div>
              <ul>
                <li><button type="button" class="ck on" aria-pressed="true">یخچال و فریزر</button></li>
                <li><button type="button" class="ck on" aria-pressed="true">اجاق گاز</button></li>
                <li><button type="button" class="ck" aria-pressed="false">فرش پذیرایی</button></li>
                <li><button type="button" class="ck" aria-pressed="false">مبل راحتی</button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-card">
      <h2>کارت‌ها، نشان و چیپ</h2>
      <p class="sub">کارت کالا قیمت «از» و تعداد فروشنده‌ها را نشان می‌دهد تا خریدار از همان اول بداند چند پیشنهاد دارد.</p>
      <div class="cmp-box">
        <h3>نشان و چیپ</h3>
        <div class="cmp-row">
          ${badge('خرید اقساطی')}${badge('موجود', 'ok')}${badge('در حال ارسال', 'warn')}
          ${badge('ناموجود', 'err')}${badge('نقره‌ای', 'navy')}${badge('٪۱۲ تخفیف', 'orange')}
          <span class="tag" style="position:static">آریس</span>
          <span>${stars(4.6)} <span class="small muted">۴٫۶ از ۲۱۴ نظر</span></span>
        </div>
        <div class="cmp-row mt-s">
          <button class="chip on" type="button">همه</button>
          <button class="chip" type="button">یخچال و فریزر</button>
          <button class="chip" type="button">قابل خرید اقساطی <span class="x" aria-hidden="true">×</span></button>
          <button class="chip" type="button">${icon('filter')} فیلترها</button>
        </div>
      </div>
      <div class="grid grid--4 mt">
        ${productCard(productById('p9'))}
        ${productCard(productById('p1'))}
        ${shopCard(SELLERS[0])}
        <div style="display:grid;gap:16px;align-content:start">
          ${brandCard(BRANDS[0])}
          ${statCard('امتیاز باشگاه شما', fa(185), 'سطح نقره‌ای · تا طلایی ۲۵۰ امتیاز')}
          ${statCard('موجودی کیف پول', toman(680000), 'قابل استفاده در تسویه')}
        </div>
      </div>
      <div class="grid grid--3 mt">
        ${postCard(POSTS[0])}
        <div class="card">
          <h3 style="font-size:16px;margin-bottom:14px">پیشنهاد فروشنده</h3>
          <div class="offer best" style="margin:0">
            <span class="avatar">ف</span>
            <div><strong style="font-family:Peyda,IRANSansX,Tahoma,sans-serif;color:var(--navy)">فرش‌سرای نقش جهان</strong> ${badge('بهترین پیشنهاد', 'ok')}
              <div class="small muted" style="margin-top:4px">${stars(4.9)} ۴٫۹ از ۴۳۱ نظر · اصفهان</div>
              <div class="small muted">${icon('truck')} ۳ تا ۵ روز کاری · ضمانت اصالت کالا</div></div>
            <div class="offer__price"><strong>${toman(21500000)}</strong>
              <span class="small muted">قابل خرید اقساطی</span></div>
          </div>
        </div>
        <div class="card">
          <h3 style="font-size:16px;margin-bottom:14px">شمارش معکوس و تأمین‌کننده‌ها</h3>
          <div class="countdown" data-countdown="14" aria-label="زمان باقی‌مانده‌ی پیشنهادها"></div>
          <ul class="providers__list mt" style="display:grid;grid-template-columns:1fr 1fr">
            <li>بانک تجارت</li><li>بانک مهر</li><li>دیجی‌پی</li><li>تارا</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-data">
      <h2>جدول، تب و ناوبری</h2>
      <p class="sub">جدول در موبایل پیمایش افقی دارد و ستون‌ها خوانا می‌مانند. تب و آکاردئون برای جزئیات کالا و پرسش‌های پرتکرار به کار می‌روند.</p>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>سفارش</th><th>تاریخ</th><th>کالا</th><th>مبلغ</th><th>وضعیت</th><th>اقدام</th></tr></thead>
        <tbody>
          ${ORDERS.map(o => { const p = productById(o.items[0][0]); return `<tr>
            <td dir="ltr" style="text-align:right"><b>${o.id}</b></td><td>${o.date}</td>
            <td><div class="row" style="flex-wrap:nowrap"><img class="thumb" src="${img(p.img)}" alt=""><span>${p.name}</span></div></td>
            <td>${toman(o.total)}</td><td>${badge(o.status, o.statusKind)}</td>
            <td><a class="link" href="${url('account/order/')}">جزئیات</a></td></tr>`; }).join('')}
        </tbody>
      </table></div>
      <div class="grid grid--2 mt">
        <div class="cmp-box" style="margin:0">
          <h3>تب</h3>
          <div class="tabs" role="tablist" aria-label="جزئیات کالا">
            <button type="button" role="tab" class="tab on" data-panel="cmp-specs">مشخصات</button>
            <button type="button" role="tab" class="tab" data-panel="cmp-reviews">نظر خریداران</button>
            <button type="button" role="tab" class="tab" data-panel="cmp-qa">پرسش و پاسخ</button>
          </div>
          <div data-tab-panel="cmp-specs" class="mt-s">
            <table class="spec-table"><tbody>
              <tr><th>ابعاد</th><td>۲ × ۳ متر</td></tr>
              <tr><th>تراکم</th><td>۱۲۰۰ شانه</td></tr>
              <tr><th>نخ</th><td>اکریلیک</td></tr>
            </tbody></table>
          </div>
          <div data-tab-panel="cmp-reviews" class="mt-s" hidden>
            <p class="muted" style="line-height:1.95">رنگ فرش دقیقاً همان چیزی بود که در آریس دیدم. بافتش هم خیلی خوب است.</p>
            <p class="small muted mt-s">مریم از تهران · خرید تأییدشده · ${stars(5)}</p>
          </div>
          <div data-tab-panel="cmp-qa" class="mt-s" hidden>
            <p style="line-height:1.95"><strong style="color:var(--navy)">پرسش:</strong> این فرش برای اتاق ۱۲ متری مناسب است؟</p>
            <p class="muted mt-s" style="line-height:1.95"><strong style="color:var(--navy)">پاسخ فروشنده:</strong> بله، اندازه‌ی ۲ در ۳ برای اتاق ۱۲ متری اندازه‌ی خوبی است.</p>
          </div>
        </div>
        <div>
          <div class="cmp-box" style="margin:0">
            <h3>آکاردئون</h3>
            <div class="acc">
              <div class="acc__item open">
                <button class="acc__btn" type="button">ارسال چقدر طول می‌کشد؟<span class="chev">${icon('chev')}</span></button>
                <div class="acc__body">زمان ارسال هر فروشنده روی همان کالا نوشته شده است. خریدهای بالای ۵ میلیون تومان ارسال رایگان دارند.</div>
              </div>
              <div class="acc__item">
                <button class="acc__btn" type="button">مهلت بازگشت کالا چقدر است؟<span class="chev">${icon('chev')}</span></button>
                <div class="acc__body">تا ۷ روز بعد از تحویل می‌توانید درخواست بازگشت بدهید.</div>
              </div>
              <div class="acc__item">
                <button class="acc__btn" type="button">خرید اقساطی چطور انجام می‌شود؟<span class="chev">${icon('chev')}</span></button>
                <div class="acc__body">در صفحه‌ی پرداخت، یکی از چهار تأمین‌کننده را انتخاب می‌کنید و شرایط او پیش از پرداخت نشان داده می‌شود.</div>
              </div>
            </div>
          </div>
          <div class="cmp-box">
            <h3>مسیر صفحه، صفحه‌بندی و مرحله‌ها</h3>
            ${crumbs([['خانه', ''], ['فرش و گلیم', 'category/'], ['فرش ماشینی']])}
            ${pager(2, 6)}
            <ol class="stepper mt" aria-label="مرحله‌های خرید">
              <li class="done"><span class="dot-n">✓</span><span>سبد خرید</span></li><li class="bar-l" aria-hidden="true"></li>
              <li class="on"><span class="dot-n">۲</span><span>نشانی و ارسال</span></li><li class="bar-l" aria-hidden="true"></li>
              <li><span class="dot-n">۳</span><span>پرداخت</span></li>
            </ol>
            <ol class="timeline">
              <li class="done"><strong>ثبت سفارش</strong><span>۱۱ آذر ۱۴۰۵</span></li>
              <li class="now"><strong>ارسال شد</strong><span>۱۲ آذر ۱۴۰۵</span></li>
              <li><strong>تحویل به شما</strong><span>در بازه‌ی انتخابی</span></li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-state">
      <h2>هشدارها و حالت‌ها</h2>
      <p class="sub">هر خطا پیام ساده و راه بعدی دارد. حالت خالی هم روشن می‌گوید چه اتفاقی افتاده و قدم بعدی چیست.</p>
      <div class="grid grid--2">
        <div style="display:grid;gap:14px;align-content:start">
          <div class="alert alert--info"><span><strong>با آریس ببینید:</strong> از کف اتاقتان عکس بگیرید و همین فرش را روی آن ببینید.</span></div>
          <div class="alert alert--ok"><span>سبد شما به سقف ارسال رایگان رسیده است؛ ارسال این سفارش رایگان است.</span></div>
          <div class="alert alert--warn"><span>از این کالا نزد فروشنده‌ی انتخابی فقط چند عدد مانده است.</span></div>
          <div class="alert alert--err"><span>پرداخت کامل نشد و مبلغی از حسابتان کم نشده است. می‌توانید دوباره تلاش کنید یا روش دیگری برگزینید.</span></div>
          <div class="card">
            <h3 style="font-size:16px;margin-bottom:12px">خلاصه‌ی مبلغ</h3>
            <div class="price-line"><span>جمع کالاها</span><span>${toman(14500000)}</span></div>
            <div class="price-line"><span>هزینه‌ی ارسال</span><span class="free-ship">رایگان</span></div>
            <div class="price-line total"><span>مبلغ قابل پرداخت</span><span>${toman(14500000)}</span></div>
          </div>
        </div>
        <div style="display:grid;gap:16px;align-content:start">
          ${emptyState('سبد خریدتان خالی است',
            'هنوز کالایی به سبد اضافه نکرده‌اید. از دسته‌بندی‌ها شروع کنید یا فهرست جهیزیه را اتاق به اتاق بچینید.',
            'دیدن دسته‌بندی‌ها', 'category/')}
          <div class="cmp-box" style="margin:0">
            <h3>اسکلتون بارگذاری</h3>
            <div class="grid grid--3">
              ${[1, 2, 3].map(() => `<div class="cmp-skel-card">
                <div class="skel" style="aspect-ratio:1"></div>
                <div class="skel" style="height:14px;margin-top:14px"></div>
                <div class="skel" style="height:14px;margin-top:9px;width:64%"></div>
                <div class="skel" style="height:20px;margin-top:14px;width:46%"></div>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cmp-sec" id="cmp-overlay">
      <h2>مودال، دراور و اعلان لحظه‌ای</h2>
      <p class="sub">دکمه‌های امتحان را بزنید تا هر کدام همان‌جا باز شود. بستن با دکمه‌ی بستن، کلیک بیرون از پنجره یا کلید خروج انجام می‌شود.</p>
      <div class="cmp-box">
        <div class="cmp-row">
          <button class="btn btn--navy" type="button" data-open-modal="cmp-modal">امتحان مودال</button>
          <button class="btn btn--ghost" type="button" data-open-cart>امتحان دراور سبد خرید</button>
          <button class="btn btn--line" type="button" onclick="toast('کالا به سبد خریدتان اضافه شد.','ok')">اعلان موفقیت</button>
          <button class="btn btn--line" type="button" onclick="toast('پیوند این صفحه کپی شد.')">اعلان معمولی</button>
          <button class="btn btn--line" type="button" onclick="toast('پرداخت کامل نشد. دوباره تلاش کنید.','err')">اعلان خطا</button>
        </div>
        <div class="map-ph mt"><span class="pin" aria-hidden="true"></span><span style="margin-top:86px">پین نشانی روی نقشه</span></div>
      </div>
    </section>
  </div></section>
  <div class="modal" id="cmp-modal" role="dialog" aria-modal="true" aria-label="مودال نمونه">
    <div class="modal__box">
      <button class="icon-btn modal__close" type="button" data-close aria-label="بستن">${icon('x')}</button>
      <h2 style="font-size:22px;margin-bottom:8px">مودال نمونه</h2>
      <p class="muted" style="margin-bottom:20px;line-height:1.95">مودال برای کارهای کوتاه است؛ مثل ورود سریع، انتخاب شهر و اشتراک‌گذاری. اقدام اصلی آن یک دکمه‌ی روشن دارد.</p>
      <form data-demo-form data-toast="شماره‌ی شما ثبت شد و کد ورود پیامک می‌شود.">
        <div class="field"><label for="cmp-modal-phone">شماره‌ی موبایل</label>
          <input class="input" id="cmp-modal-phone" inputmode="tel" placeholder="۰۹۱۲ ـــ ـــ ـــ" dir="ltr" style="text-align:left"></div>
        <button class="btn btn--primary btn--block" type="submit">دریافت کد ورود</button>
      </form>
    </div>
  </div>`;
  return shell({ title: 'کامپوننت‌های مشترک', body, extraCss: CSS });
}

export default {
  'app/splash/': splash,
  'app/onboarding/': onboarding,
  'app/': appHome,
  'app/categories/': appCategories,
  'app/search/': appSearch,
  'app/product/': appProduct,
  'app/cart/': appCart,
  'app/checkout/': appCheckout,
  'app/account/': appAccount,
  'app/notifications/': appNotifications,
  'system/emails/': systemEmails,
  'system/sms/': systemSms,
  'components/': components,
};
