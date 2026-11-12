/* Contact Us: city filter for the branch cards, and a live "open now" badge on the
   hospital timings card (Mon–Sat 8 AM–9 PM, Sunday 9 AM–1 PM, India time). */
(() => {
  'use strict';
  const chips = [...document.querySelectorAll('[data-city-pick]')];
  const cards = [...document.querySelectorAll('.ct-branch')];
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const city = chip.dataset.cityPick;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on);
    });
    cards.forEach((card) => { card.hidden = city !== 'all' && card.dataset.city !== city; });
  }));

  const badge = document.getElementById('ct-open');
  if (!badge) return;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {});
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
  const mins = +parts.hour * 60 + +parts.minute;
  const [from, to] = day === 0 ? [9 * 60, 13 * 60] : [8 * 60, 21 * 60];
  const open = mins >= from && mins < to;
  badge.textContent = open ? 'Open now' : 'Closed now';
  badge.classList.toggle('is-closed', !open);
  badge.hidden = false;
  document.querySelectorAll('.ct-day').forEach((d) => {
    d.classList.toggle('is-today', d.dataset.days === '0' ? day === 0 : day !== 0);
  });
})();
