// BOSH sahifa: 4 ta raqam, "Tasdiqingizni kutmoqda", "Diqqat talab qiladi", bugungi vazifalar, savol qatori.
PK.sahifa('bosh', function (d) {
  const { e, fmt, qisqa, farq, davrTugmalari } = PK;
  const R = d.raqamlar;
  const tF = farq(R.tushum.ozg), lF = farq(R.lid.ozg);
  const oyMatn = R.oy.reja ? (R.oy.foiz !== null ? String(R.oy.foiz).replace('.', ',') + '% reja' : '') + ' · reja ' + qisqa(R.oy.reja) : (farq(R.oy.ozg).t ? farq(R.oy.ozg).t + ' o\'tgan oyga nisbatan' : '');
  const raqam = (nom, qiy, farqMatn, klass) => '<div class="raqam"><div class="nom">' + e(nom) + '</div><div class="qiy">' + qiy + '</div><div class="farq ' + (klass || '') + '">' + e(farqMatn || '') + '</div></div>';
  const S = R.savdo;   // savdo loyihasi (Nurli3d) tanlangan
  const kartalar = S ?
    raqam('Buyurtmalar', fmt(S.tanlangan.soni) + ' ta', qisqa(S.tanlangan.summa) + ' so\'m' + (S.tanlangan.bekor ? ' · bekor ' + S.tanlangan.bekor : '')) +
    raqam('Tushum (to\'langan)', qisqa(S.tanlangan.tushum), 'hafta: ' + qisqa(S.hafta.tushum) + ' · oy: ' + qisqa(S.oy.tushum)) +
    raqam('Foyda', S.tanlangan.foyda === null ? '—' : qisqa(S.tanlangan.foyda), S.tanlangan.foyda === null ? 'tannarx kiritilmagan' : (S.tanlangan.foydaToliq ? 'oy: ' + qisqa(S.oy.foyda || 0) : 'ba\'zi tannarx yo\'q'), S.tanlangan.foyda === null ? 'past' : '') +
    raqam('Ochiq buyurtmalar', fmt(S.ochiqSoni) + ' ta', 'oy: ' + fmt(S.oy.soni) + ' ta · ' + qisqa(S.oy.summa) + ' so\'m')
    : raqam(d.davr.tur === 'bugun' ? 'Bugungi tushum' : 'Tushum', qisqa(R.tushum.qiymat), (tF.t ? tF.t + ' ' : '') + d.davr.solNom + ': ' + qisqa(R.tushum.oldingi), tF.k) +
    raqam('Oy tushumi', qisqa(R.oy.qiymat), oyMatn, R.oy.foiz !== null ? '' : farq(R.oy.ozg).k) +
    raqam('Yangi o\'quvchi / shartnoma', fmt(R.yangi.qiymat), 'oy boshidan: ' + fmt(R.yangi.oy)) +
    raqam('Lidlar → natija', fmt(R.lid.qiymat) + ' → ' + fmt(R.lid.natija), (lF.t ? lF.t + ' · ' : '') + (R.lid.qiymat ? Math.round(R.lid.natija / R.lid.qiymat * 100) + '% konversiya' : ''), lF.k);

  const diqqat = (d.diqqat || []).length
    ? d.diqqat.map(x => '<div class="band"><span class="nuqta ' + (x.daraja === 'qizil' ? 'qizil' : '') + '"></span><div style="flex-grow:1">' + e(x.matn) + '</div></div>').join('')
    : '<div class="bosh-quti">Hozircha muammo yo\'q.</div>';

  const TUR = { reels: 'Reels', post: 'Post', stories: 'Stories' };
  const tk = d.tasdiqKutmoqda || [];
  const tasdiq = tk.length
    ? tk.map(x => '<a class="band havola" href="#kontent"><span class="nuqta"></span><div style="flex-grow:1"><b>' + e(TUR[x.tur] || x.tur) + ' ssenariysi:</b> ' + e(x.mavzu) +
        ' <span class="kichik">· ' + e(PK.nom(x.loyiha)) + ', ' + e(x.sana.slice(8) + '.' + x.sana.slice(5, 7)) + '</span></div><span class="kichik">›</span></a>').join('')
    : '<div class="bosh-quti">Hozircha tasdiq kutayotgan narsa yo\'q.</div>';

  // belgi vazifa matni bo'yicha saqlanadi (loyiha almashganda tartib o'zgaradi)
  const vKalit = v => (v.kim || '') + '|' + (v.nima || '');
  const bajarildi = JSON.parse(localStorage.getItem('pk_vazifa_' + d.davr.bugun) || '{}');
  let vazifalar = (d.vazifalar || []).length
    ? d.vazifalar.map(v => '<label class="band vazifa"><input type="checkbox" data-vazifa="' + e(vKalit(v)) + '"' + (bajarildi[vKalit(v)] ? ' checked' : '') + '><span style="flex-grow:1">' + (v.kim ? '<span class="kim">' + e(v.kim) + '</span> — ' : '') + e(v.nima) + (v.muddat ? ' <span class="kichik">· ' + e(v.muddat) + '</span>' : '') + '</span></label>').join('') +
      '<div class="kichik" style="padding:8px 0 10px">Manba: Karl\'ning oxirgi hisoboti</div>'
    : '<div class="bosh-quti">Karl hisobotida bugungi vazifa yo\'q.</div>';

  if (S) vazifalar = S.ochiq.length
    ? S.ochiq.map(x => '<div class="band"><span class="nuqta' + (x.holat === 'tolandi' ? ' qizil' : '') + '"></span><div style="flex-grow:1"><b>' + e(x.id) + '</b> · ' + e(x.mijoz) + ' — ' + e(x.mahsulot) + (x.soni > 1 ? ' × ' + x.soni : '') +
        ' <span class="kichik">· ' + e(x.holatNomi) + ' · ' + qisqa(x.jami) + '</span></div></div>').join('') +
      '<div class="kichik" style="padding:8px 0 10px">Holatni chatda o\'zgartiring: "B3 printda", "B3 Yandex\'ga berildi"</div>'
    : '<div class="bosh-quti">Ochiq buyurtma yo\'q.</div>';

  return '<div class="ikki">' +
    '<div class="chap">' +
      '<div class="bolim"><div class="sar"><h2>' + e(d.davr.nom) + '</h2>' + davrTugmalari() + '</div><div class="raqamlar">' + kartalar + '</div></div>' +
      '<div class="bolim"><div class="sar"><h2>Tasdiqingizni kutmoqda</h2><span class="son">' + tk.length + ' ta</span></div><div class="oq">' + tasdiq + '</div></div>' +
      '<div class="bolim"><div class="sar"><h2>Diqqat talab qiladi</h2><span class="son">' + (d.diqqat || []).length + ' ta</span></div><div class="oq">' + diqqat + '</div></div>' +
    '</div>' +
    '<div class="ong">' +
      '<div class="bolim"><h2>' + (S ? 'Ochiq buyurtmalar' : 'Bugungi vazifalar') + '</h2><div class="oq">' + vazifalar + '</div></div>' +
      '<form class="sorov" id="savolForma"><label for="savol" style="position:absolute;left:-9999px">Papa Karlo\'dan so\'rash</label><input id="savol" placeholder="Papa Karlo\'dan so\'rang…" autocomplete="off" enterkeyhint="send">' +
        '<button type="submit" class="mik" aria-label="Yuborish"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '</div></div>';
});

PK.ulash_bosh = function (d) {
  const f = document.getElementById('savolForma');
  if (f) f.onsubmit = ev => {
    ev.preventDefault();
    const m = document.getElementById('savol').value.trim();
    if (m) sessionStorage.setItem('pk_savol', m);
    location.hash = '#chat';
  };
  document.querySelectorAll('[data-vazifa]').forEach(c => c.onchange = () => {
    const k = 'pk_vazifa_' + d.davr.bugun, o = JSON.parse(localStorage.getItem(k) || '{}');
    o[c.dataset.vazifa] = c.checked;
    localStorage.setItem(k, JSON.stringify(o));
  });
};
