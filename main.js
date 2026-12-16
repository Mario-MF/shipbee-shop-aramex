// ShipBee landing — recreates the Figma prototype's AFTER_DELAY / ON_HOVER interactions.
(() => {
  // Hide any image that fails to load (keeps the layout clean if an asset is missing)
  const hideBroken = (img) => { img.style.visibility = 'hidden'; };
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) hideBroken(img);
    else img.addEventListener('error', () => hideBroken(img), { once: true });
  });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero video: loops silently; with reduced motion it waits for the viewer to press play
  document.querySelectorAll('.hero__video, .intro__video').forEach((vid) => {
  if (vid) {
    if (reduce) { vid.removeAttribute('autoplay'); vid.pause(); vid.controls = true; }
    else { const p = vid.play(); if (p && p.catch) p.catch(() => { vid.controls = true; }); }
  }
  });

  // Hero artwork: stretch to the right edge of the screen
  const art = document.querySelector('.hero__art');
  const fitArt = () => {
    if (!art) return;
    art.style.setProperty('--bleed', '0px');
    const r = art.getBoundingClientRect(); const scale = r.width / (art.offsetWidth || 1) || 1;
    const bleed = Math.max(0, (document.documentElement.clientWidth - r.right) / scale);
    art.style.setProperty('--bleed', bleed + 'px');
  };
  fitArt(); window.addEventListener('resize', fitArt);

  // Highlight the nav link for the section in view
  const navLinks = [...document.querySelectorAll('.nav__menu a[href^="#"]')].filter((l) => l.getAttribute('href').length > 1);
  const markNav = () => {
    let cur = null;
    navLinks.forEach((l) => { const t = document.querySelector(l.getAttribute('href')); if (t && t.getBoundingClientRect().top < window.innerHeight * 0.35) cur = l; });
    navLinks.forEach((l) => l.classList.toggle('is-current', l === cur));
  };
  window.addEventListener('scroll', markNav, { passive: true }); markNav();

  // Nav shadow once the page scrolls
  const nav = document.querySelector('.nav');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', window.scrollY > 10);
  // Mobile menu toggle
  const toggle = document.querySelector('.nav__toggle');
  const setMenu = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  if (toggle) toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  document.querySelectorAll('.nav__menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  // Close the mobile menu when tapping anywhere outside it
  document.addEventListener('pointerdown', (e) => {
    if (!nav || !nav.classList.contains('is-open')) return;
    if (nav.contains(e.target)) return;
    setMenu(false);
  }, true);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Stat counters (Component 191 digit roll)
  const fmt = (n) => n.toLocaleString('en-US');
  const counters = document.querySelectorAll('[data-count]');
  const runCounter = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = fmt(target) + suffix; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e)) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Steps: highlight one at a time (interaction 194:10368)
  const steps = [...document.querySelectorAll('.step')];
  let stepIdx = 0;
  const setStep = (i) => steps.forEach((s, k) => s.classList.toggle('is-active', k === i));
  setStep(0);
  steps.forEach((s, k) => s.addEventListener('mouseenter', () => { stepIdx = k; setStep(k); }));
  if (!reduce && steps.length) setInterval(() => { stepIdx = (stepIdx + 1) % steps.length; setStep(stepIdx); }, 2800);

  // Reveal on scroll + start counters when visible
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    en.target.querySelectorAll('[data-count]').forEach(runCounter);
    io.unobserve(en.target);
  }), { threshold: 0.15 });
  document.querySelectorAll('.stats, .intro, .partner__copy, .partner__flow, .lm__in, .bj__in, .wf__head, .section-head, .world').forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });
  // Booking journey: step chips drive the frame, auto-advancing until hovered
  const bj = document.querySelector('.bj');
  if (bj) {
    const chips = [...bj.querySelectorAll('.bj__chip')];
    let cur = 0, timer = null, paused = false;
    const show = (n) => {
      cur = n;
      chips.forEach((c, k) => { c.classList.toggle('is-on', k === n); c.setAttribute('aria-pressed', String(k === n)); });
      bj.querySelectorAll('[data-step]').forEach((el) => { if (el.classList.contains('bj__chip')) return; el.classList.remove('is-on'); if (+el.dataset.step === n) { void el.offsetWidth; el.classList.add('is-on'); } });
      bj.querySelector('.bj__count b').textContent = n + 1;
      // phones: steps are stacked cards; each new step slides up over the previous one
      chips.forEach((c, k) => { const li = c.closest('li'); li.style.setProperty('--k', n - k);
        li.classList.toggle('is-past', k < n); li.classList.toggle('is-cur', k === n); li.classList.toggle('is-next', k > n); });
      // phones: show the live frame right under the selected step
      const stage = bj.querySelector('.bj__stage'); const li = chips[n].closest('li');
      if (window.matchMedia('(max-width:700px)').matches) { if (stage.parentElement !== li) li.appendChild(stage); }
      else if (stage.parentElement !== bj.querySelector('.bj__in')) bj.querySelector('.bj__in').appendChild(stage);
    };
    let runId = 0;
    // advance as soon as every one-shot animation in the active frame has finished
    const tick = () => {
      clearTimeout(timer); if (reduce) return;
      const id = ++runId; const pane = bj.querySelector(`.bj__pane[data-step="${cur}"]`);
      requestAnimationFrame(() => {
        const anims = pane ? pane.getAnimations({ subtree: true }).filter((a) => a.effect && a.effect.getTiming().iterations !== Infinity) : [];
        const done = anims.length ? Promise.all(anims.map((a) => a.finished.catch(() => {}))) : new Promise((r) => setTimeout(r, 3000));
        done.then(() => { timer = setTimeout(() => { if (id !== runId) return; if (paused) { tick(); return; } show((cur + 1) % chips.length); tick(); }, 150); });
      });
    };
    chips.forEach((c, k) => c.addEventListener('click', () => { show(k); tick(); }));
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover) bj.querySelector('.bj__in').addEventListener('mouseenter', () => { paused = true; bj.classList.add('is-paused'); });
    if (canHover) bj.querySelector('.bj__in').addEventListener('mouseleave', () => { paused = false; bj.classList.remove('is-paused'); const c = chips[cur]; c.classList.remove('is-on'); void c.offsetWidth; c.classList.add('is-on'); tick(); });
    show(cur); window.addEventListener('resize', () => show(cur));
    tick();
  }
  // Load the partnership animation only when it comes near the screen
  const lazyVid = document.querySelector('.partner__video[data-src]');
  if (lazyVid) {
    const start = () => { if (!lazyVid.src) { lazyVid.src = lazyVid.dataset.src; } if (!reduce) { const p = lazyVid.play(); if (p && p.catch) p.catch(() => {}); } };
    if ('IntersectionObserver' in window) {
      const vo = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { start(); } else if (lazyVid.src) { lazyVid.pause(); } }), { rootMargin: '300px' });
      vo.observe(lazyVid);
    } else start();
  }
  // Story: words darken one by one as the paragraph scrolls through the screen
  const storyText = document.querySelector('[data-reveal-words]');
  if (storyText) {
    const enHTML = storyText.innerHTML;
    let words = [];
    const split = (html) => { storyText.innerHTML = html.split(/(\s+)/).map((t) => (/^\s+$/.test(t) || !t ? t : `<span class="w" data-t="${t.replace(/"/g, '&quot;')}"><b>${t}</b></span>`)).join(''); words = [...storyText.querySelectorAll('.w')]; };
    split(enHTML);
    window.ShipBeeStory = { set: (txt) => { split(txt || enHTML); if (reduce) words.forEach((w) => w.classList.add('is-on')); else paint(); } };
    const paint = () => {
      const r = storyText.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('is-on', i < n));
    };
    if (reduce) words.forEach((w) => w.classList.add('is-on'));
    else { window.addEventListener('scroll', paint, { passive: true }); window.addEventListener('resize', paint); paint(); }
  }
  // Why cards: pinned section — scrolling the page down slides the cards sideways
  const wf = document.querySelector('.wf');
  const wfCards = [...document.querySelectorAll('.wf__card')];
  if (wf && wfCards.length) {
    const pin = wf.querySelector('.container'); const grid = wf.querySelector('.wf__grid');
    let dist = 0;
    const measure = () => {
      grid.style.transform = 'none';
      dist = Math.max(0, grid.scrollWidth - pin.clientWidth);
      const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      document.documentElement.style.setProperty('--z', z);
      wf.style.height = reduce ? '' : `${window.innerHeight / z + dist}px`;
      paint();
    };
    const paint = () => {
      if (reduce) return;
      const r = wf.getBoundingClientRect();
      const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
      const top = r.top / (Math.abs(r.top) > 0 && wf.offsetHeight && r.height ? r.height / wf.offsetHeight : 1);
      const p = Math.min(1, Math.max(0, -top / Math.max(1, dist)));
      grid.style.transform = `translate3d(${-p * dist}px,0,0)`;
      const mid = window.innerWidth / 2; let best = 0, bd = 1e9;
      wfCards.forEach((c, i) => { const cr = c.getBoundingClientRect(); const d = Math.abs(cr.left + cr.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      wfCards.forEach((c, i) => c.classList.toggle('is-active', i === best));
    };
    // Let visitors move the cards left/right directly: drag, swipe, sideways trackpad scroll, or the arrow buttons.
    // Sideways movement is turned into page scroll, so it stays in sync with the scroll-driven slide.
    const zoomOf = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const nudge = (dx) => window.scrollBy({ top: dx * zoomOf(), behavior: 'instant' });
    const stage = pin;
    stage.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); nudge(e.deltaX); } }, { passive: false });
    let sx = 0, sy = 0, lastX = 0, dragging = false, horiz = null;
    const down = (x, y) => { sx = lastX = x; sy = y; dragging = true; horiz = null; };
    const move = (x, y, e) => {
      if (!dragging) return;
      if (horiz === null && (Math.abs(x - sx) > 6 || Math.abs(y - sy) > 6)) horiz = Math.abs(x - sx) > Math.abs(y - sy);
      if (horiz) { if (e.cancelable) e.preventDefault(); nudge((lastX - x) * 1.4); lastX = x; }
    };
    const up = () => { dragging = false; stage.classList.remove('is-dragging'); };
    grid.addEventListener('touchstart', (e) => down(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    grid.addEventListener('touchmove', (e) => move(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    grid.addEventListener('touchend', up);
    grid.addEventListener('mousedown', (e) => { down(e.clientX, e.clientY); stage.classList.add('is-dragging'); e.preventDefault(); });
    window.addEventListener('mousemove', (e) => move(e.clientX, e.clientY, e));
    window.addEventListener('mouseup', up);
    const step = () => (wfCards[1] ? wfCards[1].offsetLeft - wfCards[0].offsetLeft : 400);
    wf.querySelectorAll('[data-wf]').forEach((b) => b.addEventListener('click', () => {
      const z = zoomOf(); window.scrollBy({ top: +b.dataset.wf * step() * z, behavior: 'smooth' });
    }));
    window.addEventListener('scroll', paint, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    measure();
  }
  if (!('IntersectionObserver' in window)) counters.forEach(runCounter);
})();

// parcel route: play only while on screen
(() => {
  const r = document.querySelector('.route'); if (!r) return;
  new IntersectionObserver((es) => es.forEach((e) => r.classList.toggle('is-in', e.isIntersecting)), { threshold: .25 }).observe(r);
})();

// Logos go back to the top of the page (and close the booking form if it is open)
document.querySelectorAll('[data-home]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 30);
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
}));
