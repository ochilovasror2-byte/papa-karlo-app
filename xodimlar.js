// XODIMLAR sahifasi (faqat Asror): kim Papa Karlo'ga kira oladi, qaysi loyihani ko'radi, kutib turgan so'rovlar.
// Yangi odam botda /start bosadi yoki Mini App'da "Ruxsat so'rash" ni bosadi — shu yerda "Kutmoqda" bo'lib chiqadi.
PK.sahifa('xodimlar', function (d) {
  const { e } = PK;
  const L = d.xodimlar || [], Q = d.qurilmalar || [];
  const HOLAT = { kutmoqda: 'Ruxsat kutmoqda', faol: 'Faol', ochirilgan: 'O\'chirilgan', rad: 'Rad etilgan', egasi: 'Egasi' };
  const loy = x => x.rol === 'egasi' ? '5skills va JIS' : x.s5 && x.jis ? '5skills va JIS' : x.s5 ? '5skills' : x.jis ? 'JIS' : '—';
  const tanlov = x => x.s5 && x.jis ? 'ikki' : x.s5 ? '5skills' : x.jis ? 'jis' : '';
  const tugma = (x, l, nom) => '<button class="chip' + (tanlov(x) === l && x.holat === 'faol' ? ' on' : '') + '" data-xodim="' + e(x.tgId) + '" data-l="' + l + '">' + nom + '</button>';
  const karta = x => '<div class="band xodim" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<div style="display:flex;justify-content:space-between;gap:8px"><div><b>' + e(x.ism) + '</b>' + (x.username ? ' <span class="kichik">' + e(x.username) + '</span>' : '') +
        '<div class="kichik">' + e(HOLAT[x.holat] || x.holat) + ' · ' + e(loy(x)) + (x.holat === 'kutmoqda' && x.sana ? ' · ' + e(x.sana) : '') + (x.moliya && x.rol !== 'egasi' ? ' · 💰 oyliklarni ko\'radi' : '') + '</div></div></div>' +
      (x.rol === 'egasi' ? '' : '<div class="chiplar">' + tugma(x, '5skills', '🟦 5skills') + tugma(x, 'jis', '🟩 JIS') + tugma(x, 'ikki', 'Ikkalasi') +
        (x.holat === 'faol' && x.s5 ? '<button class="chip' + (x.moliya ? ' on' : '') + '" data-xodim="' + e(x.tgId) + '" data-l="ozgarmasin" data-oylik="' + (x.moliya ? '0' : '1') + '">💰 Oylik ' + (x.moliya ? 'ochiq' : 'yopiq') + '</button>' : '') +
        (x.holat === 'kutmoqda' ? '<button class="chip" data-xodim="' + e(x.tgId) + '" data-l="rad">❌ Rad</button>'
          : x.holat === 'faol' ? '<button class="chip" data-xodim="' + e(x.tgId) + '" data-l="yoq">O\'chirish</button>' : '') + '</div>') +
    '</div>';
  const kut = L.filter(x => x.holat === 'kutmoqda').length;
  return '<div class="kontent">' +
    '<div class="bolim"><div class="sar"><h2>Xodimlar</h2><span class="son">' + L.filter(x => x.holat === 'faol').length + ' ta faol' + (kut ? ' · ' + kut + ' ta kutmoqda' : '') + '</span></div>' +
      '<div class="kichik">Yangi xodim qo\'shish: u Papa Karlo botini ochib /start bossin. So\'rov shu yerda va Telegram\'da tugmalar bilan chiqadi. ' +
      'Chatda ham "Mansur akaga JIS\'ni och" deb yozish mumkin. Oylik va xarajatlarni faqat siz va "💰 Oylik ochiq" qilingan xodimlar ko\'radi (5skills).</div></div>' +
    '<div id="k-xabar"></div>' +
    '<div class="oq">' + (L.length ? L.map(karta).join('') : '<div class="bosh-quti">Hali hech kim yo\'q.</div>') + '</div>' +
    '<div class="bolim" style="margin-top:20px"><div class="sar"><h2>Kirgan qurilmalar</h2><span class="son">' + Q.length + ' ta</span></div>' +
      '<div class="kichik">Telegram\'siz (rabochiy stoldagi ilova orqali) kirgan telefonlar. Har biri 30 kun amal qiladi.</div></div>' +
    '<div class="oq">' + (Q.length ? Q.map(q => '<div class="band" style="justify-content:space-between;gap:8px"><div><b>' + e(q.ism) + '</b> · ' + e(q.qurilma) +
        '<div class="kichik">Kirgan: ' + e(q.sana) + ' · muddati: ' + e(q.muddat) + '</div></div>' +
        '<button class="chip" data-qurilma="' + e(q.id) + '">Chiqarish</button></div>').join('') : '<div class="bosh-quti">Hali yo\'q.</div>') + '</div>' +
  '</div>';
});

PK.ulash_xodimlar = function () {
  const { e } = PK;
  document.querySelectorAll('[data-qurilma]').forEach(b => b.onclick = async () => {
    if (!confirm('Bu qurilmani chiqarasizmi? U qayta kirishi kerak bo\'ladi.')) return;
    b.disabled = true;
    try { const r = await PK.api('qurilma_ochir', { id: b.dataset.qurilma }); if (!r.ok) throw new Error(r.xato); }
    catch (err) { document.getElementById('k-xabar').innerHTML = '<div class="xato">' + e(err.message) + '</div>'; }
    PK.yangila();
  });
  document.querySelectorAll('[data-xodim]').forEach(b => b.onclick = async () => {
    const x = document.getElementById('k-xabar');
    if (b.dataset.l === 'yoq' && !confirm('Kirishni o\'chirasizmi?')) return;
    document.querySelectorAll('[data-xodim]').forEach(t => t.disabled = true);
    try {
      const r = await PK.api('xodim_ruxsat', Object.assign({ id: b.dataset.xodim, l: b.dataset.l }, b.dataset.oylik ? { oylik: b.dataset.oylik } : {}));
      if (!r.ok) throw new Error(r.xato);
      x.innerHTML = '<div class="bosh-quti">✅ ' + e(r.matn) + '</div>';
    } catch (err) { x.innerHTML = '<div class="xato">' + e(err.message) + '</div>'; }
    PK.yangila();
  });
};
