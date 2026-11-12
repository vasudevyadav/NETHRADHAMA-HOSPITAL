/* Locations: branch explorer (list, map pins and city cards all choose a branch),
   and a live "Open now / Closed now" badge from each branch's hours (India time). */
(() => {
  'use strict';
  const tabs = [...document.querySelectorAll('.lc-tab')];
  const panels = [...document.querySelectorAll('.lc-panel')];
  const pins = [...document.querySelectorAll('.lc-pin')];
  const explorer = document.getElementById('explorer');
  if (!tabs.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // "8:30AM – 8PM" → [510, 1200] minutes after midnight
  const toMin = (s) => {
    const m = s.trim().match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
    let h = +m[1] % 12;
    if (/pm/i.test(m[3])) h += 12;
    return h * 60 + (+m[2] || 0);
  };
  const now = (() => {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).reduce((o, x) => (o[x.type] = x.value, o), {});
    return { sunday: p.weekday === 'Sun', mins: +p.hour * 60 + +p.minute };
  })();
  panels.forEach((panel) => {
    const [from, to] = (now.sunday ? panel.dataset.sun : panel.dataset.week).split('–').map(toMin);
    const open = now.mins >= from && now.mins < to;
    const badge = panel.querySelector('.lc-live');
    badge.textContent = open ? 'Open now' : 'Closed now';
    badge.classList.toggle('is-closed', !open);
    badge.hidden = false;
  });

  const show = (key, scroll) => {
    tabs.forEach((t) => {
      const on = t.dataset.go === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => { p.hidden = p.id !== 'lc-' + key; });
    pins.forEach((p) => p.classList.toggle('is-on', p.dataset.go === key));
    if (scroll) explorer.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', () => show(el.dataset.go, !el.classList.contains('lc-tab'))));

  // Arrow keys move between branches in the list
  tabs.forEach((t, n) => t.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = tabs[(n + step + tabs.length) % tabs.length];
    next.focus();
    show(next.dataset.go, false);
  }));
  show(tabs.find((t) => t.classList.contains('is-on')).dataset.go, false);
})();

/* Branch galleries: a thumbnail swaps the panel's main photo */
document.querySelectorAll('.lc-gallery').forEach((g) => {
  const main = g.closest('.lc-panel').querySelector('.lc-main');
  const thumbs = [...g.querySelectorAll('.lc-thumb')];
  thumbs.forEach((t) => t.addEventListener('click', () => {
    thumbs.forEach((x) => x.classList.toggle('is-on', x === t));
    main.classList.remove('is-swap');
    void main.offsetWidth;
    main.src = t.dataset.src;
    main.classList.add('is-swap');
  }));
});
