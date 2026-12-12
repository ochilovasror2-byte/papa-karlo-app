// RASMLAR: ssenariydan Instagram rasmlarini telefonning o'zida chizadi (canvas). Serverga hech narsa yuborilmaydi, pul ketmaydi.
//  - Post → karusel slaydlar (1080×1350): 1-slayd hook, keyin har bir qism yozuvi, oxirida harakatga chaqiruv.
//  - Stories → har bir kadr (1080×1920). Reels → muqova (1080×1920).
//  - Matnni tahrirlash, fon rasmi (o'z suratingiz), rang mavzusi; har bir rasmni yuklab olish.
(function () {
  const MAVZU = {
    '5skills': [
      { nom: 'Ko\'k', fon: ['#0B2A5B', '#1F4FA3'], urg: '#F2B33D', matn: '#FFFFFF' },
      { nom: 'Oq', fon: ['#FFFFFF', '#EEF3FB'], urg: '#1F4FA3', matn: '#0B1F3F' },
      { nom: 'Sariq', fon: ['#F2B33D', '#F7CD6B'], urg: '#0B2A5B', matn: '#0B1F3F' }
    ],
    nurli3d: [
      { nom: 'Pushti', fon: ['#FF7AA8', '#FFB36B'], urg: '#FFFFFF', matn: '#FFFFFF' },
      { nom: 'Oq', fon: ['#FFFFFF', '#FFF3EA'], urg: '#FF6A3D', matn: '#2A1A14' },
      { nom: 'Binafsha', fon: ['#3B1F6E', '#7A3FD0'], urg: '#FFD25A', matn: '#FFFFFF' }
    ],
    jis: [
      { nom: 'Yashil', fon: ['#0F4D3A', '#1C7A5C'], urg: '#E8C15A', matn: '#FFFFFF' },
      { nom: 'Oq', fon: ['#FFFFFF', '#F3F7F4'], urg: '#C8102E', matn: '#13261F' },
      { nom: 'Qizil', fon: ['#B3122E', '#D93A4F'], urg: '#FFFFFF', matn: '#FFFFFF' }
    ]
  };
  const NOM = { '5skills': '5skills', jis: 'JIS · Japanese International School', nurli3d: 'Nurli3d · @nurli3d.print' };
  const CTA = {
    '5skills': { sar: 'Bepul sinov darsiga yoziling', kichik: 'Direktga yozing — qulay kun va soatni tanlaymiz' },
    jis: { sar: 'Maktabni ko\'rgani keling', kichik: 'Direktga yozing — ekskursiya vaqtini kelishamiz' },
    nurli3d: { sar: 'Buyurtma uchun Direct\'ga yozing', kichik: 'Toshkent bo\'ylab 24 soatda yetkazamiz' }
  };
  const SHRIFT = '"Manrope", "Segoe UI", -apple-system, Roboto, Arial, sans-serif';

  // Ssenariydan slaydlar ro'yxati: [{sar, matn}]
  function slaydlar(x) {
    const s = x.ssenariy || {}, q = s.qismlar || [];
    const toza = t => String(t || '').replace(/\s+/g, ' ').trim();
    if (x.tur === 'reels') return [{ sar: toza(s.hook) || toza(x.mavzu), matn: '' }];
    const list = [{ sar: toza(s.hook) || toza(x.mavzu), matn: x.tur === 'post' ? '👉 surib ko\'ring' : '' }];
    q.forEach(z => { const m = toza(z.yozuv) || toza(z.ovoz); if (m) list.push({ sar: '', matn: m }); });
    if (x.tur === 'post') list.push({ sar: (CTA[x.loyiha] || CTA['5skills']).sar, matn: (CTA[x.loyiha] || CTA['5skills']).kichik, cta: true });
    // hook takrorlansa (1-qism yozuvi = hook) — olib tashlaymiz
    return list.filter((sl, i) => !(i === 1 && sl.matn === list[0].sar));
  }

  function qatorlar(ctx, matn, en) {
    const sozlar = String(matn).split(' '), out = [];
    let q = '';
    sozlar.forEach(s => { const t = q ? q + ' ' + s : s; if (ctx.measureText(t).width > en && q) { out.push(q); q = s; } else q = t; });
    if (q) out.push(q);
    return out;
  }
  // Matnni qutiga sig'adigan eng katta o'lchamda yozadi
  function joyla(ctx, matn, x, y, en, bal, katta, kichik, vazn) {
    let o = katta, q;
    for (; o >= kichik; o -= 4) { ctx.font = vazn + ' ' + o + 'px ' + SHRIFT; q = qatorlar(ctx, matn, en); if (q.length * o * 1.22 <= bal) break; }
    ctx.font = vazn + ' ' + o + 'px ' + SHRIFT;
    return { q: qatorlar(ctx, matn, en), o: o };
  }

  function chiz(cv, sl, i, n, x, m, fon) {
    const W = cv.width, H = cv.height, ctx = cv.getContext('2d'), P = 96;
    const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, m.fon[0]); g.addColorStop(1, m.fon[1]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (fon) {   // o'z surati: to'ldirib qirqiladi, ustidan qorong'i parda
      const k = Math.max(W / fon.width, H / fon.height), w = fon.width * k, h = fon.height * k;
      ctx.drawImage(fon, (W - w) / 2, (H - h) / 2, w, h);
      const p = ctx.createLinearGradient(0, H * 0.25, 0, H); p.addColorStop(0, 'rgba(0,0,0,.15)'); p.addColorStop(1, 'rgba(0,0,0,.78)');
      ctx.fillStyle = p; ctx.fillRect(0, 0, W, H);
    }
    const rang = fon ? '#FFFFFF' : m.matn;
    // tepada: nom; pastda: sahifa raqami
    ctx.fillStyle = fon ? '#FFFFFF' : m.urg; ctx.font = '800 38px ' + SHRIFT; ctx.textBaseline = 'top';
    ctx.fillText(NOM[x.loyiha] || x.loyiha, P, P - 10);
    if (n > 1) { ctx.font = '600 32px ' + SHRIFT; ctx.globalAlpha = .7; ctx.fillStyle = rang; const t = (i + 1) + '/' + n; ctx.fillText(t, W - P - ctx.measureText(t).width, P - 6); ctx.globalAlpha = 1; }
    // matn bloki: o'lchamni hisoblab, bo'sh joyning o'rtasiga qo'yamiz (fon surati bo'lsa — pastki qismga)
    const en = W - 2 * P, tepa = fon ? H * 0.48 : H * 0.17, past = H - P - (sl.cta ? 200 : 60), bal = past - tepa;
    const asos = sl.sar && !sl.matn;
    const S = sl.sar ? joyla(ctx, sl.sar, 0, 0, en, sl.matn ? bal * 0.55 : bal, asos ? 150 : 120, 52, '800') : null;
    const Mt = sl.matn ? joyla(ctx, sl.matn, 0, 0, en, bal - (S ? S.q.length * S.o * 1.15 + 50 : 0), sl.sar ? 62 : 104, 36, sl.sar ? '500' : '800') : null;
    const bal2 = (S ? S.q.length * S.o * 1.15 + (Mt ? 50 : 0) : 0) + (Mt ? Mt.q.length * Mt.o * 1.25 : 0);
    let y = fon ? past - bal2 : tepa + Math.max(0, (bal - bal2) / 2.4);
    ctx.fillStyle = m.urg; ctx.fillRect(P, y - 44, 120, 12);
    ctx.fillStyle = rang; ctx.textBaseline = 'alphabetic';
    if (S) { ctx.font = '800 ' + S.o + 'px ' + SHRIFT; S.q.forEach(l => { y += S.o * 1.15; ctx.fillText(l, P, y - S.o * 0.2); }); y += 50; }
    if (Mt) {
      ctx.font = (sl.sar ? '500 ' : '800 ') + Mt.o + 'px ' + SHRIFT; ctx.globalAlpha = sl.sar ? .9 : 1;
      Mt.q.forEach(l => { y += Mt.o * 1.25; ctx.fillText(l, P, y - Mt.o * 0.25); });
      ctx.globalAlpha = 1;
    }
    if (sl.cta) {   // tugma ko'rinishi
      const t = 'Direktga yozing', bw = 520, bh = 110, by = H - P - bh - 20;
      ctx.fillStyle = m.urg; roundRect(ctx, P, by, bw, bh, 55); ctx.fill();
      ctx.fillStyle = m.fon[0];   // tugma ustidagi yozuv: har bir mavzuda urg'u rangiga qarama-qarshi
      ctx.font = '800 44px ' + SHRIFT; ctx.textBaseline = 'middle'; ctx.fillText(t, P + (bw - ctx.measureText(t).width) / 2, by + bh / 2);
    }
  }
  function roundRect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

  const holat = {};   // id → {slaydlar, mavzu, fon}

  function panel(x) {
    const { e } = PK, h = holat[x.id], M = MAVZU[x.loyiha] || MAVZU['5skills'];
    const ol = x.tur === 'post' ? '1080×1350' : '1080×1920';
    return '<div class="rasm-panel">' +
      '<div class="kichik">' + (x.tur === 'reels' ? 'Reels muqovasi' : x.tur === 'stories' ? 'Stories kadrlari' : 'Karusel slaydlari') + ' (' + ol + '). Matnni o\'zgartirib "Yangilash" bosing. ' +
        'Telefonda rasmni bosib turing → "Saqlash"; kompyuterda "Yuklab olish".</div>' +
      '<div class="rasm-sozlama">' + M.map((m, i) => '<button class="knopka' + (h.mavzu === i ? ' asosiy' : '') + '" data-rmavzu="' + i + '">' + e(m.nom) + '</button>').join('') +
        '<label class="knopka">📷 Fon surati<input type="file" accept="image/*" data-rfon hidden></label>' + (h.fon ? '<button class="knopka" data-rfonochir>Fonni olib tashlash</button>' : '') + '</div>' +
      '<div class="rasm-tahrir">' + h.slaydlar.map((s, i) => '<div class="rasm-q"><span class="kichik">' + (i + 1) + '</span>' +
        (s.sar !== '' || i === 0 || s.cta ? '<textarea data-rs="' + i + '" data-k="sar" rows="2" placeholder="Sarlavha">' + e(s.sar) + '</textarea>' : '') +
        (s.matn !== '' || !s.sar ? '<textarea data-rs="' + i + '" data-k="matn" rows="2" placeholder="Matn">' + e(s.matn) + '</textarea>' : '') + '</div>').join('') +
        '<button class="knopka asosiy" data-ryangila>Yangilash</button></div>' +
      '<div class="rasm-grid"></div></div>';
  }

  function render(x, el) {
    const h = holat[x.id], m = (MAVZU[x.loyiha] || MAVZU['5skills'])[h.mavzu];
    const grid = el.querySelector('.rasm-grid'), H = x.tur === 'post' ? 1350 : 1920;
    grid.innerHTML = '';
    h.slaydlar.forEach((s, i) => {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = H;
      chiz(cv, s, i, h.slaydlar.length, x, m, h.fon);
      const url = cv.toDataURL('image/png');
      const nom = (x.loyiha + '-' + x.sana + '-' + (i + 1)).replace(/[^\w-]/g, '') + '.png';
      grid.insertAdjacentHTML('beforeend', '<figure><img src="' + url + '" alt="' + (i + 1) + '-rasm"><a class="knopka" download="' + nom + '" href="' + url + '">Yuklab olish</a></figure>');
    });
  }

  function och(x, joy) {
    if (!holat[x.id]) holat[x.id] = { slaydlar: slaydlar(x), mavzu: 0, fon: null };
    joy.innerHTML = panel(x);
    const h = holat[x.id];
    const qayta = () => och(x, joy);
    joy.querySelectorAll('[data-rmavzu]').forEach(b => b.onclick = () => { h.mavzu = +b.dataset.rmavzu; qayta(); });
    const f = joy.querySelector('[data-rfon]');
    if (f) f.onchange = () => {
      const fl = f.files[0]; if (!fl) return;
      const img = new Image(); img.onload = () => { h.fon = img; qayta(); }; img.src = URL.createObjectURL(fl);
    };
    const fo = joy.querySelector('[data-rfonochir]'); if (fo) fo.onclick = () => { h.fon = null; qayta(); };
    joy.querySelector('[data-ryangila]').onclick = () => {
      joy.querySelectorAll('[data-rs]').forEach(t => { h.slaydlar[+t.dataset.rs][t.dataset.k] = t.value.replace(/\s+/g, ' ').trim(); });
      qayta();
    };
    const ish = () => render(x, joy);
    if (document.fonts && document.fonts.load) document.fonts.load('800 40px Manrope').then(ish, ish); else ish();
  }

  PK.rasm = { och: och, slaydlar: slaydlar };
})();
