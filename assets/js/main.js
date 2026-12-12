// تعامل‌های مشترک UI دوسر سود (نسخه‌ی بررسی طراحی، بدون بک‌اند)
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fa = n => Number(n).toLocaleString('fa-IR');

  /* toast */
  window.toast = function (msg, kind) {
    const box = $('[data-toasts]'); if (!box) return;
    const t = document.createElement('div');
    t.className = 'toast' + (kind ? ' toast--' + kind : '');
    t.textContent = msg; box.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3400);
  };

  /* scrim + drawer + modal */
  const scrim = $('[data-scrim]');
  function closeAll() {
    $$('.drawer.on,.modal.on,.mdrawer.on').forEach(el => { el.classList.remove('on'); el.setAttribute('aria-hidden', 'true'); });
    const f = $('#filters'); if (f) f.classList.remove('on');
    const ps = $('#panel-side'); if (ps) ps.classList.remove('on');
    if (scrim) scrim.classList.remove('on');
    document.body.style.overflow = '';
  }
  function openEl(el) {
    closeAll();
    el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
    if (scrim) scrim.classList.add('on');
    document.body.style.overflow = 'hidden';
  }
  if (scrim) scrim.addEventListener('click', closeAll);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  $$('[data-close]').forEach(b => b.addEventListener('click', closeAll));
  $$('[data-open-menu]').forEach(b => b.addEventListener('click', () => {
    const d = $('#mobile-menu'); if (d) { openEl(d); b.setAttribute('aria-expanded', 'true'); }
  }));
  /* mobile category accordion */
  $$('[data-mcat]').forEach(b => b.addEventListener('click', () => {
    const item = b.closest('.mcat');
    const was = item.classList.contains('open');
    $$('.mcat.open').forEach(i => { i.classList.remove('open'); $('[data-mcat]', i).setAttribute('aria-expanded', 'false'); });
    if (!was) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', () => { const d = $('#cart-drawer'); if (d) openEl(d); }));
  $$('[data-open-modal]').forEach(b => b.addEventListener('click', () => { const m = document.getElementById(b.dataset.openModal); if (m) openEl(m); }));
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeAll(); }));

  /* mega menu */
  const megaBtn = $('[data-mega-btn]'), mega = $('#mega');
  if (megaBtn && mega) {
    let timer;
    const show = () => { clearTimeout(timer); mega.classList.add('on'); megaBtn.setAttribute('aria-expanded', 'true'); };
    const hide = () => { timer = setTimeout(() => { mega.classList.remove('on'); megaBtn.setAttribute('aria-expanded', 'false'); }, 180); };
    megaBtn.addEventListener('mouseenter', show); megaBtn.addEventListener('mouseleave', hide);
    megaBtn.addEventListener('focus', show); megaBtn.addEventListener('blur', hide);
    mega.addEventListener('mouseenter', show); mega.addEventListener('mouseleave', hide);
    megaBtn.addEventListener('click', e => { if (window.innerWidth > 760) { e.preventDefault(); mega.classList.toggle('on'); } });
    $$('[data-mega]').forEach(a => a.addEventListener('mouseenter', () => {
      $$('[data-mega]').forEach(x => x.classList.toggle('on', x === a));
      $$('[data-mega-panel]').forEach(p => { p.hidden = p.dataset.megaPanel !== a.dataset.mega; });
    }));
  }

  /* search suggestions */
  const q = $('#q'), suggest = $('#suggest');
  if (q && suggest && window.DATA) {
    const rootPrefix = document.querySelector('link[rel=icon]').getAttribute('href').replace('assets/logo/2sarsoud-logo.svg', '');
    q.addEventListener('input', () => {
      const v = q.value.trim();
      if (v.length < 2) { suggest.classList.remove('on'); return; }
      const hits = window.DATA.products.filter(p => p.name.includes(v) || p.brand.includes(v)).slice(0, 5);
      suggest.innerHTML = hits.length
        ? hits.map(p => `<a href="${rootPrefix}product/"><img src="${rootPrefix}assets/img/${p.img}" alt=""><span>${p.name}</span><span class="muted small" style="margin-right:auto">${fa(p.price)} تومان</span></a>`).join('')
        : `<a href="${rootPrefix}search/">جست‌وجوی «${v}» در همه‌ی کالاها</a>`;
      suggest.classList.add('on');
    });
    q.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); location.href = rootPrefix + 'search/'; }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) suggest.classList.remove('on'); });
  }

  /* quantity steppers */
  $$('.qty').forEach(box => {
    const out = $('output', box);
    $$('button', box).forEach(b => b.addEventListener('click', () => {
      const cur = parseInt(out.textContent.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)), 10) || 1;
      out.textContent = fa(Math.max(1, cur + Number(b.dataset.qty || 0)));
    }));
  });

  /* favorites */
  $$('[data-fav]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    b.classList.toggle('on');
    toast(b.classList.contains('on') ? 'به علاقه‌مندی‌هایتان اضافه شد.' : 'از علاقه‌مندی‌ها برداشته شد.', 'ok');
  }));

  /* tabs */
  $$('.tabs').forEach(tabs => {
    const scope = tabs.closest('section') || document;
    $$('.tab', tabs).forEach(tab => tab.addEventListener('click', () => {
      $$('.tab', tabs).forEach(t => { t.classList.toggle('on', t === tab); t.setAttribute('aria-selected', t === tab); });
      const f = tab.dataset.f;
      if (f) $$('.pc', scope).forEach(card => {
        card.hidden = !(f === 'all' || (card.dataset.room || '').split(' ').includes(f));
      });
      const panel = tab.dataset.panel;
      if (panel) $$('[data-tab-panel]', scope).forEach(p => { p.hidden = p.dataset.tabPanel !== panel; });
    }));
  });

  /* archive filters + sort */
  const grid = $('[data-archive-grid]');
  if (grid) {
    const cards = $$('.pc', grid);
    const countEl = $('[data-result-count]');
    function apply() {
      const cats = $$('[data-filter-cat]:checked').map(i => i.dataset.filterCat);
      const flags = $$('[data-filter-flag]:checked').map(i => i.dataset.filterFlag);
      const min = Number(($('[data-price-min]') || {}).value?.replace(/[^\d]/g, '')) || 0;
      const max = Number(($('[data-price-max]') || {}).value?.replace(/[^\d]/g, '')) || Infinity;
      const rate = Number(($('input[name=fr]:checked') || {}).value) || 0;
      let shown = 0;
      cards.forEach(c => {
        const p = window.DATA?.products.find(x => x.name === c.dataset.name) || {};
        let ok = true;
        if (cats.length && !cats.includes(c.dataset.cat)) ok = false;
        if (Number(c.dataset.price) < min || Number(c.dataset.price) > max) ok = false;
        if (Number(c.dataset.rating) < rate) ok = false;
        if (flags.includes('instalment') && p.tag !== 'خرید اقساطی') ok = false;
        if (flags.includes('discount') && !p.off) ok = false;
        if (flags.includes('aris') && p.tag !== 'آریس') ok = false;
        c.hidden = !ok; if (ok) shown++;
      });
      if (countEl) countEl.textContent = fa(shown) + ' کالا';
      const empty = $('[data-archive-empty]');
      if (empty) empty.hidden = shown > 0;
    }
    $$('[data-filter-cat],[data-filter-flag],input[name=fr]').forEach(i => i.addEventListener('change', apply));
    const applyBtn = $('[data-apply-price]'); if (applyBtn) applyBtn.addEventListener('click', apply);
    $$('[data-sort]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      $$('[data-sort]').forEach(x => x.classList.toggle('on', x === a));
      const key = a.dataset.sort;
      [...cards].sort((x, y) =>
        key === 'cheap' ? x.dataset.price - y.dataset.price :
        key === 'exp' ? y.dataset.price - x.dataset.price :
        key === 'rate' ? y.dataset.rating - x.dataset.rating : 0
      ).forEach(c => grid.appendChild(c));
    }));
  }
  const openF = $('[data-open-filters]'), filters = $('#filters');
  if (openF && filters) openF.addEventListener('click', () => { filters.classList.add('on'); if (scrim) scrim.classList.add('on'); });
  const closeF = $('[data-close-filters]');
  if (closeF) closeF.addEventListener('click', closeAll);

  /* accordion */
  $$('.acc__btn').forEach(b => b.addEventListener('click', () => {
    const item = b.closest('.acc__item');
    const was = item.classList.contains('open');
    $$('.acc__item', b.closest('.acc')).forEach(i => {
      i.classList.remove('open');
      const btn = $('.acc__btn', i); if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    if (!was) { item.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  }));

  /* gallery */
  $$('.gallery__thumbs button').forEach(b => b.addEventListener('click', () => {
    $$('.gallery__thumbs button').forEach(x => x.classList.toggle('on', x === b));
    const main = $('.gallery__main img');
    if (main && b.dataset.src) main.src = b.dataset.src;
  }));

  /* countdown */
  $$('[data-countdown]').forEach(el => {
    let end = Date.now() + Number(el.dataset.countdown || 26) * 3600 * 1000;
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      el.innerHTML = [[h, 'ساعت'], [m, 'دقیقه'], [sec, 'ثانیه']]
        .map(([v, l]) => `<span class="cd"><b>${fa(String(v).padStart(2, '0'))}</b><span>${l}</span></span>`).join('');
    };
    tick(); setInterval(tick, 1000);
  });

  /* otp inputs */
  $$('.otp').forEach(box => {
    const inputs = $$('input', box);
    inputs.forEach((inp, i) => inp.addEventListener('input', () => {
      inp.value = inp.value.replace(/[^\d۰-۹]/g, '').slice(-1);
      if (inp.value && inputs[i + 1]) inputs[i + 1].focus();
    }));
  });

  /* demo forms */
  $$('form[data-demo-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    toast(f.dataset.toast || 'انجام شد.', 'ok');
    if (f.dataset.goto) setTimeout(() => { location.href = f.dataset.goto; }, 700);
  }));

  /* chat widget */
  const chatBtn = $('[data-chat-btn]'), chatBox = $('#chat-box');
  if (chatBtn && chatBox) {
    chatBtn.addEventListener('click', () => {
      const on = chatBox.classList.toggle('on');
      chatBtn.setAttribute('aria-expanded', on);
    });
    const form = $('[data-chat-form]', chatBox), body = $('[data-chat-body]', chatBox);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('input', form), v = input.value.trim();
      if (!v) return;
      body.insertAdjacentHTML('beforeend', `<p class="bubble bubble--me"></p>`);
      body.lastElementChild.textContent = v;
      input.value = ''; body.scrollTop = body.scrollHeight;
      setTimeout(() => {
        body.insertAdjacentHTML('beforeend', '<p class="bubble">پیامتان رسید. کارشناس پشتیبانی تا چند دقیقه‌ی دیگر همین‌جا پاسخ می‌دهد. اگر عجله دارید، با ۰۲۱-۸۲۸۰۴۹۸۰ تماس بگیرید.</p>');
        body.scrollTop = body.scrollHeight;
      }, 800);
    });
  }

  /* cookie + back to top */
  const cookie = $('#cookie');
  if (cookie && !sessionStorage.getItem('ds-cookie')) setTimeout(() => cookie.classList.add('on'), 1200);
  const cookieOk = $('[data-cookie-ok]');
  if (cookieOk) cookieOk.addEventListener('click', () => { cookie.classList.remove('on'); sessionStorage.setItem('ds-cookie', '1'); });
  const toTop = $('[data-to-top]');
  if (toTop) {
    addEventListener('scroll', () => toTop.classList.toggle('on', scrollY > 700), { passive: true });
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* copy + city */
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    const inp = $('#share-link');
    if (inp) { inp.select(); navigator.clipboard?.writeText(inp.value); }
    toast('پیوند کپی شد.', 'ok');
  }));
  $$('[data-city]').forEach(b => b.addEventListener('click', () => {
    $$('[data-city]').forEach(x => x.classList.toggle('on', x === b));
    toast('شهر شما ' + b.dataset.city + ' انتخاب شد.', 'ok');
    setTimeout(closeAll, 500);
  }));

  /* panel burger */
  const burger = $('[data-panel-burger]'), panelSide = $('#panel-side');
  if (burger && panelSide) burger.addEventListener('click', () => {
    panelSide.classList.add('on'); if (scrim) scrim.classList.add('on');
  });

  /* checklist (homepage + jahizieh) */
  $$('[data-checklist]').forEach(box => {
    const items = $$('.ck', box), bar = $('[data-ck-bar]', box), count = $('[data-ck-count]', box);
    const update = () => {
      const done = items.filter(i => i.classList.contains('on')).length;
      if (bar) bar.style.width = (done / items.length * 100) + '%';
      if (count) count.textContent = fa(done) + ' از ' + fa(items.length);
    };
    items.forEach(i => i.addEventListener('click', () => {
      i.classList.toggle('on');
      i.setAttribute('aria-pressed', i.classList.contains('on'));
      update();
    }));
    update();
  });

  /* instalment preview slider */
  const amt = $('#amt');
  if (amt) {
    const out = $('#amt-out'), ship = $('#ship-line'), prov = $('#prov-line');
    const render = () => {
      const v = Number(amt.value);
      out.innerHTML = fa(v) + ' <small>تومان</small>';
      const free = v >= 5000000;
      ship.innerHTML = `<span class="${free ? 'ok' : 'no'}" aria-hidden="true"></span>` +
        (free ? 'این سبد ارسال رایگان دارد.' : 'ارسال این سبد پس‌کرایه است؛ بالای ۵ میلیون تومان رایگان می‌شود.');
      const pv = $('input[name=pv]:checked');
      if (pv && prov) prov.textContent = `تعداد قسط‌ها و مبلغ هر قسط، پیش از پرداخت و طبق شرایط ${pv.value} نشان داده می‌شود.`;
    };
    amt.addEventListener('input', render);
    $$('input[name=pv]').forEach(r => r.addEventListener('change', render));
    render();
  }
})();

/* افزودن به سبد و پیام‌های نمونه */
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add-cart]');
  if (add) {
    const n = document.querySelector('[data-cart-count]');
    if (n) n.textContent = (parseInt(n.textContent.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)), 10) + 1).toLocaleString('fa-IR');
    toast('کالا به سبد خریدتان اضافه شد.', 'ok');
    const d = document.getElementById('cart-drawer');
    if (d) { d.classList.add('on'); const s = document.querySelector('[data-scrim]'); if (s) s.classList.add('on'); }
  }
  const dt = e.target.closest('[data-demo-toast]');
  if (dt) toast(dt.dataset.demoToast || 'این بخش در نسخه‌ی بررسی طراحی نمونه است.', 'ok');
});
