// ShipBee × Aramex delivery booking: booking bar + multi-step booking form.
// Warehouses, coverage, fees and the shipment lookup are sample data standing in for the real APIs.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---------- Sample data ----------
  // ShipBee delivers within Qatar only
  const C = {
    QA: { name: 'Qatar', flag: '🇶🇦', code: '+974', phone: 8, cur: 'QAR', dec: 0, fee: 25, pkg: 5, heavy: 15, off: [5],
      center: [25.2854, 51.531], cities: ['Doha', 'Al Rayyan', 'Al Wakrah', 'Al Daayen', 'Umm Salal', 'Al Khor', 'Al Shamal', 'Al Shahaniya'],
      munis: ['Doha', 'Al Rayyan', 'Al Wakrah', 'Al Daayen', 'Umm Salal', 'Al Khor', 'Al Shamal', 'Al Shahaniya'],
      wh: [{ id: 'qa-doha', name: 'Aramex Doha Hub', muni: 'Doha', city: 'Doha', loc: 'Industrial Area, Street 24', hours: 'Sat–Thu · 8:00–20:00' },
           { id: 'qa-lusail', name: 'Aramex Lusail Station', muni: 'Al Daayen', city: 'Lusail', loc: 'Lusail Marina District', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-wakrah', name: 'Aramex Al Wakrah Point', muni: 'Al Wakrah', city: 'Al Wakrah', loc: 'Al Wakrah Main Road', hours: 'Sat–Thu · 9:00–18:00' },
           { id: 'qa-rayyan', name: 'Aramex Al Rayyan Station', muni: 'Al Rayyan', city: 'Al Rayyan', loc: 'Al Rayyan Road, Muaither', hours: 'Sat–Thu · 9:00–20:00' }],
      sp: [{ id: 'qa-sp-sadd', name: 'Aramex Service Point Al Sadd', muni: 'Doha', city: 'Doha', loc: 'Al Sadd Street, near Royal Plaza', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-sp-pearl', name: 'Aramex Service Point The Pearl', muni: 'Doha', city: 'Doha', loc: 'Porto Arabia, Tower 12', hours: 'Sat–Thu · 10:00–22:00' },
           { id: 'qa-sp-gharrafa', name: 'Aramex Service Point Al Gharrafa', muni: 'Al Rayyan', city: 'Al Rayyan', loc: 'Al Gharrafa Street', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-sp-wukair', name: 'Aramex Service Point Al Wukair', muni: 'Al Wakrah', city: 'Al Wukair', loc: 'Al Wukair Main Street', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-sp-lusail', name: 'Aramex Service Point Lusail Boulevard', muni: 'Al Daayen', city: 'Lusail', loc: 'Lusail Boulevard, Building 18', hours: 'Daily · 10:00–22:00' },
           { id: 'qa-sp-umsalal', name: 'Aramex Service Point Umm Salal', muni: 'Umm Salal', city: 'Umm Salal Mohammed', loc: 'Umm Salal Main Road', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-sp-khor', name: 'Aramex Service Point Al Khor', muni: 'Al Khor', city: 'Al Khor', loc: 'Al Khor Coastal Road', hours: 'Sat–Thu · 9:00–21:00' },
           { id: 'qa-sp-shamal', name: 'Aramex Service Point Madinat Al Shamal', muni: 'Al Shamal', city: 'Madinat Al Shamal', loc: 'Al Shamal Road', hours: 'Sat–Thu · 9:00–18:00' },
           { id: 'qa-sp-shahaniya', name: 'Aramex Service Point Al Shahaniya', muni: 'Al Shahaniya', city: 'Al Shahaniya', loc: 'Dukhan Road', hours: 'Sat–Thu · 9:00–18:00' }],
      addr: { city: 'Municipality', area: 'Zone number', areaPh: 'e.g. 66', street: 'Street number', streetPh: 'e.g. 850', bldg: 'Building number', bldgPh: 'e.g. 12',
        extras: [], note: 'Use the numbers on your blue Qatar address plate.' } },
  };
  // Any time within ShipBee delivery hours, every 15 minutes
  const TIMES = []; for (let m = 8 * 60; m <= 22 * 60; m += 15) TIMES.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  const t12 = (t) => { if (!t) return ''; let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? L('PM', 'م') : L('AM', 'ص'); h = h % 12 || 12; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ap}`; };
  const whenText = () => (S.date ? `${fromIso(S.date).toLocaleDateString(LOC(), { weekday: 'short', day: 'numeric', month: 'short' }).replace(/^(\w+) /, '$1, ')}${S.time ? `, ${t12(S.time)}` : ''}` : '');

  // National ID per delivery country (label, digits)
  const NID = { QA: ['Qatar ID (QID)', 11], AE: ['Emirates ID', 15], SA: ['National ID / Iqama number', 10], KW: ['Civil ID', 12], BH: ['CPR number', 9], OM: ['Civil ID / Resident card number', 8] };
  // ---------- Arabic display helpers ----------
  const isAr = () => document.documentElement.lang === 'ar';
  const AR_N = {"Al Daayen":"الضعاين", "Al Shamal":"الشمال", "Al Shahaniya":"الشحانية", "Al Khor":"الخور", "Umm Salal":"أم صلال", "Al Rayyan":"الريان", "Al Wakrah":"الوكرة", "Doha":"الدوحة", "Qatar":"قطر", "Lusail":"لوسيل", "Aramex Al Rayyan Station":"محطة أرامكس الريان", "Al Rayyan Road, Muaither":"طريق الريان، معيذر", "Aramex Service Point Al Wukair":"نقطة خدمة أرامكس الوكير", "Al Wukair":"الوكير", "Al Wukair Main Street":"شارع الوكير الرئيسي", "Aramex Service Point Lusail Boulevard":"نقطة خدمة أرامكس بوليفارد لوسيل", "Lusail Boulevard, Building 18":"بوليفارد لوسيل، المبنى 18", "Aramex Service Point Umm Salal":"نقطة خدمة أرامكس أم صلال", "Umm Salal Mohammed":"أم صلال محمد", "Umm Salal Main Road":"طريق أم صلال الرئيسي", "Aramex Service Point Al Khor":"نقطة خدمة أرامكس الخور", "Al Khor Coastal Road":"طريق الخور الساحلي", "Aramex Service Point Madinat Al Shamal":"نقطة خدمة أرامكس مدينة الشمال", "Madinat Al Shamal":"مدينة الشمال", "Al Shamal Road":"طريق الشمال", "Aramex Service Point Al Shahaniya":"نقطة خدمة أرامكس الشحانية", "Dukhan Road":"طريق دخان", "Sat–Thu · 9:00–20:00":"السبت–الخميس · 9:00–20:00","Aramex Service Point Al Sadd":"نقطة خدمة أرامكس السد", "Aramex Service Point The Pearl":"نقطة خدمة أرامكس اللؤلؤة", "Aramex Service Point Al Gharrafa":"نقطة خدمة أرامكس الغرافة", "Aramex Service Point Dubai Marina":"نقطة خدمة أرامكس دبي مارينا", "Aramex Service Point Deira":"نقطة خدمة أرامكس ديرة", "Aramex Service Point Al Wahda":"نقطة خدمة أرامكس الوحدة", "Aramex Service Point Olaya":"نقطة خدمة أرامكس العليا", "Aramex Service Point Al Rawdah":"نقطة خدمة أرامكس الروضة", "Aramex Service Point Salmiya":"نقطة خدمة أرامكس السالمية", "Aramex Service Point Seef":"نقطة خدمة أرامكس السيف", "Aramex Service Point Al Khuwair":"نقطة خدمة أرامكس الخوير", "Al Sadd Street, near Royal Plaza":"شارع السد، بالقرب من رويال بلازا", "Porto Arabia, Tower 12":"بورتو أرابيا، البرج 12", "Al Gharrafa Street":"شارع الغرافة", "Marina Walk, Building 4":"ممشى المارينا، المبنى 4", "Al Rigga Road":"شارع الرقة", "Hazza Bin Zayed Street":"شارع هزاع بن زايد", "Olaya Street":"شارع العليا", "Prince Sultan Road":"طريق الأمير سلطان", "Salem Al Mubarak Street":"شارع سالم المبارك", "Seef District, Road 2825":"منطقة السيف، طريق 2825", "18th November Street":"شارع 18 نوفمبر", "Daily · 9:00–22:00":"يومياً · 9:00–22:00", "Daily · 10:00–22:00":"يومياً · 10:00–22:00", "Sat–Thu · 10:00–22:00":"السبت–الخميس · 10:00–22:00", "Sat–Thu · 9:00–23:00":"السبت–الخميس · 9:00–23:00", "Sun–Thu · 9:00–21:00":"الأحد–الخميس · 9:00–21:00", "Sat–Thu · 9:00–21:00":"السبت–الخميس · 9:00–21:00", "Manama":"المنامة", "Hawalli":"حولي", "Al Rayyan":"الريان","Qatar": "قطر", "United Arab Emirates": "الإمارات العربية المتحدة", "Saudi Arabia": "السعودية", "Kuwait": "الكويت", "Bahrain": "البحرين", "Oman": "عُمان", "Aramex Doha Hub": "مركز أرامكس الدوحة", "Aramex Lusail Station": "محطة أرامكس لوسيل", "Aramex Al Wakrah Point": "نقطة أرامكس الوكرة", "Aramex Dubai Hub": "مركز أرامكس دبي", "Aramex Abu Dhabi Station": "محطة أرامكس أبوظبي", "Aramex Sharjah Point": "نقطة أرامكس الشارقة", "Aramex Riyadh Hub": "مركز أرامكس الرياض", "Aramex Jeddah Station": "محطة أرامكس جدة", "Aramex Dammam Point": "نقطة أرامكس الدمام", "Aramex Kuwait Hub": "مركز أرامكس الكويت", "Aramex Bahrain Hub": "مركز أرامكس البحرين", "Aramex Muscat Hub": "مركز أرامكس مسقط", "Doha": "الدوحة", "Lusail": "لوسيل", "Al Wakrah": "الوكرة", "Al Rayyan": "الريان", "Umm Salal": "أم صلال", "Al Khor": "الخور", "Dubai": "دبي", "Abu Dhabi": "أبوظبي", "Sharjah": "الشارقة", "Ajman": "عجمان", "Ras Al Khaimah": "رأس الخيمة", "Al Ain": "العين", "Riyadh": "الرياض", "Jeddah": "جدة", "Dammam": "الدمام", "Khobar": "الخبر", "Makkah": "مكة المكرمة", "Madinah": "المدينة المنورة", "Kuwait City": "مدينة الكويت", "Hawalli": "حولي", "Farwaniya": "الفروانية", "Ahmadi": "الأحمدي", "Jahra": "الجهراء", "Mubarak Al-Kabeer": "مبارك الكبير", "Manama": "المنامة", "Muharraq": "المحرق", "Riffa": "الرفاع", "Isa Town": "مدينة عيسى", "Hamad Town": "مدينة حمد", "Sitra": "سترة", "Muscat": "مسقط", "Seeb": "السيب", "Bawshar": "بوشر", "Muttrah": "مطرح", "Sohar": "صحار", "Salalah": "صلالة", "Industrial Area, Street 24": "المنطقة الصناعية، شارع 24", "Lusail Marina District": "حي مارينا لوسيل", "Al Wakrah Main Road": "طريق الوكرة الرئيسي", "Al Quoz Industrial Area 3": "القوز الصناعية 3", "Mussafah M-10": "مصفح M-10", "Industrial Area 6": "المنطقة الصناعية 6", "Al Sulay Industrial District": "حي السلي الصناعي", "Al Khumrah": "الخمرة", "2nd Industrial City": "المدينة الصناعية الثانية", "Al Rai Industrial Area": "منطقة الري الصناعية", "Sitra Industrial Area": "منطقة سترة الصناعية", "Ghala Industrial Area": "منطقة غلا الصناعية", "Sat–Thu · 8:00–20:00": "السبت–الخميس · 8:00–20:00", "Sat–Thu · 9:00–21:00": "السبت–الخميس · 9:00–21:00", "Sat–Thu · 9:00–18:00": "السبت–الخميس · 9:00–18:00", "Mon–Sat · 8:00–21:00": "الاثنين–السبت · 8:00–21:00", "Mon–Sat · 8:00–20:00": "الاثنين–السبت · 8:00–20:00", "Mon–Sat · 9:00–19:00": "الاثنين–السبت · 9:00–19:00", "Sat–Thu · 8:00–22:00": "السبت–الخميس · 8:00–22:00", "Sat–Thu · 8:00–19:00": "السبت–الخميس · 8:00–19:00", "Sun–Thu · 8:00–18:00": "الأحد–الخميس · 8:00–18:00"};
  const tr = (s) => (isAr() && AR_N[s]) || s;
  const L = (en, ar) => (isAr() ? ar : en);
  const LOC = () => (isAr() ? 'ar-u-nu-latn' : 'en-GB');
  // ---------- State ----------
  const S = { dest: 'QA', wh: '', del: 'QA', muni: '', delMuni: '', date: '', time: '', id: '', idStatus: null, eta: null, pkgs: 1, loc: '', pin: null, step: 1, extras: {} };

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const dateLong = (s) => fromIso(s).toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' });
  const dateShort = (s) => fromIso(s).toLocaleDateString(LOC(), { weekday: 'short', day: 'numeric', month: 'short' });
  const allPts = (c) => (c ? [...c.wh, ...(c.sp || [])] : []);
  const findWh = () => allPts(C[S.dest]).find((w) => w.id === S.wh);
  const money = (n, cc) => { const c = C[cc]; return `${c.cur} ${n.toFixed(c.dec === 3 ? 3 : 0)}`; };
  const cross = () => S.dest && S.del && S.dest !== S.del;
  const today = new Date(); today.setHours(0, 0, 0, 0);

  // Delivery availability: next 14 days from the first deliverable day, minus the country's off day
  const dates = () => {
    const c = C[S.del || S.dest]; if (!c) return [];
    let start = addDays(today, 1);
    if (S.idStatus === 'transit' && S.eta) start = addDays(S.eta, 1);
    if (cross()) start = addDays(start, 2);
    return Array.from({ length: 14 }, (_, i) => { const d = addDays(start, i); return { iso: iso(d), d, off: c.off.includes(d.getDay()) }; });
  };
  const fees = () => {
    const cc = S.del || S.dest; const c = C[cc]; if (!c) return null;
    const lines = [['Delivery to your door', c.fee]];
    if (cross()) lines.push([L(`Cross-border from ${tr(C[S.dest].name)}`, `شحن عبر الحدود من ${tr(C[S.dest].name)}`), c.fee * 2]);
    return { cc, lines, total: lines.reduce((a, l) => a + l[1], 0) };
  };

  // ---------- Select helpers ----------
  const fill = (sel, items, ph, val) => {
    const at = (o) => `${o.sub ? ` data-sub="${o.sub}"` : ''}${o.code ? ` data-code="${o.code}"` : ''}${o.kind ? ` data-kind="${o.kind}"` : ''}${o.grp ? ` data-grp="${o.grp}"` : ''}`;
    sel.innerHTML = `<option value="">${ph}</option>` + items.map((o) => `<option value="${o.v}"${o.dis ? ' disabled' : ''}${at(o)}>${o.t}</option>`).join('');
    sel.value = items.some((o) => o.v === val && !o.dis) ? val : '';
  };
  const muniItems = () => C.QA.munis.map((m) => { const n = allPts(C.QA).filter((w) => w.muni === m).length; return { v: m, t: tr(m), kind: 'muni', sub: L(`${n} pickup point${n > 1 ? 's' : ''}`, `${n} ${n > 1 ? 'نقاط استلام' : 'نقطة استلام'}`) }; });
  const delMuniItems = () => C.QA.munis.map((m) => ({ v: m, t: tr(m), kind: 'muni' }));
  const whItems = () => {
    const c = C.QA; if (!S.muni) return [];
    const it = (w, kind) => ({ v: w.id, t: tr(w.name), sub: `${tr(w.loc)}, ${tr(w.city)} · ${tr(w.hours)}`, kind, grp: kind === 'sp' ? L('Aramex service points', 'نقاط خدمة أرامكس') : L('Aramex warehouses', 'مستودعات أرامكس') });
    const here = (w) => w.muni === S.muni;
    return [...c.wh.filter(here).map((w) => it(w, 'wh')), ...(c.sp || []).filter(here).map((w) => it(w, 'sp'))];
  };

  const bb = { dest: $('#bb-dest'), wh: $('#bb-wh'), del: $('#bb-del') };
  const f = { dest: $('#f-dest'), wh: $('#f-wh'), country: $('#f-country'), city: $('#f-city') };

  // Keep every control in step with the state (bar and form share it)
  const sync = () => {
    const ds = dates();
    if (S.date && !ds.some((d) => d.iso === S.date && !d.off)) S.date = '';
    if (!S.date) S.time = '';

    if (bb.dest) {
      bb.dest.value = S.muni; f.dest.value = S.muni;
      fill(bb.wh, whItems(), S.muni ? 'Choose warehouse or service point' : 'Pick a municipality first', S.wh); bb.wh.disabled = !S.muni;
      fill(f.wh, whItems(), S.muni ? 'Choose warehouse or service point' : 'Pick a municipality first', S.wh); f.wh.disabled = !S.muni;
      bb.del.value = S.delMuni; if (S.delMuni && f.city.value !== S.delMuni) f.city.value = S.delMuni;
      renderWhen();
    }
    Object.values(bb).forEach((el) => { if (el.value) clearErr(el); });
    // warehouse details (name, city, location)
    const w = findWh();
    const info = $('#bb-whinfo');
    if (w) { info.hidden = false; info.innerHTML = `<span class="pin pin--a" aria-hidden="true">A</span><b>${tr(w.name)}</b> · ${tr(w.loc)}, ${tr(w.city)} · ${tr(w.hours)}`; }
    else info.hidden = true;
    const card = $('#f-whcard');
    const locked = !!w && !S.whEdit;
    card.closest('.bk-card').classList.toggle('is-locked', locked);
    if (w) {
      card.hidden = false;
      card.innerHTML = locked
        ? `<div class="whinfo${S.whOpen ? ' is-open' : ''}"><button type="button" class="whinfo__top" id="f-whtoggle" aria-expanded="${!!S.whOpen}" aria-controls="f-whmore">`
          + `<img class="whinfo__flag" src="assets/flags/qa.svg" alt="" width="27" height="18"><span class="whinfo__main"><small>${tr(w.muni)}, ${tr(C.QA.name)}</small><b>${tr(w.name)}</b></span>`
          + `<span class="whinfo__more">${S.whOpen ? L('Hide info', 'إخفاء التفاصيل') : L('Show info', 'عرض التفاصيل')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></span></button>`
          + `<div class="whinfo__body" id="f-whmore"><div class="whinfo__in">`
          + `<div class="whinfo__line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg><div><small>${L('Address', 'العنوان')}</small><span>${tr(w.loc)}, ${tr(w.city)}, ${tr(C[S.dest].name)}</span></div></div>`
          + `<div class="whinfo__line"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><div><small>${L('Opening hours', 'ساعات العمل')}</small><span>${tr(w.hours)}</span></div></div>`
          + `<div class="whinfo__line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/></svg><div><small>${L('What happens next', 'ماذا يحدث بعد ذلك')}</small><span>${L('ShipBee collects your shipment from this pickup point and brings it to your door.', 'يستلم شيب بي شحنتك من نقطة الاستلام هذه ويوصلها إلى بابك.')}</span></div></div>`
          + `<button type="button" class="whinfo__edit" id="f-whedit"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/></svg>${L('Change pickup point', 'تغيير نقطة الاستلام')}</button>`
          + `</div></div></div>`
        : `<b>${tr(w.name)}</b><span>${tr(w.loc)}, ${tr(w.city)}, ${tr(C[S.dest].name)}</span><span class="whcard__h">${tr(w.hours)}</span>`;
      const ed = card.querySelector('#f-whedit');
      if (ed) ed.addEventListener('click', () => { S.whEdit = true; sync(); setTimeout(() => SBSelect.open(f.dest), 60); });
      const tg = card.querySelector('#f-whtoggle');
      if (tg) tg.addEventListener('click', () => { S.whOpen = !S.whOpen; const box = card.querySelector('.whinfo'); box.classList.toggle('is-open', S.whOpen); tg.setAttribute('aria-expanded', S.whOpen); tg.querySelector('.whinfo__more').firstChild.nodeValue = S.whOpen ? L('Hide info', 'إخفاء التفاصيل') : L('Show info', 'عرض التفاصيل'); });
    }
    else card.hidden = true;

    renderAddress(); renderSchedule(); renderSummary();
    window.SBSelect && window.SBSelect.refresh();
    if (S.step === 4) renderReview();
  };

  // ---------- Dynamic address fields (adapt to the delivery country) ----------
  let addrFor = null;
  const renderAddress = () => {
    const cc = S.del; const c = C[cc];
    $('#f-cc').textContent = c ? c.code : '+974';
    const nid = NID[cc] || ['National ID', 0];
    $('#f-nid-lb').textContent = nid[0];
    $('#f-nid').placeholder = nid[1] ? `${nid[1]}-digit number` : 'ID number';
    $('#f-nid-hint').textContent = nid[1] ? `Needed to release your shipment from Aramex.` : '';
    $('#f-phone').placeholder = c ? '0'.repeat(c.phone).replace(/0/g, '5').replace(/(\d{4})(?=\d)/, '$1 ') : '';
    if (addrFor === cc) return; addrFor = cc;
    const city = $('#f-city').value;
    fill(f.city, (c?.cities || []).map((x) => ({ v: x, t: tr(x) })), L('Select municipality', 'اختر البلدية'), S.delMuni || city);
    f.city.disabled = !c;
    const a = c?.addr || C.QA.addr;
    const set = (id, lb, ph) => { const el = $(id); el.closest('.fld').querySelector('.fld__lb').childNodes[0].nodeValue = lb; el.placeholder = ph; };
    $('#f-city').closest('.fld').querySelector('.fld__lb').textContent = a.city;
    set('#f-area', a.area, a.areaPh); set('#f-street', a.street, a.streetPh); set('#f-bldg', a.bldg, a.bldgPh);
    const box = $('#f-extras');
    box.innerHTML = a.extras.map((x) => `<label class="fld"><span class="fld__lb">${x.label}${x.opt ? ' <em>(optional)</em>' : ''}</span><span class="inp"><input data-extra="${x.id}" type="text" placeholder="${x.ph}"${x.opt ? '' : ' required'} value="${(S.extras[x.id] || '').replace(/"/g, '&quot;')}"></span><small class="fld__err" aria-live="polite"></small></label>`).join('');
    box.hidden = !a.extras.length;
    $('#f-addrnote').textContent = c ? a.note : '';
  };
  $('#f-extras').addEventListener('input', (e) => { const k = e.target.dataset.extra; if (k) S.extras[k] = e.target.value; });

  // ---------- Schedule ----------
  const renderSchedule = () => {
    const ds = dates();
    const box = $('#f-dates');
    box.innerHTML = ds.length ? ds.map((d) => {
      const on = d.iso === S.date;
      return `<button type="button" role="radio" aria-checked="${on}" class="date${on ? ' is-on' : ''}" data-date="${d.iso}"${d.off ? ' disabled aria-disabled="true"' : ''}><small>${d.d.toLocaleDateString(LOC(), { weekday: 'short' })}</small><b>${d.d.getDate()}</b><small>${d.off ? 'No delivery' : d.d.toLocaleDateString(LOC(), { month: 'short' })}</small></button>`;
    }).join('') : '<p class="empty">Choose your Aramex pickup point first.</p>';
    $('#f-times').innerHTML = S.date ? TIMES.map((t) => `<button type="button" role="radio" aria-checked="${t === S.time}" class="tchip${t === S.time ? ' is-on' : ''}" data-time="${t}">${t12(t)}</button>`).join('')
      : '<p class="empty">Pick a date first, then choose any time that suits you.</p>';
    const c = C[S.del || S.dest];
    let note = c ? L(`Only dates ShipBee can cover in ${tr(c.name)} are shown. Choose any time between 08:00 AM and 10:00 PM.`, `تظهر فقط التواريخ التي يغطيها شيب بي في ${tr(c.name)}. اختر أي وقت بين 08:00 ص و10:00 م.`) : '';
    if (S.idStatus === 'transit' && S.eta) note += L(` Your shipment reaches the warehouse on ${dateLong(iso(S.eta))}, so delivery starts the day after.`, ` تصل شحنتك إلى المستودع في ${dateLong(iso(S.eta))}، لذا يبدأ التوصيل في اليوم التالي.`);
    if (cross()) note += L(' Cross-border deliveries need 2 extra days.', ' التوصيل عبر الحدود يحتاج يومين إضافيين.');
    $('#f-covnote').textContent = note;
  };
  $('#f-dates').addEventListener('click', (e) => { const b = e.target.closest('[data-date]'); if (!b || b.disabled) return; S.date = b.dataset.date; clearErr($('#f-dates-err')); sync(); $(`[data-date="${S.date}"]`)?.focus(); });
  $('#f-times').addEventListener('click', (e) => { const b = e.target.closest('[data-time]'); if (!b) return; S.time = b.dataset.time; clearErr($('#f-times-err')); sync(); $(`#f-times [data-time="${S.time}"]`)?.focus(); });

  // ---------- Summary sidebar ----------
  const NEXT = { 1: 'Continue to address', 2: 'Continue to schedule', 3: 'Review booking', 4: 'Confirm Delivery Booking' };
  const fullAddress = () => {
    const v = (id) => $(id).value.trim(); const c = C[S.del]; if (!c) return '';
    const a = c.addr;
    const ex = a.extras.filter((x) => S.extras[x.id]).map((x) => `${x.label} ${S.extras[x.id]}`);
    return [v('#f-apt'), v('#f-bldg') && `${a.bldg} ${v('#f-bldg')}`, v('#f-street') && `${a.street} ${v('#f-street')}`, ...ex, v('#f-area') && `${a.area} ${v('#f-area')}`, tr($('#f-city').value), tr(c.name)].filter(Boolean).join(', ');
  };
  const renderSummary = () => {
    const w = findWh();
    $('#s-from').textContent = w ? `${tr(w.name)}, ${tr(w.city)}` : 'Not selected yet';
    const addr = fullAddress();
    $('#s-to').textContent = addr && $('#f-street').value.trim() ? addr : (S.loc ? S.loc : S.pin ? L('Current location', 'الموقع الحالي') : S.delMuni ? L(`${tr(S.delMuni)} · add your location`, `${tr(S.delMuni)} · أضف موقعك`) : 'Add your location');
    $('#s-id').textContent = S.id ? S.id.replace(/(\d{4})(?=\d)/g, '$1 ') : '—';
    $('#s-when').textContent = S.date ? whenText() : 'Choose a date & time';
    const fe = fees();
    $('#s-fees').innerHTML = fe ? fe.lines.map(([k, n]) => `<div><dt>${k}</dt><dd>${money(n, fe.cc)}</dd></div>`).join('') : '';
    const tot = fe ? money(fe.total, fe.cc) : '—';
    $('#s-total').textContent = tot; $('#m-total').textContent = tot;
    const lbl = S.step === 5 ? 'Booked' : NEXT[S.step];
    $('#bk-next').textContent = lbl; $('#bk-mnext').textContent = lbl;
    $('#bk-next').hidden = S.step === 5;
    $('.bk__mbar').classList.toggle('is-done', S.step === 5);
  };

  // ---------- Review ----------
  const renderReview = () => {
    const w = findWh(); const fe = fees();
    const name = $('#f-name').value.trim(); const phone = `${C[S.del]?.code || ''} ${$('#f-phone').value.trim()}`;
    const rows = [
      ['Aramex Pickup Point', w ? `${tr(w.name)} — ${tr(w.loc)}, ${tr(w.city)}` : '—', 1],
      ['Shipment ID', `${S.id.replace(/(\d{4})(?=\d)/g, '$1 ')}${$('#f-ref').value.trim() ? ` · Ref ${$('#f-ref').value.trim()}` : ''}`, 1],
      ['Pickup municipality', S.muni ? `${tr(S.muni)}, ${tr(C.QA.name)}` : '—', 1],
      ['Recipient', `${name}<br><span>${phone} · ${$('#f-email').value.trim()}</span><br><span>${(NID[S.del] || ['ID'])[0]}: ${$('#f-nid').value.trim()}</span>`, 2],
      ['Delivery Address', `${fullAddress()}${$('#f-notes').value.trim() ? `<br><span>${$('#f-notes').value.trim()}</span>` : ''}${S.loc || S.pin ? `<br><span>📍 ${[S.loc, S.pin && `${S.pin[0].toFixed(5)}, ${S.pin[1].toFixed(5)}`].filter(Boolean).join(' · ')}</span>` : ''}`, 1],
      ['Delivery Date', S.date ? dateLong(S.date) : '—', 3],
      ['Delivery Time', S.time ? t12(S.time) : '—', 3],
      ['Delivery Fee', fe ? `<strong>${money(fe.total, fe.cc)}</strong>` : '—', 0],
    ];
    const esc = (t) => t; // values are escaped on input below
    $('#f-review tbody').innerHTML = rows.map(([k, v, st]) => `<tr><th scope="row">${k}</th><td>${esc(v)}${st ? ` <button type="button" class="linkbtn linkbtn--sm" data-goto="${st}">Edit</button>` : ''}</td></tr>`).join('');
  };
  $('#f-review').addEventListener('click', (e) => { const b = e.target.closest('[data-goto]'); if (b) go(+b.dataset.goto); });
  // escape anything the visitor types before it is shown in the review table
  $$('#bk-form input[type=text], #bk-form input[type=email], #bk-form input[type=tel], #bk-form textarea').forEach((el) => el.addEventListener('input', () => {
    if (/[<>&]/.test(el.value)) el.value = el.value.replace(/[<>&]/g, '');
  }));

  // ---------- Errors ----------
  const errEl = (el) => el.closest('.fld')?.querySelector('.fld__err');
  const setErr = (el, msg) => { const fld = el.closest('.fld'); fld?.classList.add('is-err'); const e = errEl(el); if (e) e.textContent = msg; el.setAttribute?.('aria-invalid', 'true'); };
  const clearErr = (el) => { if (!el) return; if (el.classList?.contains('fld__err')) { el.textContent = ''; return; }
    const fld = el.closest('.fld'); fld?.classList.remove('is-err'); const e = errEl(el); if (e) e.textContent = ''; el.removeAttribute?.('aria-invalid'); };
  document.addEventListener('input', (e) => { if (e.target.closest('.fld.is-err')) clearErr(e.target); });
  document.addEventListener('change', (e) => { if (e.target.closest('.fld.is-err')) clearErr(e.target); });

  // ---------- Date & time picker (booking bar) ----------
  const whenWrap = $('#bb-when'); const whenBtn = $('#bb-when-btn'); const whenPanel = $('#bb-when-panel');
  const renderWhen = () => {
    const c = C[S.del || S.dest];
    whenBtn.disabled = !c;
    whenWrap.classList.toggle('is-filled', !!(S.date && S.time));
    whenBtn.querySelector('.sbs__val').innerHTML = S.date
      ? `<span class="sbs__txt">${whenText()}${S.time ? '' : ' · <span class="sbs__ph">pick a time</span>'}</span>`
      : `<span class="sbs__txt sbs__ph">${c ? 'Choose date &amp; time' : 'Pick a country first'}</span>`;
    if (whenPanel.hidden) return;
    const ds = dates().filter((d) => !d.off);
    const tmr = iso(addDays(today, 1));
    $('#bb-when-dates').innerHTML = ds.map((d) => `<button type="button" role="option" aria-selected="${d.iso === S.date}" class="wd${d.iso === S.date ? ' is-on' : ''}" data-date="${d.iso}"><b>${d.d.toLocaleDateString(LOC(), { weekday: 'short' })}, ${d.d.getDate()} ${d.d.toLocaleDateString(LOC(), { month: 'short' })}</b>${d.iso === tmr ? '<small>Tomorrow</small>' : ''}</button>`).join('');
    $('#bb-when-times').innerHTML = S.date ? TIMES.map((t) => `<button type="button" role="option" aria-selected="${t === S.time}" class="wt${t === S.time ? ' is-on' : ''}" data-time="${t}">${t12(t)}</button>`).join('')
      : '<p class="wt__empty">Choose a date first</p>';
    $('#bb-when-sum').textContent = S.date ? (S.time ? whenText() : 'Now choose a time') : 'Choose a date';
    $('#bb-when-done').disabled = !(S.date && S.time);
  };
  const whenOpen = () => {
    if (whenBtn.disabled) return;
    whenPanel.hidden = false; whenWrap.classList.add('is-open'); whenBtn.setAttribute('aria-expanded', 'true');
    renderWhen();
    $('#bb-when-dates .is-on')?.scrollIntoView({ block: 'nearest' });
    const tOn = $('#bb-when-times .is-on') || $('#bb-when-times [data-time="10:00"]'); if (tOn) tOn.parentElement.scrollTop = tOn.offsetTop - tOn.parentElement.offsetTop - 2;
    ($('#bb-when-dates .is-on') || $('#bb-when-dates button'))?.focus();
  };
  const whenClose = (refocus) => { whenPanel.hidden = true; whenWrap.classList.remove('is-open'); whenBtn.setAttribute('aria-expanded', 'false'); if (refocus) whenBtn.focus(); };
  whenBtn.addEventListener('click', () => (whenPanel.hidden ? whenOpen() : whenClose()));
  $('#bb-when-dates').addEventListener('click', (e) => { const b = e.target.closest('[data-date]'); if (!b) return; S.date = b.dataset.date; clearErr(whenBtn); sync();
    $(`#bb-when-dates [data-date="${S.date}"]`)?.focus(); const tl = $('#bb-when-times'); const t = $('#bb-when-times .is-on') || $('#bb-when-times [data-time="10:00"]'); if (t) tl.scrollTop = t.offsetTop - tl.offsetTop - 2; });
  $('#bb-when-times').addEventListener('click', (e) => { const b = e.target.closest('[data-time]'); if (!b) return; S.time = b.dataset.time; clearErr(whenBtn); sync(); if (S.date) { whenClose(); nextUp(toSubmit); } });
  $('#bb-when-done').addEventListener('click', () => whenClose(true));
  whenPanel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); whenClose(true); return; }
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const col = e.target.closest('.when__list'); if (!col) return;
    const items = [...col.querySelectorAll('button')]; const i = items.indexOf(e.target);
    const n = items[i + (e.key === 'ArrowDown' ? 1 : -1)]; if (n) { e.preventDefault(); n.focus(); n.scrollIntoView({ block: 'nearest' }); }
  });
  document.addEventListener('mousedown', (e) => { if (!whenPanel.hidden && !whenWrap.contains(e.target)) whenClose(); });

  // ---------- Booking bar ----------
  fill(bb.dest, muniItems(), 'Choose municipality', '');
  fill(bb.del, delMuniItems(), 'Choose municipality', '');
  fill(f.dest, muniItems(), 'Choose municipality', '');
  fill(f.country, [{ v: 'QA', t: tr('Qatar') }], 'Qatar', 'QA');

  const onDest = (v) => { const prev = S.muni; S.muni = v;
    if (prev !== v) { const pts = allPts(C.QA).filter((w) => w.muni === v); S.wh = pts.length === 1 ? pts[0].id : ''; }
    if (!S.delMuni || S.delMuni === prev) S.delMuni = v; sync(); };
  // Guide the visitor: after each choice, open the next field automatically
  const nextUp = (fn) => setTimeout(fn, 140);
  const toSubmit = () => { const b = $('#bbar-form button[type=submit]'); b.focus(); b.classList.remove('is-ready'); void b.offsetWidth; b.classList.add('is-ready'); };
  // after the warehouse, always ask where to deliver next (even when a country is pre-filled)
  const afterBarWh = () => nextUp(() => SBSelect.open(bb.del));
  bb.dest.addEventListener('change', () => { onDest(bb.dest.value); if (!S.muni) return; nextUp(() => (S.wh ? afterBarWh() : SBSelect.open(bb.wh))); });
  f.dest.addEventListener('change', () => { onDest(f.dest.value); if (S.muni && !S.wh) nextUp(() => SBSelect.open(f.wh)); else if (S.wh) nextUp(() => $('#f-id').focus()); });
  bb.wh.addEventListener('change', () => { S.wh = bb.wh.value; sync(); if (S.wh) afterBarWh(); });
  f.wh.addEventListener('change', () => { S.wh = f.wh.value; S.whEdit = false; sync(); if (S.wh) nextUp(() => $('#f-id').focus()); });
  bb.del.addEventListener('change', () => { S.delMuni = bb.del.value; sync(); if (S.delMuni) nextUp(() => (S.date && S.time ? toSubmit() : whenOpen())); });
  f.country.addEventListener('change', () => { S.del = f.country.value; sync(); if (S.del) nextUp(() => SBSelect.open(f.city)); });
  f.city.addEventListener('change', () => { S.delMuni = f.city.value; bb.del.value = S.delMuni; renderSummary(); if (f.city.value) nextUp(() => $('#f-area').focus()); });

  $('#bbar-form').addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    [['dest', 'Select the municipality your shipment is in'], ['wh', 'Select an Aramex warehouse or service point'], ['del', 'Select where we deliver']].forEach(([k, m]) => {
      const el = bb[k]; if (!el.value) { setErr(el, m); first = first || el; } else clearErr(el);
    });
    if (!first && (!S.date || !S.time)) { setErr(whenBtn, S.date ? 'Choose a delivery time' : 'Choose a delivery date and time'); first = whenBtn; }
    if (first) { first.disabled ? (bb.dest.value ? bb.wh : bb.dest).focus() : first.focus(); return; }
    open(1);
  });

  // ---------- Shipment ID validation (Aramex lookup stand-in) ----------
  const idInput = $('#f-id'); const stat = $('#f-idstat');
  let checking = null;
  const checkId = () => new Promise((resolve) => {
    const raw = idInput.value.replace(/\s+/g, '');
    clearErr(idInput);
    if (!raw) { setErr(idInput, 'Enter your Aramex shipment ID or tracking number'); stat.hidden = true; return resolve(false); }
    if (!/^\d{10,12}$/.test(raw)) { S.idStatus = 'bad'; setErr(idInput, 'Aramex shipment IDs are 10–12 digits. Check your arrival notification.'); stat.hidden = true; sync(); return resolve(false); }
    if (!S.wh) { setErr(idInput, 'Select your Aramex warehouse or service point first so we can look it up'); return resolve(false); }
    stat.hidden = false; stat.className = 'idstat is-load'; stat.innerHTML = '<span class="spin"></span>Checking with Aramex…';
    clearTimeout(checking);
    checking = setTimeout(() => {
      S.id = raw; const w = findWh();
      if (raw.endsWith('0')) {
        S.idStatus = 'transit'; S.eta = addDays(today, 3);
        stat.className = 'idstat is-warn';
        stat.innerHTML = L(`<b>On its way to ${tr(w.name)}</b>Expected to arrive ${dateLong(iso(S.eta))}. You can book now; delivery dates start after it arrives.`, `<b>في الطريق إلى ${tr(w.name)}</b>الوصول المتوقع ${dateLong(iso(S.eta))}. يمكنك الحجز الآن؛ تبدأ مواعيد التوصيل بعد وصولها.`);
      } else {
        S.idStatus = 'ok'; S.eta = null;
        stat.className = 'idstat is-ok';
        stat.innerHTML = L(`<b>Arrived at ${tr(w.name)}</b>Ready for collection · shipment verified`, `<b>وصلت إلى ${tr(w.name)}</b>جاهزة للاستلام · تم التحقق من الشحنة`);
      }
      sync(); resolve(true);
    }, 900);
  });
  $('#f-check').addEventListener('click', checkId);
  idInput.addEventListener('input', () => { if (S.idStatus) { S.idStatus = null; S.eta = null; S.id = ''; stat.hidden = true; sync(); } });
  idInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); checkId(); } });

  ['#f-street', '#f-area', '#f-bldg', '#f-apt'].forEach((id) => $(id).addEventListener('input', renderSummary));

  // ---------- Step validation ----------
  const req = (el, msg) => { if (!el.value.trim()) { setErr(el, msg); return false; } clearErr(el); return true; };
  const validate = async (step) => {
    const bad = [];
    const need = (el, msg) => { if (!req(el, msg)) bad.push(el); };
    if (step === 1) {
      need(f.dest, 'Select the country your shipment is in');
      need(f.wh, 'Select an Aramex warehouse or service point');
      if (S.idStatus !== 'ok' && S.idStatus !== 'transit') { const ok = await checkId(); if (!ok) bad.push(idInput); }
    }
    if (step === 2) {
      need($('#f-name'), 'Enter the recipient’s full name');
      const nidEl = $('#f-nid'); const nidD = nidEl.value.replace(/\D/g, ''); const nidR = NID[S.del];
      if (!nidD) { setErr(nidEl, `Enter the recipient’s ${nidR ? nidR[0] : 'national ID'}`); bad.push(nidEl); }
      else if (nidR && nidD.length !== nidR[1]) { setErr(nidEl, `${nidR[0]} should be ${nidR[1]} digits`); bad.push(nidEl); } else clearErr(nidEl);
      const ph = $('#f-phone'); const digits = ph.value.replace(/\D/g, ''); const c = C[S.del];
      if (!digits) { setErr(ph, 'Enter a mobile number'); bad.push(ph); }
      else if (c && digits.length !== c.phone) { setErr(ph, `${tr(c.name)} mobile numbers have ${c.phone} digits`); bad.push(ph); } else clearErr(ph);
      const em = $('#f-email');
      if (!em.value.trim()) { setErr(em, 'Enter an email for your booking confirmation'); bad.push(em); }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())) { setErr(em, 'Enter a valid email address'); bad.push(em); } else clearErr(em);
      need(f.country, 'Select the delivery country');
      need(f.city, 'Select a city');
      const a = C[S.del]?.addr || C.QA.addr;
      need($('#f-area'), `Enter the ${a.area.toLowerCase()}`);
      need($('#f-street'), `Enter the ${a.street.toLowerCase()}`);
      need($('#f-bldg'), `Enter the ${a.bldg.toLowerCase()}`);
      $$('#f-extras input[required]').forEach((el) => need(el, `Enter the ${el.closest('.fld').querySelector('.fld__lb').textContent.toLowerCase()}`));
    }
    if (step === 3) {
      if (!S.date) { $('#f-dates-err').textContent = 'Pick a delivery date'; bad.push($('#f-dates')); }
      if (!S.time) { $('#f-times-err').textContent = S.date ? 'Pick a delivery time' : 'Pick a date first, then a time'; bad.push($('#f-times')); }
    }
    if (step === 4) {
      if (!$('#f-terms').checked) { $('#f-terms-err').textContent = 'Please confirm the details to book'; bad.push($('#f-terms')); }
    }
    if (bad.length) { const el = bad[0]; (el.matches('.dates, .times') ? el.querySelector('button:not([disabled])') || el : el).focus({ preventScroll: false }); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    return !bad.length;
  };
  $('#f-terms').addEventListener('change', () => { $('#f-terms-err').textContent = ''; });

  // ---------- Navigation ----------
  const HEAD = {
    1: ["Let's Find Your Shipment", 'Enter your shipment details so we can arrange your delivery.'],
    2: ['Where Would You Like to Receive Your Shipment?', 'Add the recipient and the full delivery address.'],
    3: ['Choose Your Delivery Time', 'Pick a date, then any time that works for you.'],
    4: ['Everything Looks Good?', 'Check your booking details, then confirm.'],
    5: ['Your Delivery Is Booked', 'We’ve sent the confirmation to your email.'],
  };
  const bk = $('#booking'); let maxStep = 1; let lastFocus = null;
  const go = (n, focus = true) => {
    S.step = n; maxStep = Math.max(maxStep, n);
    $$('.bk__pane').forEach((p) => { p.hidden = +p.dataset.pane !== n; });
    $('#bk-title').textContent = HEAD[n][0]; $('#bk-sub').textContent = HEAD[n][1];
    $$('.bk__steps li').forEach((li) => { const s = +li.dataset.s; li.classList.toggle('is-on', s === n); li.classList.toggle('is-done', s < n || n === 5);
      const b = li.querySelector('button'); b.disabled = n === 5 || s > maxStep; s === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    $('[data-back]').hidden = n === 1 || n === 5;
    bk.classList.toggle('is-done', n === 5);
    sync();
    bk.scrollTo({ top: 0, behavior: 'smooth' });
    if (focus) $('#bk-title').focus({ preventScroll: true });
  };
  const next = async () => {
    if (S.step === 5) return;
    if (!(await validate(S.step))) return;
    if (S.step === 4) return confirmBooking();
    go(S.step + 1);
  };
  const confirmBooking = () => {
    const ref = `SB-${S.del}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    $('#f-bref').textContent = ref;
    const w = findWh();
    $('#f-donetx').innerHTML = L(`ShipBee will collect your shipment from <b>${tr(w.name)}</b> and deliver it on <b>${dateLong(S.date)}</b> at <b>${t12(S.time)}</b>. A confirmation with this reference is on its way to <b>${$('#f-email').value.trim()}</b>.`, `سيستلم شيب بي شحنتك من <b>${tr(w.name)}</b> ويوصلها في <b>${dateLong(S.date)}</b> الساعة <b>${t12(S.time)}</b>. تم إرسال تأكيد برقم الحجز إلى <b>${$('#f-email').value.trim()}</b>.`);
    $('#f-trackmsg').hidden = true;
    go(5);
  };
  $('#f-track').addEventListener('click', () => { const m = $('#f-trackmsg'); m.hidden = false;
    m.innerHTML = `<span class="tl"><i class="is-on"></i>Booked</span><span class="tl"><i></i>Collected from Aramex</span><span class="tl"><i></i>Out for delivery</span><span class="tl"><i></i>Delivered</span>`; });
  $('#bk-next').addEventListener('click', next);
  $('#bk-mnext').addEventListener('click', next);
  $('[data-back]').addEventListener('click', () => go(Math.max(1, S.step - 1)));
  $$('.bk__steps button').forEach((b) => b.addEventListener('click', () => { const s = +b.closest('li').dataset.s; if (s <= maxStep) go(s); }));
  $('#bk-form').addEventListener('submit', (e) => { e.preventDefault(); next(); });

  const open = (step = 1) => {
    S.whEdit = false; S.whOpen = false;
    document.querySelectorAll('.bbar .sbs__panel').forEach((p) => { if (!p.hidden) { p.hidden = true; p.closest('.sbs').classList.remove('is-open'); } });
    lastFocus = document.activeElement;
    bk.hidden = false; document.documentElement.classList.add('bk-open');
    requestAnimationFrame(() => bk.classList.add('is-open'));
    if (S.step === 5) { // start a fresh booking after a finished one
      maxStep = 1; S.idStatus = null; S.id = ''; idInput.value = ''; stat.hidden = true; $('#f-terms').checked = false;
    }
    go(step);
  };
  const close = () => {
    bk.classList.remove('is-open'); document.documentElement.classList.remove('bk-open');
    setTimeout(() => { bk.hidden = true; }, 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-open-booking]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(1); }));
  $$('[data-close-booking]').forEach((b) => b.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (bk.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // keep focus inside the booking view
      const items = $$('button:not([disabled]):not([hidden]), input:not([disabled]), select:not([disabled]), textarea, a[href], [tabindex="0"]', bk).filter((el) => el.offsetParent !== null);
      if (!items.length) return; const a = items[0], z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  // "Get My Shipment": glide to the booking bar and start with the first field
  $$('[data-to-bar]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    const card = $('#bbar-form');
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash');
    setTimeout(() => { if (!S.dest) SBSelect.open(bb.dest); else bb.dest.focus(); }, 650);
  }));
  // "Add description" reveals the optional description box
  const addDesc = $('#f-adddesc');
  if (addDesc) addDesc.addEventListener('click', () => { $('#f-descfld').hidden = false; addDesc.hidden = true; addDesc.setAttribute('aria-expanded', 'true'); $('#f-desc').focus(); });
  window.ShipBeeBooking = { open, state: S, refresh: () => { addrFor = '__'; fill(bb.dest, muniItems(), L('Choose municipality', 'اختر البلدية'), S.muni); fill(f.dest, muniItems(), L('Choose municipality', 'اختر البلدية'), S.muni); fill(bb.del, delMuniItems(), L('Choose municipality', 'اختر البلدية'), S.delMuni); sync(); } };
  sync();
})();
