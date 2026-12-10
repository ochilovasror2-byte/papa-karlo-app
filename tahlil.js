// TAHLIL sahifasi: Papa Karlo internetdan bozor va raqobatchilarni o'rganadi. Faqat Asror tugma bosganda ishlaydi.
// Tahlil fonda bajariladi (bir necha daqiqa): tayyor bo'lguncha sahifa o'zi yangilanib turadi.
PK.sahifa('tahlil', function (d) {
  const { e, holat } = PK;
  const ruxsat = (holat.foydalanuvchi && holat.foydalanuvchi.loyihalar) || [];
  const loy = holat.loyiha === 'hammasi' ? ruxsat : [holat.loyiha];
  const nom = l => l === 'jis' ? 'JIS' : l;
  const bezak = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const L = d.elementlar || [], R = d.raqobatchilar || [];
  const band = L.filter(x => x.holat === 'jarayonda').map(x => x.loyiha + '|' + x.tur);

  const tugmalar = d.egasi ? '<div class="k-reja">' + [].concat.apply([], loy.map(l => d.turlar.map(t => {
    const ish = band.indexOf(l + '|' + t.id) !== -1;
    return '<button class="knopka asosiy" data-tahlil="' + e(l) + '" data-tur="' + e(t.id) + '"' + (ish ? ' disabled' : '') + '>' +
      (ish ? 'Tayyorlanmoqda… ' : '') + e(t.nom) + ': ' + e(nom(l)) + '</button>';
  }))).join('') + '</div>' : '';

  const raqobat = d.egasi ? '<div class="bolim"><div class="sar"><h2>Raqobatchilar</h2><span class="son">' + R.length + ' ta</span></div>' +
    '<div class="kichik">Instagram, Telegram yoki sayt havolasini qo\'shing — "Raqobatchilarni o\'rganish" ularni ochib o\'rganadi. Telegram ochiq kanallari to\'liq o\'qiladi; Instagram kirishsiz kam narsa ko\'rsatadi, shuning uchun Papa Karlo uni internetdan qidirib to\'ldiradi.</div>' +
    (R.length ? '<div class="royxat">' + R.map(x => '<div><span>' + e(x.nom) + ' <span class="kichik">· ' + e(nom(x.loyiha)) + '</span><br><a class="kichik" href="' + e(x.havola) + '" target="_blank" rel="noopener">' + e(x.havola.replace(/^https:\/\/(www\.)?/, '')) + '</a></span>' +
      '<button class="knopka" data-raq-ochir="' + e(x.id) + '" style="padding:0 10px" aria-label="O\'chirish">✕</button></div>').join('') + '</div>' : '') +
    '<form class="byudjet" id="raqForma">' +
      (loy.length > 1 ? '<select name="p">' + loy.map(l => '<option value="' + e(l) + '">' + e(nom(l)) + '</option>').join('') + '</select>' : '<input type="hidden" name="p" value="' + e(loy[0] || '') + '">') +
      '<input name="nom" placeholder="Nomi" maxlength="80" style="width:130px">' +
      '<input name="havola" placeholder="instagram.com/… yoki t.me/…" required style="flex-grow:1;min-width:180px">' +
      '<button class="knopka" type="submit" style="padding:0 12px">Qo\'shish</button></form></div>' : '';

  const karta = (x, i) => x.holat === 'jarayonda'
    ? '<div class="k-karta tahlil"><div class="k-tepa"><span class="kichik">' + e(x.sana) + '</span><span class="nishon">' + e(nom(x.loyiha)) + '</span></div>' +
      '<div class="k-mavzu">' + e(x.turNomi) + '</div><div class="kichik">Papa Karlo internetni o\'rganyapti… Odatda 2–10 daqiqa. Sahifani yopsangiz ham davom etadi.</div></div>'
    : '<details class="k-karta tahlil"' + (i === 0 ? ' open' : '') + '><summary><div class="k-tepa"><span class="kichik">' + e(x.sana) + '</span><span class="nishon">' + e(nom(x.loyiha)) + '</span></div>' +
      '<div class="k-mavzu">' + e(x.turNomi) + (x.holat === 'xato' ? ' — bajarilmadi' : '') + '</div></summary>' +
      (x.holat === 'xato' ? '<div class="xato">' + e(x.matn) + '</div>' : '<div class="tahlil-matn">' + bezak(x.matn) + '</div>') +
      (x.manbalar.length ? '<div class="manbalar"><span class="kichik">Manbalar</span>' + x.manbalar.map(m => '<a href="' + e(m.url) + '" target="_blank" rel="noopener">' + e(m.nom) + '</a>').join('') + '</div>' : '') +
    '</details>';

  return '<div class="kontent">' +
    '<div class="bolim"><div class="sar"><h2>Tahlil</h2><span class="son">' + L.length + ' ta</span></div>' +
      '<div class="kichik">Papa Karlo internetdan raqobatchilar, narxlar va sharhlarni o\'rganib, "biz qayerdamiz" va takliflarni yozadi. Tahlil fonda bajariladi, odatda 2–10 daqiqa.</div>' + tugmalar + '</div>' +
    '<div id="k-xabar">' + (PK.tahlilXato ? '<div class="xato">' + e(PK.tahlilXato) + '</div>' : '') + '</div>' +
    raqobat +
    (L.length ? '<div class="k-royxat">' + L.map(karta).join('') + '</div>'
      : '<div class="oq"><div class="bosh-quti">Hali tahlil yo\'q.' + (d.egasi ? ' Yuqoridagi tugmalardan birini bosing.' : '') + '</div></div>') +
  '</div>';
});

