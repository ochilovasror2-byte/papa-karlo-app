// MARKETING sahifasi: reklama formalari/manbalari, auditoriya, lid vaqti, operator tezligi, byudjet, Papa Karlo xulosasi.
// 5skills/JIS: Meta kabineti ulanmagan — ma'lumot lidlar jadvalidan. Nurli3d: Meta reklama — reklama.js.
PK.sahifa('marketing', function (d) {
  const { e, fmt } = PK;
  const D = d.davr.tur;
  const davrlar = '<div class="davrlar">' + [['hafta', 'Hafta'], ['oy', 'Oy'], ['otgan', 'O\'tgan oy'], ['3oy', '3 oy']]
    .map(x => '<button data-davr="' + x[0] + '" class="' + (D === x[0] ? 'on' : '') + '">' + x[1] + '</button>').join('') + '</div>';
  const usd = n => n === null || n === undefined ? '—' : '$' + (Math.round(n * 100) / 100).toString();
  const bar = (foiz, past) => '<div style="display:flex;align-items:center;gap:8px"><div class="chiziqcha"><div style="width:' + Math.min(100, foiz) + '%' + (past ? ';background:var(--qizil)' : '') + '"></div></div><b style="width:36px;text-align:right">' + foiz + '%</b></div>';
  const kpi = (nom, qiy, izoh, kl) => '<div><div class="nom">' + e(nom) + '</div><div class="qiy">' + qiy + '</div><div class="farq ' + (kl || '') + '">' + e(izoh || '') + '</div></div>';

  const ustunlar = (arr, nomlar, eng) => {
    const max = Math.max(1, ...arr);
    return '<div class="ustunlar">' + arr.map((v, i) => '<div class="ust" title="' + e(nomlar[i]) + ': ' + v + '"><div class="ust-b' + (i === eng ? ' eng' : '') + '" style="height:' + Math.round(v / max * 100) + '%"></div><span>' + e(nomlar[i]) + '</span></div>').join('') + '</div>';
  };

  const loyihalar = d.loyihalar.map(L => {
    const J = L.jami, jis = L.loyiha === 'jis', sv = !!L.savdo, M5 = L.loyiha === '5skills' && d.meta5 && d.meta5.ulangan && d.meta5.crmJami && d.meta5.hisob && d.meta5.hisob.valyuta === 'USD' ? d.meta5 : null;
    const B = M5 ? { summa: M5.jami.sarf, oylar: L.byudjet.oylar, lidNarxi: M5.crmJami.lidNarxi, oquvchiNarxi: M5.crmJami.oquvchiNarxi, meta: true } : L.byudjet;
    const natNom = sv ? 'To\'langan' : jis ? 'Keldi / shartnoma' : '"Keladi"';
    let h = '<div class="karta"><div class="bosh"><div class="belgi"></div><h2 style="flex-grow:1">' + e(L.nom) + '</h2><span class="son">' + e(d.davr.nom) + '</span></div><div class="kpi">' +
      kpi(sv ? 'Buyurtmalar' : 'Lidlar', fmt(J.lid), J.yangi ? J.yangi + ' tasi ' + (sv ? 'yangi' : 'holatsiz') : '', J.yangi ? 'past' : '') +
      kpi(natNom, fmt(J.natija), J.konv + '% konversiya') +
      (sv ? kpi('Bekor', fmt(J.rad), '') : kpi(jis ? 'Shartnoma' : 'Yangi o\'quvchi', fmt(L.yangiOquvchi), !jis && J.oquvchi !== null ? 'lidlardan: ' + J.oquvchi + ' (' + J.oquvchiFoiz + '%)' : '')) +
      kpi(B.meta ? 'Meta sarfi' : 'Reklama byudjeti', B.summa !== null ? usd(B.summa) : '—', B.summa !== null ? (sv ? 'buyurtma ' + usd(B.lidNarxi) + ' · sotuv ' + usd(B.oquvchiNarxi) : 'lid ' + usd(B.lidNarxi) + ' · o\'quvchi ' + usd(B.oquvchiNarxi)) : (B.oylar.length ? 'kiritilmagan' : 'oy tanlang'), B.summa === null ? 'past' : '') +
      '</div>' +
      (d.egasi && B.oylar.length && !B.meta ? '<form class="byudjet" data-loyiha="' + e(L.loyiha) + '"><label class="kichik">Reklama xarajati ($):</label>' +
        '<select name="oy">' + B.oylar.slice().reverse().map(o => '<option value="' + String(o).slice(0, 4) + '-' + String(o).slice(4) + '">' + String(o).slice(0, 4) + '-' + String(o).slice(4) + '</option>').join('') + '</select>' +
        '<input name="s" inputmode="decimal" placeholder="masalan 300" required><button class="knopka" type="submit" style="padding:0 12px">Saqlash</button></form>' : '') +
      '</div>';

    // Formalar / manbalar
    if (L.kanallar.length) {
      if (sv) h += '<div class="karta"><h2 style="font-size:17px">Buyurtmalar manbasi</h2><div class="jadval"><table><thead><tr><th>Manba</th><th class="r">Buyurtma</th><th class="r">To\'langan</th><th class="r">Bekor</th><th style="width:130px">Konversiya</th></tr></thead><tbody>' +
        L.kanallar.map(k => '<tr><td style="font-weight:700">' + e(k.nom) + '</td><td class="r">' + k.lid + '</td><td class="r"><b>' + k.natija + '</b></td><td class="r">' + k.rad + '</td><td>' + bar(k.konv) + '</td></tr>').join('') +
        '</tbody></table></div><div class="kichik">"Reklama" — target orqali kelgan buyurtmalar (Manba ustuni). Meta sarfi va Direct suhbatlar — o\'ngdagi "Reklama (Meta)" kartasida.</div></div>';
      else h += '<div class="karta"><h2 style="font-size:17px">' + (jis ? 'Reklama manbalari' : 'Reklama formalari') + '</h2><div class="jadval"><table><thead><tr><th>' + (jis ? 'Manba' : 'Forma') + '</th><th class="r">Lid</th>' +
        (jis ? '<th class="r">Probni</th><th class="r">Keldi</th><th class="r">Shartnoma</th><th class="r">Rad</th>'
          : '<th class="r">Keladi</th><th class="r">O\'quvchi</th><th class="r">Rad</th><th class="r">Ko\'tarmadi</th><th style="width:130px">Konversiya</th>') + '</tr></thead><tbody>' +
        (jis ? L.voronka.map(k => '<tr><td style="font-weight:700">' + e(k.nom) + '</td><td class="r">' + k.lid + '</td><td class="r">' + k.probni + '</td><td class="r">' + k.keldi + '</td><td class="r"><b>' + k.shartnoma + '</b></td><td class="r">' + k.rad + '</td></tr>').join('')
          : L.kanallar.map(k => '<tr><td style="font-weight:700">' + e(k.nom) + '</td><td class="r">' + k.lid + '</td><td class="r">' + k.natija + '</td><td class="r"><b>' + (k.oquvchi === null ? '—' : k.oquvchi) + '</b></td><td class="r">' + k.rad + '</td><td class="r">' + k.kotarmadi + '</td><td>' + bar(k.konv, k.lid >= 10 && k.konv < 10) + '</td></tr>').join('')) +
        '</tbody></table></div>' + (!jis ? '<div class="kichik">O\'quvchi — lid telefoni "Keldi" ro\'yxatida bor (haqiqatan o\'qishga kelgan).</div>' : '') + '</div>';
    }

    // Auditoriya
    const royxat = (sarlavha, arr) => arr.length ? '<div class="karta"><h2 style="font-size:17px">' + sarlavha + '</h2><div class="royxat">' +
      arr.map(x => '<div style="display:grid;grid-template-columns:1fr 70px 150px;gap:8px;align-items:center"><span>' + e(x.nom) + '</span><span class="kichik" style="text-align:right">' + x.lid + ' lid</span>' + bar(x.konv) + '</div>').join('') + '</div></div>' : '';
    const auditoriya = sv ? royxat('Mahsulot bo\'yicha', L.daraja) : royxat('Yosh bo\'yicha', L.yosh) + royxat('Daraja bo\'yicha', L.daraja);

    // Vaqt
    const sNom = Array.from({ length: 24 }, (_, i) => String(i));
    const kNom = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
    const engS = L.soatlar.indexOf(Math.max(...L.soatlar)), engK = L.kunlar.indexOf(Math.max(...L.kunlar));
    const vaqt = L.jami.lid && !sv ? '<div class="karta"><h2 style="font-size:17px">Lidlar qachon keladi</h2>' +
      (L.soatlar.some(Boolean) ? '<div class="kichik">Soat bo\'yicha (eng ko\'p: ' + engS + ':00)</div>' + ustunlar(L.soatlar, sNom, engS) : '') +
      '<div class="kichik">Hafta kunlari (eng ko\'p: ' + kNom[engK] + ')</div>' + ustunlar(L.kunlar, kNom, engK) + '</div>' : '';

    const A = L.aloqa;
    const aloqa = A ? '<div class="karta"><h2 style="font-size:17px">Operatorlar tezligi</h2><div class="kpi">' +
      kpi('Shu kuni gaplashildi', A.shuKuni + '%', '', A.shuKuni < 70 ? 'past' : 'yuq') +
      kpi('O\'rtacha', (A.ortacha === null ? '—' : String(A.ortacha).replace('.', ',')) + ' kun', '') +
      kpi('2+ kun kechikkan', fmt(A.kech) + ' ta', '', A.kech ? 'past' : '') + '</div></div>' : '';

    const ok = L.oquvchiKanal.length ? '<div class="karta"><h2 style="font-size:17px">Yangi o\'quvchilar qayerdan keldi</h2><div class="royxat">' +
      L.oquvchiKanal.map(x => '<div><span>' + e(x.nom) + '</span><b>' + x.soni + '</b></div>').join('') + '</div></div>' : '';

    const T = jis && d.jisTadbir;
    const tadbir = T ? '<div class="karta"><div class="bosh"><h2 style="font-size:17px;flex-grow:1">Lid obrabotka: ' + e(T.nom) + ' tadbiri</h2><span class="son">' + T.jami + ' lid</span></div>' +
      '<div class="kpi">' + kpi('"Keladi"', fmt(T.keladi), T.keladiFoiz + '% (norma ' + T.norma + '%)', T.keladiFoiz < T.norma ? 'past' : 'yuq') +
      kpi('Aniq keladi', fmt(T.aniq), 'tadbir oldidan tasdiqlangan') +
      kpi('Qo\'ng\'iroq kutmoqda', fmt(T.kutmoqda), T.kutmoqda ? '2 soatdan ko\'p' : '', T.kutmoqda ? 'past' : '') +
      kpi('Qayta qo\'ng\'iroq', fmt(T.qayta), T.qayta ? 'bir kundan beri' : '', T.qayta ? 'past' : '') + '</div>' +
      (T.holatlar.length ? '<div class="royxat">' + T.holatlar.map(x => '<div><span>' + e(x.nom) + '</span><b>' + x.soni + '</b></div>').join('') + '</div>' : '') +
      (T.operatorlar.length ? '<div class="jadval"><table><thead><tr><th>Operator</th><th class="r">Lid</th><th class="r">Keladi</th><th class="r">Ko\'tarmadi</th><th class="r">Holatsiz</th><th style="width:130px">Konversiya</th></tr></thead><tbody>' +
        T.operatorlar.map(o => '<tr><td style="font-weight:700">' + e(o.ism) + '</td><td class="r">' + o.lid + '</td><td class="r"><b>' + o.keladi + '</b></td><td class="r">' + o.kotarmadi + '</td><td class="r">' + o.holatsiz + '</td><td>' + bar(o.lid ? Math.round(o.keladi / o.lid * 100) : 0, o.lid && o.keladi / o.lid * 100 < T.norma) + '</td></tr>').join('') + '</tbody></table></div>' : '') +
      (T.kunlar.length ? '<div class="kichik">Kunlar bo\'yicha: ' + T.kunlar.map(x => (x.sana % 100) + '.' + String(Math.floor(x.sana / 100) % 100).padStart(2, '0') + ' — ' + x.soni).join(', ') + '</div>' : '') +
      '<div class="kichik">"Lid obrabotka | Yangi" jadvalidan, faqat o\'qiladi. Ismlar va raqamlar bu yerda ko\'rsatilmaydi.</div></div>' : '';
    return h + tadbir + '<div class="panjara">' + auditoriya + aloqa + ok + '</div>' + vaqt;
  }).join('');

  const egasi = d.egasi;
  const xulosa = '<div class="xulosa"><div style="display:flex;align-items:center;gap:10px"><h2 style="font-size:17px;flex-grow:1">Papa Karlo: marketolog xulosasi</h2>' +
    (egasi ? '<button class="knopka" id="mXulosaYoz" style="padding:0 12px">Yozdirish</button>' : '') + '</div>' +
    '<div id="mXulosa" class="kichik" style="color:var(--och)">' + (egasi ? 'Qaysi reklama ishlayapti, qaysi birini to\'xtatish va kimga reklama berish kerakligini yozadi (~20 s).' : 'Xulosani Asror yozdiradi.') + '</div></div>';
  const nurli = egasi && d.loyihalar.some(l => l.loyiha === 'nurli3d'), boshqa = d.loyihalar.some(l => !l.savdo);
  const m5 = d.meta5 && d.meta5.ulangan ? PK.meta5Karta(d.meta5) : '';
  const meta = (nurli ? PK.reklamaJoy() : '') + m5 + (boshqa ? '<div class="karta"><h2 style="font-size:17px">Meta reklama kabineti · ' + (m5 ? 'JIS' : '5skills / JIS') + '</h2><div class="kichik">Ulanmagan. Marketologdan kirish olingach, reklama xarajati, ko\'rishlar, kliklar va har bir reklamaning lid narxi shu yerda avtomatik chiqadi.</div></div>' : '');

  return '<div style="display:flex;flex-direction:column;gap:20px">' +
    '<div class="qator"><div style="flex-grow:1"><h1 style="margin:0;font-size:26px;font-weight:800">Marketing</h1><div class="kichik">' + e(d.davr.nom) + ' · ' + d.loyihalar.map(l => e(l.nom)).join(' va ') + '</div></div>' + davrlar + '</div>' +
    '<div class="ikki"><div class="chap" style="display:flex;flex-direction:column;gap:16px">' + loyihalar + '</div><div class="ong">' + xulosa + meta + '</div></div></div>';
});

