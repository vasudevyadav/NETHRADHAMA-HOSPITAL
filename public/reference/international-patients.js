/* International Patients: hero counters, FAQ topic tabs, and the registration form
   (country sets the dial code, chosen file names show, progress bar, thank-you panel).
   This offline design preview sends nothing. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Large numbers count up over a fixed time (brand.js counters scale with the number)
  const counters = document.querySelectorAll('[data-ip-count]');
  if (counters.length && !reduce) {
    const co = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      const el = e.target, target = +el.dataset.ipCount, t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('en-IN');
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = '0';
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  // FAQ topic tabs
  const tabs = [...document.querySelectorAll('[data-faq-group]')];
  const panels = [...document.querySelectorAll('[data-faq-panel]')];
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-pressed', on);
    });
    panels.forEach((p) => { p.hidden = p.dataset.faqPanel !== tab.dataset.faqGroup; });
  }));

  const form = document.getElementById('ip-form');
  if (!form) return;
  const required = [...form.querySelectorAll('[required]')];
  const bar = document.getElementById('ip-bar');
  const pct = document.getElementById('ip-pct');
  const error = document.getElementById('ip-error');
  const done = document.getElementById('ip-done');
  const country = document.getElementById('ip-country');
  const dial = document.getElementById('ip-dial');

  country.addEventListener('change', () => {
    dial.textContent = country.selectedOptions[0].dataset.dial || '+';
  });

  form.querySelectorAll('.ip-file input').forEach((input) => input.addEventListener('change', () => {
    const note = input.closest('.ip-file').querySelector('small');
    const n = input.files.length;
    note.textContent = n === 0 ? note.dataset.empty : n === 1 ? input.files[0].name : n + ' files chosen';
    input.closest('.ip-file').classList.toggle('is-ok', n > 0);
  }));

  const filled = (el) => (el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && el.checkValidity());
  const update = () => {
    const n = required.filter(filled).length;
    const p = Math.round((n / required.length) * 100);
    bar.style.width = p + '%';
    pct.textContent = p + '%';
    required.forEach((el) => el.closest('label').classList.toggle('is-ok', filled(el)));
  };

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const missing = required.filter((el) => !filled(el));
    required.forEach((el) => el.closest('label').classList.toggle('is-missing', missing.includes(el)));
    error.hidden = missing.length === 0;
    if (missing.length) { missing[0].focus(); return; }
    const name = form.elements['full-name'].value.trim().split(/\s+/)[0];
    document.getElementById('ip-name').textContent = name ? ', ' + name : '';
    done.hidden = false;
    done.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  });
  update();
})();

/* Patient video rail: previous / next buttons scroll one card at a time */
(() => {
  const rail = document.getElementById('ip-vids');
  if (!rail) return;
  const btns = [...document.querySelectorAll('[data-rail]')];
  const sync = () => {
    btns[0].disabled = rail.scrollLeft <= 2;
    btns[1].disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    const card = rail.querySelector('li');
    rail.scrollBy({ left: +b.dataset.rail * (card.offsetWidth + 18) });
  }));
  rail.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();
})();
