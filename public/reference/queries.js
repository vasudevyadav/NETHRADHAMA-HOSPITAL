/* Queries form: progress bar as required fields fill, simple checks on submit,
   and a thank-you panel. This offline design preview sends nothing. */
(() => {
  'use strict';
  const form = document.getElementById('qr-form');
  if (!form) return;
  const required = [...form.querySelectorAll('[required]')];
  const bar = document.getElementById('qr-bar');
  const pct = document.getElementById('qr-pct');
  const error = document.getElementById('qr-error');
  const done = document.getElementById('qr-done');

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
    document.getElementById('qr-name').textContent = name ? ', ' + name : '';
    done.hidden = false;
    done.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  update();
})();