PK.ulash_marketing = function (d) {
  const { e } = PK;
  if (document.getElementById('pkReklama')) PK.reklamaUlash();
  const el = document.getElementById('mXulosa'), btn = document.getElementById('mXulosaYoz');
  const bezak = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const chiz = x => { el.className = 'xulosa-matn'; el.innerHTML = bezak(x.matn) + '<div class="kichik" style="color:var(--och);margin-top:8px">' + e(x.davr) + ' · yozildi ' + e(x.vaqt) + '</div>'; if (btn) btn.textContent = 'Yangilash'; };
  PK.api('marketing_xulosa', { d: d.davr.tur }).then(r => { if (r.ok && r.xulosa && document.body.contains(el)) chiz(r.xulosa); }).catch(() => { });
  if (btn) btn.onclick = async () => {
    btn.disabled = true; btn.textContent = 'Yozyapti…';
    try {
      const r = await PK.api('marketing_xulosa', { d: d.davr.tur, y: '1' });
      if (!r.ok) throw new Error(r.xato);
      if (document.body.contains(el)) chiz(r.xulosa);
    } catch (err) { el.innerHTML = '<span style="color:#F2B8A0">' + e(err.message) + '</span>'; btn.textContent = 'Qayta urinish'; }
    btn.disabled = false;
  };
  document.querySelectorAll('form.byudjet').forEach(f => f.onsubmit = async ev => {
    ev.preventDefault();
    const b = f.querySelector('button'); b.disabled = true; b.textContent = 'Saqlanmoqda…';
    try {
      const r = await PK.api('reklama_yoz', { p: f.dataset.loyiha, oy: f.oy.value, s: f.s.value });
      if (!r.ok) throw new Error(r.xato);
      PK.yangila();
    } catch (err) { b.disabled = false; b.textContent = 'Saqlash'; alert(err.message); }
  });
};

