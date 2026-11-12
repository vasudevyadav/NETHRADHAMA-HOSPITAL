/* Blog article: reading progress bar, "In this article" highlights the section
   being read, and the copy-link button. */
(() => {
  'use strict';
  const content = document.querySelector('.ar-content');
  if (!content) return;
  const bar = document.getElementById('ar-bar');
  const links = [...document.querySelectorAll('.ar-toc a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));

  let ticking = false;
  const update = () => {
    ticking = false;
    const r = content.getBoundingClientRect();
    const total = r.height - innerHeight * 0.6;
    const done = Math.min(1, Math.max(0, -r.top / Math.max(total, 1)));
    bar.style.transform = `scaleX(${done})`;
    let current = 0;
    sections.forEach((s, n) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) current = n; });
    links.forEach((a, n) => {
      a.classList.toggle('is-on', n === current);
      a.classList.toggle('is-read', n < current);
      if (n === current) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  const copy = document.getElementById('ar-copy');
  if (copy) copy.addEventListener('click', async () => {
    const label = copy.querySelector('span');
    try {
      await navigator.clipboard.writeText(copy.dataset.url);
      label.textContent = 'Link copied';
    } catch (e) {
      label.textContent = 'Copy failed';
    }
    copy.classList.add('is-done');
    setTimeout(() => { label.textContent = 'Copy link'; copy.classList.remove('is-done'); }, 2000);
  });
})();
