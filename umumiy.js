// Papa Karlo Mini App — umumiy qism: API, holat, tepa panel (menyu hamma joyda tepada), sahifalar almashinuvi.
// Server faqat umumiy shakldagi JSON beradi — bu fayl jadvallar haqida hech narsa bilmaydi.
(function () {
  const TG0 = window.Telegram && window.Telegram.WebApp;
  const TG = TG0 && TG0.initData ? TG0 : null;          // Telegram ichida ochilgan bo'lsa
  const ALOHIDA = !TG;                                   // aks holda — alohida ilova (Safari / rabochiy stol)
  const TOKEN = 'pk_token';
  const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const OYLAR = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const KUNLAR = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  const SAHIFALAR = [
    { id: 'bosh', nom: 'Bosh' }, { id: 'marketing', nom: 'Marketing' }, { id: 'kontent', nom: 'Kontent' },
    { id: 'vazifalar', nom: 'Vazifalar' }, { id: 'tahlil', nom: 'Tahlil' }, { id: 'hisobot', nom: 'Hisobot' }
  ];
  const holat = { loyiha: localStorage.getItem('pk_loyiha') || 'hammasi', davr: 'bugun', foydalanuvchi: null, oxirgi: null };

  const NOMLAR = { jis: 'JIS', nurli3d: 'Nurli3d' };
  const nom = l => NOMLAR[l] || l;
  const e = s => String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const qisqa = n => { n = n || 0; return n >= 1e9 ? (Math.round(n / 1e7) / 100 + ' mlrd').replace('.', ',') : n >= 1e6 ? (Math.round(n / 1e5) / 10 + ' mln').replace('.', ',') : n >= 1e3 ? Math.round(n / 1e3) + ' ming' : String(Math.round(n)); };
  const farq = (ozg, teskari) => {
    if (ozg === null || ozg === undefined) return { t: '', k: '' };
    const yaxshi = teskari ? ozg < 0 : ozg > 0;
    return { t: (ozg > 0 ? '▲ ' : ozg < 0 ? '▼ ' : '') + Math.abs(ozg) + '%', k: ozg === 0 ? '' : yaxshi ? 'yuq' : 'past' };
  };

  async function api(a, qosh) {
    const S = window.PK_SOZLAMA || {};
    const q = new URLSearchParams(Object.assign({ a: a, p: holat.loyiha, d: holat.davr }, qosh || {}));
    const kalit = new URLSearchParams(location.search).get('kalit') || sessionStorage.getItem('pk_kalit');
    if (kalit) { sessionStorage.setItem('pk_kalit', kalit); q.set('kalit', kalit); }
    if (TG && TG.initData) q.set('init', TG.initData);
    else if (localStorage.getItem(TOKEN)) q.set('t', localStorage.getItem(TOKEN));
    const r = await fetch(S.API_URL + '?' + q.toString(), { redirect: 'follow' });
    if (!r.ok) throw new Error('Server javob bermadi (' + r.status + ')');
    return r.json();
  }

  function salom() {
    const h = new Date().getHours();
    return h < 5 ? 'Xayrli tun' : h < 11 ? 'Xayrli tong' : h < 17 ? 'Xayrli kun' : 'Xayrli kech';
  }

  function tepa(sahifa, d) {
    const f = holat.foydalanuvchi || {};
    const ruxsat = f.loyihalar || ['5skills', 'jis'];
    const loyihalar = (ruxsat.length > 1 ? [{ id: 'hammasi', nom: 'Hammasi' }] : []).concat(ruxsat.map(l => ({ id: l, nom: nom(l) })));
    const bugun = new Date();
    const ism = (f.ism || '').replace(/\s*\(.*\)$/, '').split(' ')[0];
    const katta = sahifa === 'bosh';
    let izoh = '';
    if (katta && d) {
      const q = (d.diqqat || []).length, v = (d.vazifalar || []).length;
      izoh = q || v ? 'Sizni ' + [q ? q + ' ta muammo' : '', v ? v + ' ta vazifa' : ''].filter(Boolean).join(' va ') + ' kutmoqda' : 'Hammasi joyida';
    }
    document.getElementById('tepa').innerHTML =
      '<button class="soz-tugma' + (katta ? ' katta' : '') + '" data-soz aria-label="Sozlamalar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
      '<div class="salom">' +
        (katta ? '<div class="matnlar"><div class="sana">' + KUNLAR[bugun.getDay()] + ', ' + bugun.getDate() + '-' + OYLAR[bugun.getMonth()] + '</div>' +
          '<h1>' + salom() + (ism ? ', ' + e(ism) : '') + '</h1><div class="izoh">' + e(izoh) + '</div></div>'
          : '<button class="personaj" data-chat style="width:48px;height:48px" aria-label="Papa Karlo bilan suhbat">' + window.PK_PERSONAJ + '</button><div style="font-size:18px;font-weight:800;flex-grow:1">Papa Karlo</div>') +
        (katta ? '<button class="personaj katta" data-chat style="width:112px;height:112px" aria-label="Papa Karlo bilan suhbat">' + window.PK_PERSONAJ + '</button>' : '') +
      '</div>' +
      '<div class="qator"><div class="chiplar">' + loyihalar.map(l => '<button class="chip' + (holat.loyiha === l.id ? ' on' : '') + '" data-loyiha="' + l.id + '">' + e(l.nom) + '</button>').join('') + '</div>' +
        (katta ? '<button class="audio" disabled title="2-bosqichda"><span class="play"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg></span><span><b>Kunlik audio brifing</b><small>tez orada</small></span></button>' : '') +
      '</div>' +
      '<nav class="menyu" aria-label="Bo\'limlar">' + SAHIFALAR.concat(f.rol === 'egasi' ? [{ id: 'xodimlar', nom: 'Xodimlar' }] : []).map(s => '<a href="#' + s.id + '" class="' + (s.id === sahifa ? 'on' : '') + (s.keyin ? ' keyin' : '') + '"' + (s.id === sahifa ? ' aria-current="page"' : '') + (s.keyin ? ' aria-disabled="true" title="Keyingi bosqichda"' : '') + '>' + s.nom + '</a>').join('') + '</nav>';
    document.querySelectorAll('[data-loyiha]').forEach(b => b.onclick = () => { holat.loyiha = b.dataset.loyiha; localStorage.setItem('pk_loyiha', holat.loyiha); yukla(); });
    document.querySelectorAll('#tepa [data-chat]').forEach(b => b.onclick = () => { location.hash = '#chat'; });
    const st = document.querySelector('#tepa [data-soz]'); if (st) st.onclick = () => PK.sozlamaOch && PK.sozlamaOch();
    if (katta) stolTugmasi();
    if (TG && TG.BackButton) { try { sahifa === 'chat' ? TG.BackButton.show() : TG.BackButton.hide(); } catch (x) { } }
  }

  // 📲 Rabochiy stolga qo'shish — Telegram 8.0+ (addToHomeScreen). Qo'llamasa yoki allaqachon qo'shilgan bo'lsa, tugma chiqmaydi.
  // Telegram buni qo'llamasa — Safari'da ochiladi, u yerda "Add to Home Screen" (alohida ilova, 76_Qurilma.gs bilan kirish)
  function stolTugmasi() {
    if (!TG) return;
    const ozi = typeof TG.addToHomeScreen === 'function' && TG.isVersionAtLeast && TG.isVersionAtLeast('8.0');
    const qoy = () => {
      if (document.getElementById('stolTugma')) return;
      const q = document.querySelector('#tepa .qator');
      if (!q) return;
      q.insertAdjacentHTML('afterend', '<button class="knopka" id="stolTugma" style="margin-top:4px">📲 Rabochiy stolga qo\'shish</button>');
      document.getElementById('stolTugma').onclick = () => {
        if (ozi) { try { TG.addToHomeScreen(); return; } catch (x) { } }
        try { TG.openLink(location.origin + location.pathname + '?stol=1'); } catch (x) { }
      };
    };
    if (!ozi) return qoy();
    try {
      TG.checkHomeScreenStatus(s => { if (s === 'missed' || s === 'unknown') qoy(); });
    } catch (x) { qoy(); }
  }
  if (TG && TG.onEvent) {
    try {
      TG.onEvent('homeScreenAdded', () => { const t = document.getElementById('stolTugma'); if (t) t.remove(); });
    } catch (x) { }
  }

  // Telegram'siz kirish: bot orqali bir martalik havola → shaxsiy kalit (30 kun)
  async function telegramOrqaliKirish(t, x) {
    t.disabled = true; t.textContent = 'Havola tayyorlanmoqda…';
    try {
      const q = /iphone/i.test(navigator.userAgent) ? 'iPhone' : /ipad/i.test(navigator.userAgent) ? 'iPad' : /android/i.test(navigator.userAgent) ? 'Android' : /mac/i.test(navigator.userAgent) ? 'Mac' : 'Kompyuter';
      const k = await api('kirish_kod', { q: q });
      if (!k.ok) throw new Error(k.xato || 'Xato');
      x.innerHTML = 'Telegram ochiladi. Papa Karlo botida <b>Start</b> ni bosing, keyin shu yerga qayting.<br><a href="' + e(k.havola) + '">Telegram ochilmasa, shu yerni bosing</a>';
      t.textContent = 'Tasdiq kutilmoqda…';
      location.href = k.havola;
      const tugash = Date.now() + k.muddat * 1000;
      while (Date.now() < tugash) {
        await new Promise(r => setTimeout(r, 2500));
        let h = null;
        try { h = await api('kirish_holat', { k: k.kod }); } catch (err) { continue; }
        if (h.holat === 'tayyor') { localStorage.setItem(TOKEN, h.token); location.hash = '#bosh'; location.reload(); return; }
        if (h.holat === 'eskirgan') break;
      }
      throw new Error('Vaqt tugadi, qayta urinib ko\'ring');
    } catch (err) {
      t.disabled = false; t.textContent = 'Telegram orqali kirish';
      x.textContent = err.message;
    }
  }

  async function chiqish() {
    const t = localStorage.getItem(TOKEN);
    localStorage.removeItem(TOKEN);
    try { if (t) await api('chiqish', { t: t }); } catch (x) { }
    Object.keys(localStorage).filter(k => /^pk_kesh_|^pk_chat/.test(k)).forEach(k => localStorage.removeItem(k));
    location.reload();
  }

  function kirishOynasi(r) {
    document.getElementById('tepa').innerHTML = '';
    if (ALOHIDA) {
      if (r.qaytaKirish) localStorage.removeItem(TOKEN);
      document.getElementById('sahifa').innerHTML = '<div class="kirish"><div class="personaj katta" style="width:112px;height:112px">' + window.PK_PERSONAJ + '</div><h2>Papa Karlo</h2>' +
        '<div>' + e(r.qaytaKirish || !localStorage.getItem(TOKEN) ? 'Kirish uchun Telegram\'dagi Papa Karlo boti orqali tasdiqlang.' : r.xato) + '</div>' +
        '<button class="knopka asosiy" id="tgKirish">Telegram orqali kirish</button><div class="kichik" id="tgKirishXabar"></div>' +
        (IOS && !navigator.standalone ? '<div class="bosh-quti" style="text-align:left"><b>📲 Rabochiy stolga qo\'shish:</b><br>1. Pastdagi <b>Ulashish</b> (□↑) tugmasini bosing<br>2. <b>"Add to Home Screen"</b> ni tanlang<br>3. Rabochiy stoldagi Papa Karlo belgisidan oching va o\'sha yerda kiring</div>' : '') +
        '</div>';
      const t = document.getElementById('tgKirish');
      t.onclick = () => telegramOrqaliKirish(t, document.getElementById('tgKirishXabar'));
      return;
    }
    document.getElementById('sahifa').innerHTML = '<div class="kirish"><div style="width:112px;height:112px">' + window.PK_PERSONAJ + '</div><h2>Assalomu alaykum!</h2><div>' + e(r.xato) + '</div>' +
      (r.tgId ? '<div class="kichik">Telegram ID\'ingiz:</div><code>' + e(r.tgId) + '</code>' : '') +
      (r.sorov ? '<button class="knopka asosiy" id="sorovTugma" style="margin-top:12px">Asrordan ruxsat so\'rash</button><div class="kichik" id="sorovXabar"></div>' : '') + '</div>';
    const t = document.getElementById('sorovTugma');
    if (t) t.onclick = async () => {
      t.disabled = true; t.textContent = 'Yuborilmoqda…';
      try { const s = await api('sorov'); document.getElementById('sorovXabar').textContent = s.matn || s.xato || ''; t.textContent = 'Yuborildi'; }
      catch (x) { t.disabled = false; t.textContent = 'Asrordan ruxsat so\'rash'; document.getElementById('sorovXabar').textContent = 'Ulanib bo\'lmadi'; }
    };
  }

  const SAHIFA_KODI = {};
  // ⚡ Tezlik: oxirgi javob telefonda saqlanadi — sahifa darhol chiziladi, keyin serverdan yangilanadi
  const keshKalit = kod => 'pk_kesh_' + kod + '_' + holat.loyiha + '_' + holat.davr;
  function chiz(kod, r, eski) {
    holat.foydalanuvchi = r.foydalanuvchi;
    if (r.foydalanuvchi.til && window.PK_TIL) window.PK_TIL.qoy(r.foydalanuvchi.til);   // boshqa qurilmada o'zgartirilgan bo'lsa
    if (r.foydalanuvchi.loyihalar.length === 1) holat.loyiha = r.foydalanuvchi.loyihalar[0];
    tepa(kod, r);
    document.getElementById('sahifa').innerHTML = SAHIFA_KODI[kod](r) + (r.xatolar && r.xatolar.length ? '<div class="xato" style="margin-top:20px"><b>Ba\'zi manbalar o\'qilmadi:</b><br>' + r.xatolar.map(e).join('<br>') + '</div>' : '') +
      '<div class="kichik" style="margin-top:20px;text-align:center">' + (eski ? '⟳ Yangilanmoqda… (oxirgi: ' + e(r.vaqt) + ')' : 'Yangilangan: ' + e(r.vaqt) + ' · ma\'lumot 15 daqiqada yangilanadi') + '</div>' +
      (ALOHIDA && localStorage.getItem(TOKEN) ? '<div style="text-align:center;margin-top:8px"><button class="knopka" id="chiqishTugma" style="padding:0 14px">Bu qurilmadan chiqish</button></div>' : '');
    const ch = document.getElementById('chiqishTugma');
    if (ch) ch.onclick = () => { if (confirm('Bu qurilmadan chiqasizmi?')) chiqish(); };
    document.querySelectorAll('[data-davr]').forEach(b => b.onclick = () => { holat.davr = b.dataset.davr; yukla(); });
    if (window.PK['ulash_' + kod]) window.PK['ulash_' + kod](r);
  }
  let navbat = 0;
  async function yukla() {
    const sahifa = (location.hash || '#bosh').slice(1);
    if (sahifa === 'chat' && window.PK.chat) { ++navbat; tepa('chat', null); return window.PK.chat.och(); }
    const kod = SAHIFA_KODI[sahifa] ? sahifa : 'bosh';
    const men = ++navbat;
    const el = document.getElementById('sahifa');
    let eski = null;
    try { eski = JSON.parse(localStorage.getItem(keshKalit(kod)) || 'null'); } catch (x) { }
    if (eski && eski.ok) chiz(kod, eski, true);
    else { tepa(kod, null); el.innerHTML = '<div class="yuklanmoqda">Yuklanmoqda…</div>'; }
    try {
      const r = await api(kod);
      if (men !== navbat) return;                       // foydalanuvchi boshqa sahifaga o'tib ketgan
      if (!r.ok) {
        localStorage.removeItem(keshKalit(kod));
        if (r.tgId || /telegram|ruxsat|imzo/i.test(r.xato || '')) return kirishOynasi(r);
        el.innerHTML = '<div class="xato">' + e(r.xato) + '</div>'; return;
      }
      try { localStorage.setItem(keshKalit(kod), JSON.stringify(r)); } catch (x) { }
      chiz(kod, r, false);
    } catch (err) {
      if (men !== navbat) return;
      if (eski && eski.ok) { const k = document.querySelector('#sahifa > .kichik:last-child'); if (k) k.textContent = 'Internet yo\'q — oxirgi saqlangan ma\'lumot (' + eski.vaqt + ')'; return; }
      el.innerHTML = '<div class="xato">Ulanib bo\'lmadi: ' + e(err.message) + '</div>';
    }
  }

  function davrTugmalari() {
    return '<div class="davrlar">' + [['bugun', 'Bugun'], ['kecha', 'Kecha'], ['hafta', 'Hafta'], ['oy', 'Oy']]
      .map(d => '<button data-davr="' + d[0] + '" class="' + (holat.davr === d[0] ? 'on' : '') + '">' + d[1] + '</button>').join('') + '</div>';
  }

  window.PK = {
    e, fmt, qisqa, farq, holat, nom, davrTugmalari, api, kirishOynasi, yangila: () => yukla(),
    tilQoy: t => window.PK_TIL && window.PK_TIL.qoy(t), t: s => window.PK_TIL ? window.PK_TIL.t(s) : s,
    sahifa(id, fn) { SAHIFA_KODI[id] = fn; },
    boshla() {
      if (ALOHIDA) document.body.classList.add('alohida');
      if (TG) {
        TG.ready(); TG.expand();
        try { TG.setHeaderColor('#141823'); TG.setBackgroundColor('#F4F2ED'); } catch (x) { }
        try { TG.BackButton.onClick(() => { location.hash = '#bosh'; }); } catch (x) { }
      }
      window.addEventListener('hashchange', yukla);
      yukla();
    }
  };
})();