/** 5skills Meta kabineti — faqat o'qish (server: 93_Meta5.gs) */
PK.meta5Karta = function (M) {
  const { e, fmt } = PK;
  const sar = '<h2 style="font-size:17px">Meta reklama · 5skills</h2>';
  if (M.xato) return '<div class="karta">' + sar + '<div class="kichik" style="color:#F2B8A0">' + e(M.xato) + '</div></div>';
  const H = M.hisob || {}, J = M.jami || {}, C = M.crmJami || {};
  const v = H.valyuta === 'USD' ? '$' : '';
  const pul = n => n === null || n === undefined ? '—' : v + (Math.round(n * 100) / 100).toLocaleString('ru-RU') + (v ? '' : ' ' + (H.valyuta || ''));
  const holat = { ACTIVE: 'faol', PAUSED: 'to\'xtatilgan', CAMPAIGN_PAUSED: 'to\'xtatilgan', ARCHIVED: 'arxiv', IN_PROCESS: 'tekshiruvda', WITH_ISSUES: 'muammo bor' };
  const natNom = { lid: 'lid', suhbat: 'suhbat', klik: 'klik' };
  let h = '<div class="karta">' + sar + '<div class="kichik">' + e(H.nom || '') + ' · ' + e(M.davr.nom) + (H.faol ? '' : ' · <b style="color:#F2B8A0">hisob: ' + e(H.holat || '') + '</b>') + '</div>' +
    '<div class="kpi" style="margin-top:8px">' +
    '<div><div class="nom">Sarf</div><div class="qiy">' + pul(J.sarf) + '</div><div class="farq">' + (J.faol || 0) + ' ta faol kampaniya</div></div>' +
    '<div><div class="nom">CRM lid narxi</div><div class="qiy">' + pul(C.lidNarxi) + '</div><div class="farq">' + fmt(C.lid || 0) + ' lid</div></div>' +
    '<div><div class="nom">O\'quvchi narxi</div><div class="qiy">' + pul(C.oquvchiNarxi) + '</div><div class="farq">' + fmt(C.oquvchi || 0) + ' yangi o\'quvchi</div></div>' +
    '</div>';
  const K = M.kampaniyalar || [];
  if (K.length) h += '<div class="jadval" style="margin-top:10px"><table><thead><tr><th>Kampaniya</th><th class="r">Sarf</th><th class="r">Natija</th><th class="r">Narxi</th><th class="r">CRM lid</th><th class="r">O\'quvchi</th></tr></thead><tbody>' +
    K.map(x => '<tr><td><b>' + e(x.nom) + '</b><div class="kichik">' + e(holat[x.holat] || x.holat || '') + (x.kunlik ? ' · ' + pul(x.kunlik) + '/kun' : '') + (x.crm ? ' · forma: ' + e(x.crm.forma) : '') + '</div></td>' +
      '<td class="r">' + pul(x.sarf) + '</td><td class="r">' + (x.natija ? fmt(x.natija) + ' ' + (natNom[x.natijaTur] || '') : '—') + '</td><td class="r">' + pul(x.natijaNarxi) + '</td>' +
      '<td class="r">' + (x.crm ? fmt(x.crm.lid) : '—') + '</td><td class="r"><b>' + (x.crm && x.crm.oquvchi !== null ? fmt(x.crm.oquvchi) : '—') + '</b></td></tr>').join('') +
    '</tbody></table></div>';
  else h += '<div class="kichik" style="margin-top:8px">Bu davrda kampaniya sarfi yo\'q.</div>';
  h += '<div class="kichik" style="margin-top:8px">Faqat ko\'rish: Papa Karlo 5skills reklamasini yoqmaydi va o\'zgartirmaydi, reklamani marketolog boshqaradi. CRM lid va o\'quvchi kampaniya nomi CRM forma nomiga mos kelganda chiqadi.' +
    (C.boglanmaganFormalar && C.boglanmaganFormalar.length ? ' Bog\'lanmagan formalar: ' + e(C.boglanmaganFormalar.join(', ')) + '.' : '') + '</div>';
  if (M.yozishRuxsati && M.yozishRuxsati.length) h += '<div class="kichik" style="color:#F2B8A0;margin-top:6px">Diqqat: 5skills tokenida ortiqcha ruxsat bor (' + e(M.yozishRuxsati.join(', ')) + '). Xavfsizlik uchun faqat ads_read bilan yangi token oling.</div>';
  return h + '</div>';
};