PK.ulash_tahlil = function (d) {
  const xato = m => { PK.tahlilXato = m; const x = document.getElementById('k-xabar'); if (x) x.innerHTML = m ? '<div class="xato">' + PK.e(m) + '</div>' : ''; };
  // Tahlil fonda: tayyor bo'lguncha har 20 soniyada yangilanadi (faqat shu sahifada turganda)
  clearTimeout(PK.tahlilTaymer);
  if (d.jarayonda) PK.tahlilTaymer = setTimeout(() => { if ((location.hash || '') === '#tahlil') PK.yangila(); }, 20000);

  document.querySelectorAll('[data-tahlil]').forEach(b => b.onclick = async () => {
    document.querySelectorAll('[data-tahlil]').forEach(t => t.disabled = true);
    b.textContent = 'Navbatga qo\'yilmoqda…';
    try {
      const r = await PK.api('tahlil_yoz', { p: b.dataset.tahlil, tur: b.dataset.tur });
      if (!r.ok) throw new Error(r.xato);
      PK.tahlilXato = '';
    } catch (err) { PK.tahlilXato = err.message; }
    PK.yangila();
  });

  const f = document.getElementById('raqForma');
  if (f) f.onsubmit = async ev => {
    ev.preventDefault();
    const b = f.querySelector('button'); b.disabled = true; b.textContent = 'Saqlanmoqda…';
    try {
      const r = await PK.api('raqobatchi_qosh', { p: f.p.value, nom: f.nom.value, havola: f.havola.value });
      if (!r.ok) throw new Error(r.xato);
      xato(''); PK.yangila();
    } catch (err) { b.disabled = false; b.textContent = 'Qo\'shish'; xato(err.message); }
  };
  document.querySelectorAll('[data-raq-ochir]').forEach(b => b.onclick = async () => {
    if (!confirm('Bu raqobatchini ro\'yxatdan olib tashlaysizmi?')) return;
    b.disabled = true;
    try {
      const r = await PK.api('raqobatchi_ochir', { id: b.dataset.raqOchir });
      if (!r.ok) throw new Error(r.xato);
      PK.yangila();
    } catch (err) { b.disabled = false; xato(err.message); }
  });
};
