/* Nethradhama brand interactions (About Us).
   - Vision / Mission / Values: hovering a card opens it (desktop mice only)
   - Milestones: progress line fills and milestones activate while scrolling */
(() => {
  'use strict';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Numbers marked data-count count up from 0 when they scroll into view
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && !reduceMotion) {
    const co = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      co.unobserve(e.target);
      const el = e.target, target = +el.dataset.count, pad = +el.dataset.pad || 0, t0 = performance.now(), dur = 900 + target * 40;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 3)))).padStart(pad, '0');
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = '0';
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  // Children of [data-reveal-group] fade up one after another on first view
  const groups = document.querySelectorAll('[data-reveal-group]');
  if (groups.length && !reduceMotion) {
    document.documentElement.classList.add('js-reveal');
    const ro = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); ro.unobserve(e.target); }
    }), { threshold: 0.2 });
    groups.forEach((g) => ro.observe(g));
  }

  // Page motion (pages whose <body> has data-motion):
  // every section animates in on scroll, buttons get a click ripple, the hero art tilts.
  if (document.body.hasAttribute('data-motion')) {
    // [selector, effect, stagger the matched elements?]
    const plan = [
      ['.donation-hero-v2 .pledge-hero-copy > *', 'up', true],
      ['.donation-hero-v2 .pledge-art-wrap', 'zoom', false],
      ['.donation-hero-v2 .pledge-facts > div', 'up', true],
      ['.family-band .two-col > div:first-child > *', 'left', true],
      ['.family-band .call-card', 'right', false],
      ['.process-head > *', 'up', true],
      ['.pledge-aside', 'left', false],
      ['.pledge-aside .aside-item', 'up', true],
      ['.form-card', 'right', false],
      ['.bank-dark .about-bank > div:first-child > :not(ul)', 'up', true],
      ['.bank-points li', 'left', true],
      ['.bank-dark .bank-card', 'zoom', false],
      ['.faq-layout > div:first-child > *', 'up', true],
      ['.faqs details', 'up', true],
      ['footer .footer-grid > div', 'up', true],
    ];
    if (!reduceMotion) {
      document.documentElement.classList.add('motion-on');
      const mo = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('mo-in'); mo.unobserve(e.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      const animate = (el, fx, i) => {
        // never nest animations, and leave parts that already animate themselves alone
        if (el.classList.contains('mo') || el.closest('.mo') || el.querySelector('.mo')) return;
        if (el.closest(SKIP) || el.matches('script,style,template,[hidden]')) return;
        el.classList.add('mo', 'mo-' + fx);
        if (i != null) el.style.setProperty('--mo-delay', Math.min(i, 6) * 90 + 'ms');
        mo.observe(el);
      };
      const SKIP = '[data-reveal-group], .milestone-section, .values-stack, .metric-strip, #annotate-host, .modal, dialog';
      plan.forEach(([sel, fx, stagger]) => {
        document.querySelectorAll(sel).forEach((el, i) => animate(el, fx, stagger ? i : null));
      });

      // Every other page: read each section's layout and pick a fitting effect.
      // A row of 3+ similar items staggers up, a two-column layout slides in from
      // both sides, anything else rises in order.
      const isRow = (el) => {
        const kids = [...el.children].filter((k) => !k.hidden);
        if (kids.length < 3) return false;
        const d = getComputedStyle(el).display;
        return /grid|flex/.test(d) && kids.every((k) => k.tagName === kids[0].tagName);
      };
      const isTwoCol = (el) => {
        const kids = [...el.children].filter((k) => !k.hidden);
        return kids.length === 2 && getComputedStyle(el).display === 'grid' && getComputedStyle(el).gridTemplateColumns.split(' ').length === 2;
      };
      const walk = (box, depth) => {
        if (isTwoCol(box)) { [...box.children].forEach((k, i) => animate(k, i ? 'right' : 'left', null)); return; }
        [...box.children].filter((k) => !k.hidden).forEach((child, i) => {
          if (isRow(child)) [...child.children].forEach((k, j) => animate(k, 'up', j));
          else if (depth < 1 && child.children.length > 1 && [...child.children].some(isRow)) walk(child, depth + 1);
          else animate(child, 'up', i);
        });
      };
      document.querySelectorAll('main > section, body > section, main > div > section').forEach((sec) => {
        if (sec.matches(SKIP)) return;
        const box = sec.querySelector(':scope > .container') || sec;
        walk(box, 0);
      });
      document.querySelectorAll('footer .footer-grid > div').forEach((el, i) => animate(el, 'up', i));

      // Safety net: anything already on screen or scrolled past (fast scroll, anchor
      // jump, very bottom of the page) is revealed, so nothing can stay invisible.
      let sweeping = false;
      const sweep = () => {
        sweeping = false;
        const limit = innerHeight * 0.96;
        document.querySelectorAll('.mo:not(.mo-in)').forEach((el) => {
          if (el.getBoundingClientRect().top < limit) { el.classList.add('mo-in'); mo.unobserve(el); }
        });
      };
      addEventListener('scroll', () => { if (!sweeping) { sweeping = true; setTimeout(() => requestAnimationFrame(sweep), 120); } }, { passive: true });
      addEventListener('load', sweep);
      setTimeout(sweep, 400);

      // Hero art: gentle 3D tilt toward the pointer
      const wrap = document.querySelector('.pledge-art-wrap');
      if (wrap && matchMedia('(hover: hover)').matches) {
        wrap.addEventListener('pointermove', (e) => {
          const r = wrap.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          wrap.style.setProperty('--tilt-x', (-y * 8).toFixed(2) + 'deg');
          wrap.style.setProperty('--tilt-y', (x * 10).toFixed(2) + 'deg');
        });
        wrap.addEventListener('pointerleave', () => { wrap.style.setProperty('--tilt-x', '0deg'); wrap.style.setProperty('--tilt-y', '0deg'); });
      }
    }

    // Click ripple on buttons and pill controls
    const rippleSel = '.button, .text-button, .df-submit, .doc-item, .doc-call, .pledge-process-link, .call-card a, .radio span, .faqs summary, summary, .emergency, .tab, .value-tab, .milestone, [data-home-tab], [data-city-filter], .filter-chips button, .care-tabs button, .lens-tabs button, .fellow-tabs button, .dnb-panels button';
    document.addEventListener('pointerdown', (e) => {
      const host = e.target.closest(rippleSel);
      if (!host || reduceMotion) return;
      const r = host.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
      const dot = document.createElement('span');
      dot.className = 'ripple';
      dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      host.classList.add('has-ripple');
      host.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove());
    });
  }

  // Suman Opticals "What brings you": tabs switch the panel; the lens clears the eye chart
  const finder = document.querySelector('.op-finder');
  if (finder) {
    finder.classList.add('is-ready');
    const tabs = [...finder.querySelectorAll('[role=tab]')];
    const panels = [...finder.querySelectorAll('[role=tabpanel]')];
    const view = finder.querySelector('.op-chart-view');
    const spots = [[44, 36], [50, 60], [56, 36]];
    let following = false;
    const aim = (x, y) => { view.style.setProperty('--lx', x + '%'); view.style.setProperty('--ly', y + '%'); };
    const show = (i, focus) => {
      finder.dataset.active = i;
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => p.classList.toggle('is-active', k === i));
      if (!following) aim(...spots[i]);
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); show((i + step + tabs.length) % tabs.length, true); }
      });
    });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      tabs.forEach((t, i) => t.addEventListener('mouseenter', () => show(i)));
      view.addEventListener('pointermove', (e) => {
        following = true;
        view.classList.add('is-following');
        const r = view.getBoundingClientRect();
        aim((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
      });
      view.addEventListener('pointerleave', () => {
        following = false;
        view.classList.remove('is-following');
        aim(...spots[Number(finder.dataset.active)]);
      });
    }
    show(0);
  }

  // Suman Opticals callback: no server yet, so open a ready-to-send email draft
  const callback = document.getElementById('callback-form');
  callback?.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(callback);
    const body = `Name: ${d.get('name')}\nMobile: ${d.get('mobile')}\nEnquiry: ${d.get('type')}\nMessage: ${d.get('message') || '-'}`;
    callback.querySelector('.op-form-note').textContent = 'Your email app will open with this enquiry. Press send to share it with the team. Nothing is saved by this page.';
    location.href = `mailto:care@nethradhama.org?subject=${encodeURIComponent('Suman Opticals callback request')}&body=${encodeURIComponent(body)}`;
  });

  // Insurance documents: tap a document to tick it off (nothing is stored)
  const docItems = [...document.querySelectorAll('.doc-item')];
  const docCount = document.querySelector('[data-doc-count]');
  docItems.forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    const n = docItems.filter((x) => x.getAttribute('aria-pressed') === 'true').length;
    if (docCount) docCount.textContent = n;
    b.closest('.common-docs')?.classList.toggle('all-ready', n === docItems.length);
  }));

  // Hover = open, reusing each page's own click handler (desktop mice only):
  // About values, Education DNB boxes, Education long-term fellowship cards
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.value-tab[data-value], .dnb-panels [data-dnb]').forEach((tab) => {
      tab.addEventListener('mouseenter', () => {
        if (!tab.classList.contains('active')) tab.click();
      });
    });
    document.querySelectorAll('[data-fellow-card]').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        if (card.classList.contains('selected')) return;
        document.querySelector(`[data-fellow="${card.dataset.fellowCard}"]`)?.click();
      });
    });
  }

  // Metric cards: count "1994" up from 1900 the first time it scrolls into view
  const year = [...document.querySelectorAll('.deep-care .metric-strip strong')].find((s) => /^\d{4}$/.test(s.textContent.trim()));
  if (year && !reduceMotion) {
    const target = +year.textContent.trim();
    const yo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      yo.disconnect();
      const t0 = performance.now(), from = target - 94, dur = 1200;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        year.textContent = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    yo.observe(year);
  }

  // Milestones: reveal on enter, then drive the timeline with scroll position
  const section = document.querySelector('.milestone-section');
  const grid = section && section.querySelector('.milestone-grid');
  if (!grid) return;
  const items = [...grid.querySelectorAll('.milestone')];

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { section.classList.add('in-view'); io.disconnect(); }
    });
  }, { threshold: 0.25 });
  io.observe(section);

  if (reduceMotion) { grid.style.setProperty('--progress', 1); return; }

  let current = -1;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = section.getBoundingClientRect();
    const vh = innerHeight;
    // 0 when the section top reaches 75% of the screen, 1 when its bottom reaches 60%
    const start = vh * 0.75;
    const end = vh * 0.6 - r.height;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    grid.style.setProperty('--progress', p.toFixed(3));
    const idx = Math.min(items.length - 1, Math.floor(p * items.length * 0.999));
    items.forEach((m, i) => m.classList.toggle('reached', p > 0 && i <= idx));
    if (p > 0 && idx !== current) { current = idx; items[idx].click(); }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();
})();
