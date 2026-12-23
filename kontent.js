// KONTENT sahifasi: haftalik reja, ssenariylar va tasdiq. Papa Karlo yozadi, Asror tasdiqlaydi; hech narsa o'zi e'lon qilinmaydi.
PK.sahifa('kontent', function (d) {
  const { e, holat } = PK;
  const OY = ['yan', 'fev', 'mar', 'apr', 'may', 'iyun', 'iyul', 'avg', 'sen', 'okt', 'noy', 'dek'];
  const KUN = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
  const TUR = { reels: 'Reels', post: 'Post', stories: 'Stories' };
  const sanaNom = s => { const t = new Date(s + 'T12:00:00'); return isNaN(t) ? e(s) : KUN[t.getDay()] + ', ' + t.getDate() + '-' + OY[t.getMonth()]; };
  const ruxsat = (holat.foydalanuvchi && holat.foydalanuvchi.loyihalar) || [];
  const rejaLoy = holat.loyiha === 'hammasi' ? ruxsat : [holat.loyiha];
  const L = d.elementlar || [];
  const kutmoqda = L.filter(x => x.holat === 'ssenariy').length;

  const ssenariy = (x) => {
    const s = x.ssenariy;
    if (!s) return '';
    return '<div class="ssenariy" id="ss-' + e(x.id) + '"' + (x.holat === 'ssenariy' ? '' : ' hidden') + '>' +
      '<div class="ss-hook"><span class="kichik">Boshlanishi (hook)</span><b>' + e(s.hook) + '</b><span class="kichik">' + e(s.davomiylik) + '</span></div>' +
      '<ol class="qismlar">' + (s.qismlar || []).map(q => '<li><b>' + e(q.vaqt) + '</b><div>' + e(q.korinish) + '</div>' +
        (q.ovoz ? '<div class="ovoz">🎤 ' + e(q.ovoz) + '</div>' : '') + (q.yozuv ? '<div class="yozuv">Yozuv: ' + e(q.yozuv) + '</div>' : '') + '</li>').join('') + '</ol>' +
      '<div class="ss-blok"><div class="sar"><span class="kichik">Post matni</span><button class="nusxa" data-nusxa="' + e(x.id) + '">Nusxa olish</button></div><div class="post-matn" id="pm-' + e(x.id) + '">' + e(s.post_matni).replace(/\n/g, '<br>') + (s.heshteglar && s.heshteglar.length ? '<br><br>' + e(s.heshteglar.join(' ')) : '') + '</div></div>' +
      '<div class="ss-blok"><span class="kichik">Suratga olish / dizayn uchun brif</span><div>' + e(s.brif).replace(/\n/g, '<br>') + '</div></div>' +
      (s.eslatma ? '<div class="ss-eslatma">⚠ ' + e(s.eslatma) + '</div>' : '') +
      '</div>';
  };

  const tugmalar = (x) => {
    if (!d.egasi) return x.ssenariy ? '<button class="knopka" data-korish="' + e(x.id) + '">Ssenariyni ko\'rish</button>' : '';
    const id = e(x.id);
    if (x.holat === 'reja') return '<button class="knopka asosiy" data-yoz="' + id + '">Ssenariy yozish</button><button class="knopka" data-holat="rad" data-id="' + id + '">Kerak emas</button>';
    const anim = x.usul !== 'animatsiya' && x.tur !== 'post' ? '<button class="knopka" data-anim="' + id + '">🎬 Animatsiya qilsin</button>' : '';
    if (x.holat === 'ssenariy') return '<button class="knopka yashil" data-holat="tasdiq" data-id="' + id + '">✅ Tasdiqlash</button><button class="knopka" data-qayta="' + id + '">Qayta yozish</button><button class="knopka" data-holat="rad" data-id="' + id + '">Rad etish</button>' + anim;
    if (x.holat === 'tasdiq') return '<button class="knopka" data-korish="' + id + '">Ssenariyni ko\'rish</button>' + (x.usul === 'animatsiya' ? (d.videoUlangan ? '<button class="knopka" data-video="' + id + '">Video fayl</button>' : '') : x.kim ? '' : anim);
    if (x.holat === 'elon') return '<button class="knopka" data-korish="' + id + '">Ssenariyni ko\'rish</button>';
    if (x.holat === 'rad') return '<button class="knopka" data-holat="reja" data-id="' + id + '">Qaytarish</button>';
    return '';
  };

  const holatQatori = (x) => {
    const odam = (d.odamlar || []).filter(o => o.tgId === x.kim)[0];
    if (x.holat === 'elon') return '<div class="kichik">' + (/^https:\/\/(www\.)?instagram\.com\//.test(x.havola) ? '<a href="' + e(x.havola) + '" target="_blank" rel="noopener">Instagram\'da ochish</a>' : '') + (x.natija ? ' · ' + e(x.natija.korish) + ' ko\'rish, ' + e(x.natija.yozgan) + ' kishi yozdi' : '') + '</div>';
    if (x.holat !== 'tasdiq' || x.usul !== 'siyomka' || !d.egasi) return '';
    const L = (d.odamlar || []).filter(o => o.loyihalar.indexOf(x.loyiha) !== -1).concat([{ ism: 'O\'zim', tgId: 'men' }]);
    return '<div class="kichik">' + (x.kim ? 'Suratga oladi: <b>' + e(odam ? odam.ism : 'O\'zingiz') + '</b>. O\'zgartirish:' : '<b>Kim suratga oladi?</b>') + '</div>' +
      '<div class="chiplar">' + L.map(o => '<button class="chip-och' + (x.kim === o.tgId ? ' on' : '') + '" data-kim="' + e(x.id) + '" data-k="' + e(o.tgId) + '">' + e(o.ism) + '</button>').join('') + '</div>';
  };

  const karta = (x) => '<div class="k-karta h-' + e(x.holat) + '">' +
    '<div class="k-tepa"><span class="kichik">' + sanaNom(x.sana) + '</span><span class="nishon tur-' + e(x.tur) + '">' + e(TUR[x.tur] || x.tur) + '</span>' + (x.usul === 'animatsiya' ? '<span class="nishon">🎬 Animatsiya</span>' : '') +
      (ruxsat.length > 1 && holat.loyiha === 'hammasi' ? '<span class="nishon">' + e(PK.nom(x.loyiha)) + '</span>' : '') +
      '<span class="holat hl-' + e(x.holat) + '">' + e(x.holatNomi) + '</span></div>' +
    '<div class="k-mavzu">' + e(x.mavzu) + '</div>' +
    '<div class="kichik">' + e(x.goya) + (x.maqsad ? ' <i>Maqsad: ' + e(x.maqsad) + '</i>' : '') + '</div>' +
    (x.izoh ? '<div class="kichik">Sizning izohingiz: ' + e(x.izoh) + '</div>' : '') +
    holatQatori(x) +
    ssenariy(x) +
    '<div class="k-tugmalar">' + (x.ssenariy && x.ssenariy.sahnalar && x.holat !== 'rad' ? '<button class="knopka asosiy" data-anko="' + e(x.id) + '">▶️ Animatsiyani ko\'rish</button>' : '') + tugmalar(x) + (d.egasi && x.usul === 'animatsiya' && x.ssenariy && x.ssenariy.sahnalar && ['rad', 'elon'].indexOf(x.holat) === -1 ? '<button class="knopka" data-sozla="' + e(x.id) + '">🎙 Ovoz va qahramonlar</button>' : '') + (x.ssenariy && x.holat !== 'rad' ? '<button class="knopka" data-rasm="' + e(x.id) + '">🖼 ' + (x.tur === 'reels' ? 'Muqova' : 'Rasmlar') + '</button>' : '') + '</div>' +
    '<div class="rasm-joy" id="rp-' + e(x.id) + '" hidden></div>' +
    '<div class="anim-joy" id="an-' + e(x.id) + '" hidden></div>' +
    '<div class="oz-joy" id="oz-' + e(x.id) + '" hidden></div>' +
    '<form class="qayta-forma" id="qf-' + e(x.id) + '" hidden><textarea placeholder="Nimani o\'zgartirish kerak? Masalan: qisqaroq, ko\'proq hazil, o\'quvchi gapirsin…" maxlength="1000"></textarea><button class="knopka asosiy" type="submit">Qayta yozdirish</button></form>' +
  '</div>';

  const reja = d.egasi
    ? '<div class="k-reja">' + rejaLoy.map(l => '<button class="knopka asosiy" data-reja="' + e(l) + '">+ Haftalik reja: ' + e(PK.nom(l)) + '</button>').join('') + '<button class="knopka" id="doimiy-tugma">🎙 Doimiy ovoz va qahramonlar</button></div><div class="oz-joy" id="doimiy" hidden></div>'
    : '';

  return '<div class="kontent">' +
    '<div class="bolim"><div class="sar"><h2>Kontent</h2><span class="son">' + (kutmoqda ? kutmoqda + ' ta tasdiq kutmoqda' : L.length + ' ta') + '</span></div>' +
      '<div class="kichik">Papa Karlo reja va ssenariy yozadi, siz tasdiqlaysiz. Videoni odam oladi yoki Papa Karlo animatsiya qilib beradi. Hech narsa o\'zi e\'lon qilinmaydi.</div>' + reja + '</div>' +
    '<div id="k-xabar"></div>' +
    (L.length ? '<div class="k-royxat">' + L.map(karta).join('') + '</div>'
      : '<div class="oq"><div class="bosh-quti">Hali kontent yo\'q.' + (d.egasi ? ' "Haftalik reja" tugmasini bosing: Papa Karlo keyingi 7 kunga g\'oyalar beradi.' : '') + '</div></div>') +
  '</div>';
});

PK.ulash_kontent = function (d) {
  const { e, holat } = PK;
  const ruxsat = (holat.foydalanuvchi && holat.foydalanuvchi.loyihalar) || [];
  const xabar = (m, xato) => { const el = document.getElementById('k-xabar'); if (el) el.innerHTML = m ? '<div class="' + (xato ? 'xato' : 'k-ok') + '">' + e(m) + '</div>' : ''; };
  const ish = async (btn, matn, a, q) => {
    document.querySelectorAll('.kontent button').forEach(b => b.disabled = true);
    const eski = btn.textContent; btn.textContent = matn;
    xabar('');
    try {
      const r = await PK.api(a, q);
      if (!r.ok) throw new Error(r.xato || 'Xato');
      return r;
    } catch (err) {
      xabar(err.message, true);
      document.querySelectorAll('.kontent button').forEach(b => b.disabled = false);
      btn.textContent = eski;
      return null;
    }
  };
  document.querySelectorAll('[data-reja]').forEach(b => b.onclick = async () => {
    const r = await ish(b, 'Papa Karlo reja tuzyapti… (~30 s)', 'kontent_reja', { p: b.dataset.reja });
    if (r) { await PK.yangila(); xabar(r.xulosa + ' (' + r.soni + ' ta g\'oya)'); }
  });
  document.querySelectorAll('[data-yoz]').forEach(b => b.onclick = async () => {
    if (await ish(b, 'Papa Karlo yozyapti… (~30 s)', 'kontent_yoz', { id: b.dataset.yoz })) PK.yangila();
  });
  const yangila = async r => { if (!r) return; await PK.yangila(); if (r.xabar) xabar(r.xabar); };
  document.querySelectorAll('[data-holat]').forEach(b => b.onclick = async () => yangila(await ish(b, '…', 'kontent_holat', { id: b.dataset.id, h: b.dataset.holat })));
  document.querySelectorAll('[data-kim]').forEach(b => b.onclick = async () => yangila(await ish(b, '…', 'kontent_kim', { id: b.dataset.kim, k: b.dataset.k })));
  document.querySelectorAll('[data-video]').forEach(b => b.onclick = async () => yangila(await ish(b, '…', 'kontent_video', { id: b.dataset.video })));
  document.querySelectorAll('[data-anim]').forEach(b => b.onclick = async () => yangila(await ish(b, 'Papa Karlo yozyapti… (~40 s)', 'kontent_yoz', { id: b.dataset.anim, usul: 'animatsiya' })));
  document.querySelectorAll('[data-anko]').forEach(b => b.onclick = () => {
    const joy = document.getElementById('an-' + b.dataset.anko), x = (d.elementlar || []).filter(z => z.id === b.dataset.anko)[0];
    if (!joy || !x) return;
    joy.hidden = !joy.hidden; b.textContent = joy.hidden ? '▶️ Animatsiyani ko\'rish' : 'Yopish';
    joy.innerHTML = joy.hidden ? '' : '<canvas width="540" height="960" aria-label="Animatsiya"></canvas><div class="kichik">Ovozsiz ko\'rinish. Video faylda musiqa (diktor ulangan bo\'lsa, ovoz ham) bo\'ladi.</div>';
    if (joy.hidden) return;
    const cv = joy.querySelector('canvas'), c = cv.getContext('2d'), v = { loyiha: x.loyiha, sahnalar: x.ssenariy.sahnalar }, L = PK_ANIM.davomiylik(v.sahnalar), t0 = performance.now();
    const kadr = () => { if (!cv.isConnected) return; PK_ANIM.chiz(c, v, ((performance.now() - t0) / 1000) % (L + .6) > L ? L - .01 : ((performance.now() - t0) / 1000) % (L + .6)); requestAnimationFrame(kadr); };
    const f = document.fonts && document.fonts.load ? Promise.all([500, 600, 700, 800].map(w => document.fonts.load(w + ' 40px Manrope'))) : Promise.resolve();
    f.then(kadr, kadr);
  });
  // ---- Ovoz va qahramon tanlash (faqat egasi) ----
  const QN = { yoq: 'Hech kim', yigit: 'Yigit', qiz: 'Qiz', ustoz: 'Ustoz', ona: 'Ona', ota: 'Ota', papa: 'Papa', bola: 'Bola', qizcha: 'Qizcha', robot: 'Robot' }, KIMLAR = ['papa', 'yigit', 'qiz', 'bola', 'qizcha', 'ustoz', 'ona', 'ota', 'robot'];
  const ovozOl = async () => {
    if (PK._ovoz && Date.now() - PK._ovoz.t < 7 * 60e3) return PK._ovoz.r;
    const r = await PK.api('ovoz_royxat'); if (!r.ok) throw new Error(r.xato || 'Xato');
    PK._ovoz = { t: Date.now(), r: r }; return r;
  };
  let pleer = null, pleerBtn = null;
  const tingla = (b, url) => {
    if (pleer) { pleer.pause(); if (pleerBtn) pleerBtn.textContent = '▶️'; }
    if (pleerBtn === b) { pleer = pleerBtn = null; return; }
    pleer = new Audio(url); pleerBtn = b; b.textContent = '⏸';
    pleer.onended = pleer.onerror = () => { b.textContent = '▶️'; pleer = pleerBtn = null; };
    pleer.play().catch(() => { b.textContent = '▶️'; xabar('Namunani ochib bo\'lmadi, panelni yopib qayta oching', true); });
  };
  const avtChiz = joy => joy.querySelectorAll('canvas[data-av]').forEach(c => PK_ANIM.avatar(c.getContext('2d'), c.dataset.av, c.dataset.loy));
  const avtTugma = (kim, loy, on, attr) => '<button class="avt-tugma' + (on ? ' on' : '') + '" ' + attr + ' aria-pressed="' + !!on + '">' + (kim === 'yoq' ? '<span class="avt-yoq">✕</span>' : '<canvas width="54" height="72" data-av="' + e(kim) + '" data-loy="' + e(loy) + '"></canvas>') + '<span>' + e(QN[kim]) + '</span></button>';
  const ovozRoyxati = (O, tanlangan, bosh) => {
    if (!O.ulangan) return '<div class="kichik">Ovozlarni ko\'rish va tinglash uchun VoiceLab kalitini Papa Karlo sozlamalariga qo\'shing (VOICELAB_KEY). Hozircha ro\'yxatdagi birinchi erkak ovozi ishlatiladi.</div>';
    if (O.xato) return '<div class="xato">' + e(O.xato) + '</div>';
    const g = { erkak: 'Erkak ovozlar', ayol: 'Ayol ovozlar', '': 'Boshqa' };
    return '<div class="ov-royxat">' + '<div class="ov-qator"><button class="chip-och ov-tanla' + (!tanlangan ? ' on' : '') + '" data-ov="">' + e(bosh) + '</button></div>' +
      Object.keys(g).map(j => { const L = O.ovozlar.filter(v => v.jins === j); return L.length ? '<div class="ov-guruh">' + g[j] + '</div>' + L.map(v => '<div class="ov-qator"><button class="chip-och ov-tanla' + (tanlangan === v.nom ? ' on' : '') + '" data-ov="' + e(v.nom) + '">' + e(v.nom) + '</button>' + (v.izoh ? '<span class="kichik">' + e(v.izoh) + '</span>' : '') + (v.namuna ? '<button class="ov-tingla" data-tingla="' + e(v.namuna) + '" aria-label="' + e(v.nom) + ' ovozini tinglash">▶️</button>' : '') + '</div>').join('') : ''; }).join('') + '</div>';
  };
  const sahnaMatn = s => [s.sarlavha, s.matn].concat(s.bandlar || []).filter(Boolean).join(' · ').slice(0, 70);
  const kontentPanel = async (x, joy) => {
    joy.innerHTML = '<div class="kichik">Yuklanyapti…</div>';
    let O; try { O = await ovozOl(); } catch (err) { O = { ulangan: true, xato: err.message, ovozlar: [] }; }
    const D = (O.sozlama || d.ovozSozlama || {})[x.loyiha] || {}, S = x.ssenariy.sahnalar;
    joy.innerHTML = '<div class="oz-bolim"><b>🎙 Diktor ovozi</b>' + ovozRoyxati(O, x.ovoz, 'Biznesning doimiy ovozi' + (D.ovoz ? ' (' + D.ovoz + ')' : ' (avtomatik)')) + '</div>' +
      '<div class="oz-bolim"><b>🧑 Sahnalardagi qahramonlar</b>' + S.map((s, i) => ['royxat', 'solishtir'].indexOf(s.tur) !== -1 ? '' :
        '<div class="sh-qator"><div class="kichik">' + (i + 1) + '. ' + e(sahnaMatn(s)) + '</div><div class="avt-qator">' + ['yoq'].concat(KIMLAR).map(k => avtTugma(k, x.loyiha, (s.kim || 'yigit') === k, 'data-sh="' + i + '" data-k="' + k + '"')).join('') + '</div>' +
        (s.tur === 'suhbat' ? '<div class="kichik">Javob beradi:</div><div class="avt-qator">' + ['yoq'].concat(KIMLAR).map(k => avtTugma(k, x.loyiha, (s.kim2 || 'yoq') === k, 'data-sh="' + i + '" data-k2="' + k + '"')).join('') + '</div>' : '') + '</div>').join('') + '</div>' +
      '<div class="kichik">O\'zgarish darhol saqlanadi. "▶️ Animatsiyani ko\'rish" bilan tekshiring; ovoz video faylda eshitiladi.</div>';
    avtChiz(joy);
    joy.querySelectorAll('[data-tingla]').forEach(b => b.onclick = () => tingla(b, b.dataset.tingla));
    const saqla = async (b, a, q, keyin) => {
      joy.querySelectorAll('button').forEach(z => z.disabled = true); xabar('');
      try { const r = await PK.api(a, q); if (!r.ok) throw new Error(r.xato || 'Xato'); keyin(); xabar(r.xabar); } catch (err) { xabar(err.message, true); }
      kontentPanel(x, joy);
    };
    joy.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => saqla(b, 'kontent_ovoz', { id: x.id, o: b.dataset.ov }, () => { x.ovoz = b.dataset.ov; }));
    joy.querySelectorAll('[data-sh]').forEach(b => b.onclick = () => {
      const i = +b.dataset.sh, s = S[i], k = b.dataset.k || s.kim || 'yigit', k2 = b.dataset.k2 || '';
      saqla(b, 'kontent_sahna', { id: x.id, i: i, k: k, k2: k2 }, () => { s.kim = k; if (k2) s.kim2 = k2; if (k === 'yoq') s.qahramon = 'yoq'; else if (s.qahramon === 'yoq') s.qahramon = 'xursand'; });
    });
  };
  document.querySelectorAll('[data-sozla]').forEach(b => b.onclick = () => {
    const joy = document.getElementById('oz-' + b.dataset.sozla), x = (d.elementlar || []).filter(z => z.id === b.dataset.sozla)[0];
    if (!joy || !x) return;
    joy.hidden = !joy.hidden; b.classList.toggle('asosiy', !joy.hidden);
    if (!joy.hidden) kontentPanel(x, joy); else { joy.innerHTML = ''; if (pleer) pleer.pause(); }
  });
  const doimiyPanel = async joy => {
    joy.innerHTML = '<div class="kichik">Yuklanyapti…</div>';
    let O; try { O = await ovozOl(); } catch (err) { O = { ulangan: true, xato: err.message, ovozlar: [] }; }
    const loy = holat.loyiha === 'hammasi' ? ruxsat : [holat.loyiha], Sz = O.sozlama || {};
    joy.innerHTML = loy.map(l => { const D = Sz[l] || {}, q = D.qahramonlar || []; return '<div class="oz-bolim" data-loy="' + e(l) + '"><b>' + e(PK.nom(l)) + '</b>' +
      '<div class="kichik">Diktor:</div>' + ovozRoyxati(O, D.ovoz || '', 'Avtomatik (birinchi erkak ovozi)') +
      '<div class="kichik">Qahramonlar (Papa Karlo faqat shulardan tanlaydi; hech biri belgilanmasa, hammasidan):</div><div class="avt-qator">' + KIMLAR.map(k => avtTugma(k, l, q.indexOf(k) !== -1, 'data-dq="' + k + '"')).join('') + '</div>' +
      '<button class="knopka asosiy" data-dsaqla>Saqlash</button></div>'; }).join('');
    avtChiz(joy);
    joy.querySelectorAll('[data-tingla]').forEach(b => b.onclick = () => tingla(b, b.dataset.tingla));
    joy.querySelectorAll('.oz-bolim').forEach(bl => {
      bl.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => { bl.querySelectorAll('[data-ov]').forEach(z => z.classList.remove('on')); b.classList.add('on'); });
      bl.querySelectorAll('[data-dq]').forEach(b => b.onclick = () => { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); });
      bl.querySelector('[data-dsaqla]').onclick = async ev => {
        const ov = bl.querySelector('[data-ov].on'), q = [...bl.querySelectorAll('[data-dq].on')].map(z => z.dataset.dq).join(',');
        ev.target.disabled = true; xabar('');
        try { const r = await PK.api('ovoz_doimiy', { p: bl.dataset.loy, o: ov ? ov.dataset.ov : '', q: q }); if (!r.ok) throw new Error(r.xato || 'Xato'); PK._ovoz = null; d.ovozSozlama = Object.assign({}, d.ovozSozlama, { [bl.dataset.loy]: { ovoz: ov ? ov.dataset.ov : '', qahramonlar: q ? q.split(',') : [] } }); xabar(r.xabar); }
        catch (err) { xabar(err.message, true); }
        ev.target.disabled = false;
      };
    });
  };
  const dt = document.getElementById('doimiy-tugma');
  if (dt) dt.onclick = () => { const joy = document.getElementById('doimiy'); joy.hidden = !joy.hidden; dt.classList.toggle('asosiy', !joy.hidden); if (!joy.hidden) doimiyPanel(joy); else { joy.innerHTML = ''; if (pleer) pleer.pause(); } };
  document.querySelectorAll('[data-korish]').forEach(b => b.onclick = () => {
    const s = document.getElementById('ss-' + b.dataset.korish);
    if (s) { s.hidden = !s.hidden; b.textContent = s.hidden ? 'Ssenariyni ko\'rish' : 'Yopish'; }
  });
  document.querySelectorAll('[data-rasm]').forEach(b => b.onclick = () => {
    const joy = document.getElementById('rp-' + b.dataset.rasm), x = (d.elementlar || []).filter(z => z.id === b.dataset.rasm)[0];
    if (!joy || !x) return;
    joy.hidden = !joy.hidden;
    b.classList.toggle('asosiy', !joy.hidden);
    if (!joy.hidden) PK.rasm.och(x, joy);
  });
  document.querySelectorAll('[data-qayta]').forEach(b => b.onclick = () => {
    const f = document.getElementById('qf-' + b.dataset.qayta);
    f.hidden = !f.hidden; if (!f.hidden) f.querySelector('textarea').focus();
  });
  document.querySelectorAll('.qayta-forma').forEach(f => f.onsubmit = async ev => {
    ev.preventDefault();
    const id = f.id.slice(3), m = f.querySelector('textarea').value.trim();
    if (!m) return f.querySelector('textarea').focus();
    if (await ish(f.querySelector('button'), 'Qayta yozyapti… (~30 s)', 'kontent_yoz', { id: id, m: m })) PK.yangila();
  });
  document.querySelectorAll('[data-nusxa]').forEach(b => b.onclick = async () => {
    const el = document.getElementById('pm-' + b.dataset.nusxa);
    try { await navigator.clipboard.writeText(el.innerText); b.textContent = 'Nusxa olindi ✓'; }
    catch (x) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Belgilandi — nusxa oling'; }
  });
};
