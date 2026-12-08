// TAHLIL sahifasi: Papa Karlo internetdan bozor va raqobatchilarni o'rganadi. Faqat Asror tugma bosganda ishlaydi.
PK.sahifa('tahlil', function (d) {
  const { e, holat } = PK;
  const ruxsat = (holat.foydalanuvchi && holat.foydalanuvchi.loyihalar) || [];
  const loy = holat.loyiha === 'hammasi' ? ruxsat : [holat.loyiha];
  const nom = l => l === 'jis' ? 'JIS' : l;
  const bezak = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const L = d.elementlar || [];

  const tugmalar = d.egasi ? '<div class="k-reja">' + [].concat.apply([], loy.map(l => d.turlar.map(t =>
    '<button class="knopka asosiy" data-tahlil="' + e(l) + '" data-tur="' + e(t.id) + '">' + e(t.nom) + ': ' + e(nom(l)) + '</button>'))).join('') + '</div>' : '';

  const karta = (x, i) => '<details class="k-karta tahlil"' + (i === 0 ? ' open' : '') + '><summary><div class="k-tepa"><span class="kichik">' + e(x.sana) + '</span><span class="nishon">' + e(nom(x.loyiha)) + '</span></div>' +
      '<div class="k-mavzu">' + e(x.turNomi) + '</div></summary>' +
      '<div class="tahlil-matn">' + bezak(x.matn) + '</div>' +
      (x.manbalar.length ? '<div class="manbalar"><span class="kichik">Manbalar</span>' + x.manbalar.map(m => '<a href="' + e(m.url) + '" target="_blank" rel="noopener">' + e(m.nom) + '</a>').join('') + '</div>' : '') +
    '</details>';

  return '<div class="kontent">' +
    '<div class="bolim"><div class="sar"><h2>Tahlil</h2><span class="son">' + L.length + ' ta</span></div>' +
      '<div class="kichik">Papa Karlo internetdan raqobatchilar, narxlar va sharhlarni o\'rganib, "biz qayerdamiz" va takliflarni yozadi. Bitta tahlil 1–2 daqiqa davom etadi.</div>' + tugmalar + '</div>' +
    '<div id="k-xabar"></div>' +
    (L.length ? '<div class="k-royxat">' + L.map(karta).join('') + '</div>'
      : '<div class="oq"><div class="bosh-quti">Hali tahlil yo\'q.' + (d.egasi ? ' Yuqoridagi tugmalardan birini bosing.' : '') + '</div></div>') +
  '</div>';
});

PK.ulash_tahlil = function () {
  const { e } = PK;
  document.querySelectorAll('[data-tahlil]').forEach(b => b.onclick = async () => {
    const x = document.getElementById('k-xabar');
    document.querySelectorAll('.kontent button').forEach(t => t.disabled = true);
    b.textContent = 'Papa Karlo internetni o\'rganyapti… (1–2 daqiqa)';
    try {
      const r = await PK.api('tahlil_yoz', { p: b.dataset.tahlil, t: b.dataset.tur });
      if (!r.ok) throw new Error(r.xato);
      PK.yangila();
    } catch (err) {
      x.innerHTML = '<div class="xato">' + e(err.message) + '</div>';
      PK.yangila();
    }
  });
};
