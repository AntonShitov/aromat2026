// ТОО «Аромат»: иконки, мобильное меню, слайдер фабрики, активный пункт меню, появление блоков
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ── icons (линейные, как в магазине) ──
  const I = {
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    arrowL: '<path d="M19 12H5m5-5-5 5 5 5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',
    factory: '<path d="M3 21V11l5 3v-3l5 3V7h3l1-4h2l1 4v14zM7 17h2m4 0h2"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 14h9"/>',
    box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>',
    globe: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z"/>',
    shield: '<path d="M12 3 5 6v5c0 5 3 8.5 7 10 4-1.5 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4"/>',
    drop: '<path d="M12 3s6 6.7 6 11a6 6 0 0 1-12 0c0-4.3 6-11 6-11Z"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9-9-9Zm4.5-4.5h.01"/>',
    store: '<path d="M4 9 5.5 4h13L20 9M4 9v12h16V9M4 9h16M9 21v-6h6v6"/>',
    gear: '<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2-1.2L14.5 3h-5l-.4 2.6a7.5 7.5 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2 1.2l.4 2.6h5l.4-2.6a7.5 7.5 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  };
  const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  $$('i[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

  // ── mobile menu ──
  const burger = $('.burger'), nav = $('.nav');
  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.innerHTML = icon(open ? 'close' : 'menu');
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // ── factory gallery ──
  const gal = $('[data-gallery]');
  if (gal) {
    const items = $$('figure', gal), cur = $('[data-current]'), tot = $('[data-total]');
    const pad = n => String(n).padStart(2, '0');
    tot.textContent = pad(items.length);
    const step = () => items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(gal).columnGap || 0);
    const index = () => Math.round(gal.scrollLeft / step());
    const go = i => {
      const max = gal.scrollWidth - gal.clientWidth;
      const left = i < 0 ? max : (i * step() > max + 2 ? 0 : i * step());
      gal.scrollTo({ left, behavior: 'smooth' });
    };
    $('[data-prev]').addEventListener('click', () => go(gal.scrollLeft <= 2 ? -1 : index() - 1));
    $('[data-next]').addEventListener('click', () => go(gal.scrollLeft >= gal.scrollWidth - gal.clientWidth - 2 ? items.length : index() + 1));
    gal.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); $('[data-next]').click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); $('[data-prev]').click(); }
    });
    let raf;
    gal.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { cur.textContent = pad(Math.min(index() + 1, items.length)); }); });
  }

  // ── active nav link ──
  const links = $$('.nav a');
  const byId = Object.fromEntries(links.map(a => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        byId[en.target.id]?.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(id => { const s = document.getElementById(id); if (s) spy.observe(s); });

    // ── reveal on scroll ──
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.section .wrap > *, .cat-strip').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }
})();
