// Custom dropdowns for the booking selects. The native <select> stays as the source of truth
// (value, required, change events); this draws a styled trigger + option panel on top of it.
(() => {
  const all = [];
  let openOne = null;
  let uid = 0;
  const subTx = (t) => (document.documentElement.lang === 'ar' ? t.replace(/(\d+) warehouses/, '$1 مستودعات').replace(/(\d+) warehouse\b/, '$1 مستودع').replace(/^(\+\d+)/, '\u2066$1\u2069') : t);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4 4 9-9.5"/></svg>';

  function enhance(sel) {
    const wrap = sel.closest('.inp--sel');
    const fld = sel.closest('.fld');
    const id = `sbs${++uid}`;
    const lb = fld && fld.querySelector('.fld__lb');
    if (lb && !lb.id) lb.id = `${id}-lb`;
    wrap.classList.add('sbs');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sbs__btn';
    btn.setAttribute('role', 'combobox');
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', `${id}-list`);
    btn.innerHTML = `<span class="sbs__val" id="${id}-val"></span>`;
    if (lb) btn.setAttribute('aria-labelledby', `${lb.id} ${id}-val`);
    const panel = document.createElement('div');
    panel.className = 'sbs__panel';
    panel.hidden = true;
    panel.innerHTML = `<div class="sbs__search" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg><input type="text" placeholder="Search" aria-label="Search options" autocomplete="off"></div><ul class="sbs__list" role="listbox" id="${id}-list" tabindex="-1"></ul>`;
    sel.before(btn);
    wrap.appendChild(panel);
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');
    sel.focus = () => btn.focus(); // validation focuses the select; send it to the visible control

    const list = panel.querySelector('.sbs__list');
    const search = panel.querySelector('.sbs__search');
    const sInput = search.querySelector('input');
    const s = { sel, btn, panel, wrap, active: -1, items: [] };

    const opts = () => [...sel.options].filter((o) => o.value !== '');
    const badge = (o) => (o.dataset.code ? `<img class="sbs__flag" src="assets/flags/${esc(o.dataset.code.toLowerCase())}.svg" alt="" width="27" height="18">` : o.dataset.kind === 'sp' ? '<span class="sbs__kind sbs__kind--sp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg></span>' : o.dataset.kind === 'muni' ? '<span class="sbs__kind" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13M15 6.5v13"/></svg></span>' : o.dataset.kind === 'wh' ? '<span class="sbs__kind sbs__kind--wh" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-7h10v7M7 16h10"/></svg></span>' : '');
    const paint = () => {
      const o = sel.selectedOptions[0];
      const has = o && o.value !== '';
      const ph = sel.options[0] ? sel.options[0].text : '';
      btn.querySelector('.sbs__val').innerHTML = has ? `${badge(o)}<span class="sbs__txt">${esc(o.text)}</span>` : `<span class="sbs__txt sbs__ph">${esc(ph)}</span>`;
      btn.disabled = sel.disabled;
      btn.title = has ? o.text : ph;
      wrap.classList.toggle('is-filled', !!has);
    };
    const renderList = () => {
      const q = sInput.value.trim().toLowerCase();
      s.items = opts().filter((o) => !q || o.text.toLowerCase().includes(q));
      list.innerHTML = s.items.length ? s.items.map((o, i) => `${o.dataset.grp && (i === 0 || s.items[i - 1].dataset.grp !== o.dataset.grp) ? `<li class="sbs__grp" role="presentation">${esc(o.dataset.grp)}</li>` : ''}<li role="option" id="${id}-o${i}" class="sbs__opt${o.disabled ? ' is-dis' : ''}" aria-selected="${o.selected}"${o.disabled ? ' aria-disabled="true"' : ''} data-i="${i}">${badge(o)}<span class="sbs__ot"><b>${esc(o.text)}</b>${o.dataset.sub ? `<small>${esc(subTx(o.dataset.sub))}</small>` : ''}</span><span class="sbs__ck">${CHECK}</span></li>`).join('')
        : '<li class="sbs__empty">No matches</li>';
    };
    const setActive = (i, scroll = true) => {
      const n = s.items.length; if (!n) return;
      let k = i;
      for (let t = 0; t < n && s.items[(k + n) % n]?.disabled; t++) k += i >= s.active ? 1 : -1;
      s.active = ((k % n) + n) % n;
      list.querySelectorAll('.sbs__opt').forEach((li, j) => li.classList.toggle('is-act', j === s.active));
      btn.setAttribute('aria-activedescendant', `${id}-o${s.active}`);
      list.setAttribute('aria-activedescendant', `${id}-o${s.active}`);
      if (scroll) list.querySelector('.is-act')?.scrollIntoView({ block: 'nearest' });
    };
    const open = () => {
      if (sel.disabled) return;
      if (openOne && openOne !== s) openOne.close();
      openOne = s;
      sInput.value = '';
      search.hidden = opts().length < 6;
      renderList();
      panel.hidden = false;
      wrap.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      // open upwards when there's no room below
      const r = wrap.getBoundingClientRect();
      panel.classList.toggle('is-up', window.innerHeight - r.bottom < 300 && r.top > window.innerHeight - r.bottom);
      setActive(Math.max(0, s.items.findIndex((o) => o.selected)));
      if (!search.hidden) sInput.focus();
    };
    const close = (refocus) => {
      panel.hidden = true;
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-activedescendant');
      if (openOne === s) openOne = null;
      if (refocus) btn.focus();
    };
    const pick = (i) => {
      const o = s.items[i]; if (!o || o.disabled) return;
      sel.value = o.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      paint(); close(true);
    };
    s.close = close; s.paint = paint; s.open = open;

    btn.addEventListener('click', () => (panel.hidden ? open() : close()));
    list.addEventListener('mousedown', (e) => e.preventDefault());
    list.addEventListener('click', (e) => { const li = e.target.closest('.sbs__opt'); if (li) pick(+li.dataset.i); });
    list.addEventListener('mousemove', (e) => { const li = e.target.closest('.sbs__opt:not(.is-dis)'); if (li && +li.dataset.i !== s.active) setActive(+li.dataset.i, false); });
    sInput.addEventListener('input', () => { renderList(); s.active = -1; setActive(0); });
    let typed = '', typedT;
    const keys = (e) => {
      const isOpen = !panel.hidden;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) return open();
        setActive(s.active + (e.key === 'ArrowDown' ? 1 : -1));
      } else if (e.key === 'Enter' || (e.key === ' ' && e.target === btn)) {
        e.preventDefault();
        isOpen ? pick(s.active) : open();
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault(); e.stopPropagation(); close(true);
      } else if (e.key === 'Tab' && isOpen) {
        close();
      } else if (e.key === 'Home' && isOpen) { e.preventDefault(); setActive(0); }
      else if (e.key === 'End' && isOpen) { e.preventDefault(); setActive(s.items.length - 1); }
      else if (e.target === btn && e.key.length === 1 && /\S/.test(e.key)) { // type to jump
        if (!isOpen) open();
        typed += e.key.toLowerCase(); clearTimeout(typedT); typedT = setTimeout(() => { typed = ''; }, 600);
        const k = s.items.findIndex((o) => !o.disabled && o.text.toLowerCase().startsWith(typed));
        if (k >= 0) setActive(k);
      }
    };
    btn.addEventListener('keydown', keys);
    sInput.addEventListener('keydown', keys);
    sel.addEventListener('change', paint);
    paint();
    all.push(s);
  }

  document.querySelectorAll('.inp--sel select').forEach(enhance);
  document.addEventListener('mousedown', (e) => { if (openOne && !openOne.wrap.contains(e.target)) openOne.close(); });
  window.addEventListener('resize', () => openOne && openOne.close());
  window.SBSelect = {
    refresh: () => all.forEach((s) => { s.paint(); if (!s.panel.hidden && s.sel.disabled) s.close(); }),
    open: (sel) => { const s = all.find((x) => x.sel === sel); if (s && !s.sel.disabled) { s.btn.focus(); s.open(); } },
  };
})();

