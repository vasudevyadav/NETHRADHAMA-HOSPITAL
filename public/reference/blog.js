/* Blog: topic tabs, search and "show more" for the article library.
   Without JavaScript every article stays visible. */
(() => {
  'use strict';
  const grid = document.getElementById('bl-grid');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.bl-card')];
  const tabs = [...document.querySelectorAll('.bl-tab')];
  const input = document.getElementById('bl-q');
  const more = document.getElementById('bl-more');
  const count = document.getElementById('bl-count');
  const empty = document.getElementById('bl-empty');
  const archive = document.getElementById('articles');
  const PAGE = 12;
  let topic = 'all', limit = PAGE;

  const render = () => {
    const q = (input.value || '').trim().toLowerCase();
    const words = q.split(/\s+/).filter(Boolean);
    const match = cards.filter((c) => (topic === 'all' || c.dataset.cat === topic) && words.every((w) => c.dataset.search.includes(w)));
    cards.forEach((c) => { c.hidden = true; });
    match.slice(0, limit).forEach((c) => { c.hidden = false; });
    more.parentElement.hidden = match.length <= limit;
    empty.hidden = match.length > 0;
    const shown = Math.min(limit, match.length);
    const label = topic === 'all' ? '' : ' in ' + tabs.find((t) => t.dataset.filter === topic).firstChild.textContent.trim();
    count.textContent = match.length
      ? `Showing ${shown} of ${match.length} article${match.length === 1 ? '' : 's'}${label}${q ? ` for “${q}”` : ''}`
      : 'No matching articles';
  };

  const pick = (key, jump) => {
    topic = key;
    limit = PAGE;
    tabs.forEach((t) => {
      const on = t.dataset.filter === key;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-pressed', on);
    });
    render();
    if (jump) archive.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  tabs.forEach((t) => t.addEventListener('click', () => pick(t.dataset.filter, false)));
  document.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => pick(b.dataset.pick, true)));
  input.addEventListener('input', () => { limit = PAGE; render(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); archive.scrollIntoView({ behavior: 'smooth' }); } });
  more.addEventListener('click', () => { limit += PAGE; render(); });
  render();
})();
