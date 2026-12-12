// HISOBOT sahifasi: 5skills va JIS kartalari, sotuvchilar reytingi (ismlari bilan), davomat, qarzdorlar, xulosa, jadval.
PK.sahifa('hisobot', function (d) {
  const { e, fmt, qisqa, farq, davrTugmalari } = PK;

  const kpi = (nom, qiy, f, kl) => '<div><div class="nom">' + e(nom) + '</div><div class="qiy">' + qiy + '</div><div class="farq ' + (kl || '') + '">' + e(f || '') + '</div></div>';
  const kartalar = d.kartalar.map(k => {
    const R = k.raqamlar, tF = farq(R.tushum.ozg), lF = farq(R.lid.ozg), S = R.savdo;
    if (k.savdo && S) {
      const T = S.tanlangan, foyda = x => x.foyda === null ? '—' : qisqa(x.foyda);
      return '<div class="karta"><div class="bosh"><div class="belgi"></div><h2 style="flex-grow:1">' + e(k.nom) + '</h2></div><div class="kpi">' +
        kpi('Buyurtmalar', fmt(T.soni) + ' ta', fmt(T.dona) + ' dona · ' + qisqa(T.summa) + ' so\'m') +
        kpi('Tushum (to\'langan)', qisqa(T.tushum), (tF.t || '') + ' ' + d.davr.solNom + ': ' + qisqa(R.tushum.oldingi), tF.k) +
        kpi('Foyda', foyda(T), T.foyda === null ? 'tannarx kiritilmagan' : T.foydaToliq ? '' : 'ba\'zi tannarx yo\'q', T.foyda === null ? 'past' : '') +
        kpi('Bugun', fmt(S.bugun.soni) + ' ta', qisqa(S.bugun.tushum) + ' tushum · foyda ' + foyda(S.bugun)) +
        kpi('Shu hafta', fmt(S.hafta.soni) + ' ta', qisqa(S.hafta.tushum) + ' tushum · foyda ' + foyda(S.hafta)) +
        kpi('Oy', fmt(S.oy.soni) + ' ta', qisqa(S.oy.tushum) + ' tushum · foyda ' + foyda(S.oy)) +
        '</div></div>';
    }
    return '<div class="karta"><div class="bosh"><div class="belgi"></div><h2 style="flex-grow:1">' + e(k.nom) + '</h2></div><div class="kpi">' +
      kpi('Tushum', qisqa(R.tushum.qiymat), (tF.t || '') + ' ' + d.davr.solNom + ': ' + qisqa(R.tushum.oldingi), tF.k) +
      kpi('Oy tushumi', qisqa(R.oy.qiymat), R.oy.reja ? (R.oy.foiz !== null ? String(R.oy.foiz).replace('.', ',') + '% · ' : '') + 'reja ' + qisqa(R.oy.reja) : farq(R.oy.ozg).t, R.oy.reja ? '' : farq(R.oy.ozg).k) +
      kpi(k.loyiha === 'jis' ? 'Shartnoma' : 'Yangi o\'quvchi', fmt(R.yangi.qiymat), 'oy boshidan: ' + fmt(R.yangi.oy)) +
      kpi('Lidlar → natija', fmt(R.lid.qiymat) + ' → ' + fmt(R.lid.natija), lF.t, lF.k) +
      kpi('Qarzdorlar', fmt(R.qarz.soni) + ' ta', qisqa(R.qarz.summa) + ' so\'m', R.qarz.soni ? 'past' : '') +
      (R.bot !== null ? kpi('Botdagi ota-onalar', fmt(R.bot), '') : '') +
      '</div></div>';
  }).join('');

  // Reyting — barcha loyihalar bitta jadvalda, ismlari bilan
  const qatorlar = [];
  d.reyting.forEach(l => l.sotuvchilar.forEach(s => qatorlar.push(Object.assign({ loyiha: l.nom, jis: l.loyiha === 'jis' }, s))));
  qatorlar.sort((a, b) => (b.shartnoma + b.natija) - (a.shartnoma + a.natija) || b.lid - a.lid);
  const reyting = qatorlar.length ? '<div class="jadval"><table><thead><tr><th>#</th><th>Sotuvchi</th><th>Loyiha</th><th class="r">Lidlar</th><th class="r">Natija</th><th style="width:140px">Konversiya</th></tr></thead><tbody>' +
    qatorlar.map((s, i) => '<tr><td><span class="medal m' + (i + 1) + '">' + (i + 1) + '</span></td><td style="font-weight:800;white-space:nowrap">' + e(s.ism) + '</td><td class="kichik">' + e(s.loyiha) + '</td>' +
      '<td class="r">' + fmt(s.lid) + '</td><td class="r" style="font-weight:800">' + (s.jis ? 'probni ' + s.probni + ' · keldi ' + s.keldi + ' · <b>shartnoma ' + s.shartnoma + '</b>' : fmt(s.natija) + ' keladi') + '</td>' +
      '<td><div style="display:flex;align-items:center;gap:8px"><div class="chiziqcha"><div style="width:' + Math.min(100, s.konversiya) + '%"></div></div><b style="width:36px;text-align:right">' + s.konversiya + '%</b></div></td></tr>').join('') +
    '</tbody></table></div>' : '<div class="bosh-quti">Bu davrda lid yo\'q.</div>';

  // Davomat
  const davomat = d.davomat.map(l => {
    let h = '<div class="karta"><h2 style="font-size:17px">Davomat · ' + e(l.nom) + '</h2>';
    if (l.oquvchi) {
      h += '<div><div class="kichik">O\'quvchilar (' + e(d.davr.nom.toLowerCase()) + ')</div><div style="font-size:26px;font-weight:800">' + (l.oquvchi.foiz !== null ? l.oquvchi.foiz + '%' : '—') + '</div>' +
        '<div class="kichik">' + fmt(l.oquvchi.keldi) + ' / ' + fmt(l.oquvchi.belgilangan) + ' belgi</div></div>';
      if (l.oquvchi.guruhlar.length) h += '<div class="royxat">' + l.oquvchi.guruhlar.slice(0, 5).map(g => '<div><span>' + e(g.guruh) + '</span><b class="' + (g.foiz < 75 ? 'past' : '') + '">' + g.foiz + '%</b></div>').join('') + '</div>';
      if (l.oquvchi.bugunKelmagan.length) h += '<div class="kichik">Bugun kelmaganlar: ' + l.oquvchi.bugunKelmagan.slice(0, 15).map(x => e(x.ism)).join(', ') + (l.oquvchi.bugunKelmagan.length > 15 ? '…' : '') + '</div>';
    } else h += '<div class="kichik">O\'quvchilar: ' + (l.loyiha === 'jis' ? 'Durbin platformasida — keyin ulanadi' : 'ma\'lumot yo\'q') + '</div>';
    if (l.xodim) {
      const b = l.xodim.bugun;
      h += '<div><div class="kichik">Xodimlar (bugun, HR bot)</div><div style="font-size:20px;font-weight:800">' + fmt(b.keldi) + ' / ' + fmt(b.jami) + ' keldi</div>' +
        (b.kechikdi.length ? '<div class="kichik past">Kechikdi: ' + b.kechikdi.map(x => e(x.ism) + (x.daqiqa ? ' (' + x.daqiqa + ' daq)' : '')).join(', ') + '</div>' : '') + '</div>';
      if (l.xodim.kechikishlar.length && d.davr.tur !== 'bugun') h += '<div class="royxat">' + l.xodim.kechikishlar.slice(0, 5).map(k => '<div><span>' + e(k.ism) + '</span><b>' + k.marta + ' marta · ' + k.daqiqa + ' daq</b></div>').join('') + '</div>';
    }
    return h + '</div>';
  }).join('');

  // Qarzdorlar
  const qarz = d.qarzdorlar.map(q => '<div class="karta"><h2 style="font-size:17px">Qarzdorlar · ' + e(q.nom) + '</h2>' +
    '<div style="display:flex;align-items:baseline;gap:8px"><span style="font-size:26px;font-weight:800">' + fmt(q.soni) + ' kishi</span></div><div class="kichik">Jami: ' + fmt(q.summa) + ' so\'m</div>' +
    (q.royxat.length ? '<details><summary class="knopka" style="display:flex;align-items:center;justify-content:center;list-style:none">Ro\'yxatni ko\'rish</summary><div class="royxat" style="margin-top:10px">' +
      q.royxat.map(x => '<div><span>' + e(x.ism) + (x.guruh ? ' <span class="kichik">· ' + e(x.guruh) + '</span>' : '') + '</span><b>' + fmt(x.summa) + '</b></div>').join('') + '</div></details>' : '') + '</div>').join('');

  // Savdo (Nurli3d): eng ko'p sotilganlar, holatlar, manbalar
  const savdo = (d.savdo || []).map(L => {
    const S = L.savdo;
    return '<div class="karta"><h2 style="font-size:17px">Eng ko\'p sotilgan · ' + e(L.nom) + ' <span class="kichik">(oy)</span></h2>' +
      (S.top.length ? '<div class="royxat">' + S.top.map(t => '<div><span>' + e(t.nom) + '</span><b>' + fmt(t.soni) + ' dona · ' + qisqa(t.summa) + '</b></div>').join('') + '</div>' : '<div class="kichik">Bu oyda buyurtma yo\'q.</div>') + '</div>' +
      '<div class="karta"><h2 style="font-size:17px">Buyurtma holatlari · ' + e(L.nom) + ' <span class="kichik">(oy)</span></h2><div class="royxat">' +
      Object.keys(S.holatlar).filter(h => S.holatlar[h]).map(h => '<div><span>' + e(S.holatNomi[h]) + '</span><b>' + S.holatlar[h] + '</b></div>').join('') + '</div>' +
      (S.manba.length ? '<div class="kichik">Manba: ' + S.manba.map(m => e(m.nom) + ' ' + m.soni).join(' · ') + '</div>' : '') + '</div>';
  }).join('');

  const X = d.xulosa || {}, hs = X.kunlik || X.haftalik;
  const egasi = d.foydalanuvchi && d.foydalanuvchi.rol === 'egasi';
  const xulosa = '<div class="xulosa"><div style="display:flex;align-items:center;gap:10px"><h2 style="font-size:17px;flex-grow:1">Papa Karlo xulosasi</h2>' +
      (egasi ? '<button class="knopka" id="xulosaYoz" style="padding:0 12px">Yozdirish</button>' : '') + '</div>' +
    '<div id="pkXulosa" class="kichik" style="color:var(--och)">' + (egasi ? 'Papa Karlo shu hisobot bo\'yicha sabab va takliflarni yozadi (~15 s).' : 'Xulosani Asror yozdiradi.') + '</div>' +
    (hs ? '<details><summary class="kichik" style="color:var(--och);cursor:pointer">Karl\'ning oxirgi ' + (hs.turi === 'kunlik' ? 'kunlik' : 'haftalik') + ' hisoboti</summary><pre style="margin-top:8px">' + e(hs.matn) + '</pre></details>' : '') + '</div>';
  const jadval = '<div class="karta"><h2 style="font-size:17px">Hisobot qachon keladi</h2><div class="royxat">' + d.jadval.map(j => '<div><span><b>' + e(j.nom) + '</b></span><span class="kichik">' + e(j.vaqt) + '</span></div>').join('') + '</div></div>';

  return '<div style="display:flex;flex-direction:column;gap:20px">' +
    '<div class="qator"><div style="flex-grow:1"><h1 style="margin:0;font-size:26px;font-weight:800">Hisobot</h1><div class="kichik">' + e(d.davr.nom) + ' · ' + d.kartalar.map(k => e(k.nom)).join(', ') + '</div></div>' + davrTugmalari() + '</div>' +
    '<div class="panjara">' + kartalar + '</div>' +
    '<div class="ikki"><div class="chap">' + (d.reyting.length ? '<div class="karta"><div class="bosh"><h2 style="flex-grow:1">Sotuvchilar reytingi</h2><span class="son">' + e(d.davr.nom) + '</span></div>' + reyting + '</div>' : '') +
      '<div class="panjara">' + savdo + (d.reklama ? PK.reklamaQisqa(d.reklama) : '') + davomat + qarz + '</div></div>' +
    '<div class="ong">' + xulosa + jadval + '</div></div></div>';
});

PK.ulash_hisobot = function (d) {
  const { e } = PK;
  const el = document.getElementById('pkXulosa'), btn = document.getElementById('xulosaYoz');
  const bezak = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const chiz = x => { el.className = 'xulosa-matn'; el.innerHTML = bezak(x.matn) + '<div class="kichik" style="color:var(--och);margin-top:8px">' + e(x.davr) + ' · yozildi ' + e(x.vaqt) + '</div>'; if (btn) btn.textContent = 'Yangilash'; };
  PK.api('xulosa').then(r => { if (r.ok && r.xulosa && document.body.contains(el)) chiz(r.xulosa); }).catch(() => { });
  if (btn) btn.onclick = async () => {
    btn.disabled = true; btn.textContent = 'Yozyapti…';
    try {
      const r = await PK.api('xulosa', { y: '1' });
      if (!r.ok) throw new Error(r.xato);
      if (document.body.contains(el)) chiz(r.xulosa);
    } catch (err) { el.innerHTML = '<span style="color:#F2B8A0">' + e(err.message) + '</span>'; btn.textContent = 'Qayta urinish'; }
    btn.disabled = false;
  };
};