// Phones: every dropdown in the booking bar opens as a bottom sheet with a title and close button
(() => {
  const mq = window.matchMedia('(max-width:700px)');
  const shade = document.createElement('div'); shade.className = 'sheet-shade'; document.body.appendChild(shade);
  document.querySelectorAll('.bbar .sbs__panel').forEach((panel) => {
    const wrap = panel.closest('.sbs'); const fld = wrap.closest('.fld');
    const lb = fld && fld.querySelector('.fld__lb, label');
    const hd = document.createElement('div'); hd.className = 'sheet__hd';
    hd.innerHTML = '<span class="sheet__grip"></span><b></b><button type="button" class="sheet__x" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
    hd.querySelector('b').textContent = lb ? lb.textContent.trim() : '';
    hd.addEventListener('mousedown', (e) => e.preventDefault());
    hd.querySelector('.sheet__x').addEventListener('click', () => { const b = wrap.querySelector('.sbs__btn'); if (!panel.hidden) b.click(); });
    panel.prepend(hd);
    // keep the title in the current language
    if (lb) new MutationObserver(() => { hd.querySelector('b').textContent = lb.textContent.trim(); }).observe(lb, { childList: true, characterData: true, subtree: true });
  });
  const sync = () => {
    const open = mq.matches && [...document.querySelectorAll('.bbar .sbs__panel')].some((p) => !p.hidden);
    document.documentElement.classList.toggle('sheet-open', open);
  };
  // only one sheet at a time: when one opens, close any other
  new MutationObserver((list) => {
    list.forEach((m) => {
      const p = m.target; if (!p.classList || !p.classList.contains('sbs__panel') || p.hidden) return;
      document.querySelectorAll('.bbar .sbs__panel').forEach((o) => { if (o !== p && !o.hidden) { o.hidden = true; const w = o.closest('.sbs'); w.classList.remove('is-open'); const bt = w.querySelector('.sbs__btn'); if (bt) bt.setAttribute('aria-expanded', 'false'); } });
    });
    sync();
  }).observe(document.querySelector('.bbar') || document.body, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  shade.addEventListener('click', () => { const p = [...document.querySelectorAll('.bbar .sbs__panel')].find((x) => !x.hidden); if (p) p.closest('.sbs').querySelector('.sbs__btn').click(); });
  mq.addEventListener('change', sync);
})();
