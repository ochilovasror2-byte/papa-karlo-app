// VAZIFALAR sahifasi: o'ziga eslatma va xodimlarga vazifa. Papa Karlo muddatni nazorat qiladi va Telegram'da eslatadi.
PK.sahifa('vazifalar', function (d) {
  const { e } = PK;
  const L = d.elementlar || [];
  const tasdiq = L.filter(v => v.holat === 'tasdiq'), faol = L.filter(v => v.holat === 'faol'), tayyor = L.filter(v => v.holat === 'bajarildi');

  const karta = v => '<div class="band vz' + (v.kech ? ' kech' : '') + (v.holat === 'bajarildi' ? ' tayyor' : '') + '">' +
    '<div style="flex-grow:1;min-width:0"><div>' + (v.oz ? '' : '<span class="kim">' + e(v.kimga) + '</span> — ') + e(v.matn) + '</div>' +
      '<div class="kichik">' + (v.holat === 'bajarildi' ? '✅ bajarildi ' + e(v.bajarildi) : (v.muddat ? (v.kech ? '⚠️ muddat o\'tdi: ' : '🕒 ') + e(v.muddat) : 'muddatsiz') +
        (v.holat === 'faol' && v.muddat ? ' · ' + (v.eslatish ? v.eslatish + ' daq oldin eslatadi' : 'vaqtida eslatadi') : '')) +
        (!v.oz && d.egasi && v.izoh ? ' · ' + e(v.izoh) : '') + (!v.oz && !d.egasi && v.kimBerdi ? ' · bergan: ' + e(v.kimBerdi) : '') + '</div></div>' +
    '<div class="vz-tug">' +
      (v.holat === 'tasdiq' ? '<button class="knopka asosiy" data-vz="' + e(v.id) + '" data-h="yubor">Yuborish</button>' : '') +
      (v.holat === 'faol' && (v.meniki || d.egasi) ? '<button class="knopka" data-vz="' + e(v.id) + '" data-h="bajarildi" aria-label="Bajarildi">✅</button>' : '') +
      ((v.holat === 'faol' || v.holat === 'tasdiq') && d.egasi ? '<button class="knopka" data-vz="' + e(v.id) + '" data-h="bekor" aria-label="Bekor qilish">✕</button>' : '') +
    '</div></div>';

  const soatlar = ['08:00', '09:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];
  const forma = '<form class="byudjet vz-forma" id="vzForma">' +
    '<input name="matn" placeholder="Nima qilish kerak?" required maxlength="500" style="flex-basis:100%;width:auto">' +
    (d.egasi ? '<select name="kimga"><option value="men">O\'zimga</option>' + (d.odamlar || []).map(o => '<option value="' + e(o) + '">' + e(o) + '</option>').join('') + '</select>' : '<input type="hidden" name="kimga" value="men">') +
    '<input name="sana" type="date" value="' + e(d.bugun) + '" min="' + e(d.bugun) + '" style="width:auto">' +
    '<input name="soat" type="time" value="' + e(soatlar.filter(s => s > d.vaqt)[0] || '09:00') + '" style="width:110px">' +
    '<select name="esl"><option value="0">Vaqtida eslat</option><option value="15">15 daq oldin</option><option value="30" selected>30 daq oldin</option><option value="60">1 soat oldin</option><option value="1440">1 kun oldin</option></select>' +
    '<button class="knopka asosiy" type="submit" style="padding:0 14px">Saqlash</button></form>' +
    '<div class="kichik" id="vzIzoh" style="margin-top:6px">' + (d.egasi ? 'Xodimni tanlasangiz, "Saqlash" vazifani unga darhol Telegram\'da yuboradi.' : '') + '</div>';

  const bolim = (sar, list, bosh) => list.length ? '<div class="bolim"><div class="sar"><h2>' + sar + '</h2><span class="son">' + list.length + ' ta</span></div>' + list.map(karta).join('') + '</div>' : (bosh || '');

  const A = d.avtomat, son = m => m.pul ? PK.qisqa(m.fakt) + ' / ' + PK.qisqa(m.maqsad) : m.fakt + ' / ' + m.maqsad;
  const avtomat = !A ? '' : '<div class="bolim"><div class="sar"><h2>Avtomat</h2>' +
    '<button class="avt' + (A.yoqilgan ? ' on' : '') + '" id="avtTugma" role="switch" aria-checked="' + A.yoqilgan + '" aria-label="Avtomat"><i></i></button></div>' +
    '<div class="kichik">' + (A.yoqilgan ? 'Yoqilgan: Papa Karlo belgilangan xodimlarga vazifani o\'zi yuboradi.' : 'O\'chirilgan: har bir vazifa sizning "Yuborish" tugmangizni kutadi.') + ' Pul, oylik va jarima haqidagi vazifalar har doim tasdiq kutadi.</div>' +
    (A.xodimlar.length ? '<div class="kichik" style="margin-top:10px">Kimlarga o\'zi yuborsin:</div><div class="chiplar" style="margin-top:6px">' +
      A.xodimlar.map(x => '<button class="chip-och avt-x' + (x.tanlangan ? ' on' : '') + '" data-avt="' + e(x.tgId) + '" aria-pressed="' + x.tanlangan + '">' + (x.tanlangan ? '✓ ' : '') + e(x.ism) + '</button>').join('') + '</div>'
      : '<div class="kichik" style="margin-top:10px">Faol xodim yo\'q. Xodim avval botda /start bosishi kerak.</div>') + '</div>';
  const maqsad = !A ? '' : '<div class="bolim"><div class="sar"><h2>Oylik maqsadlar</h2></div>' + ((d.maqsadlar || []).length
    ? d.maqsadlar.map(m => '<div class="mq"><div class="mq-t"><span>' + e(m.nom) + '</span><b>' + son(m) + ' · ' + m.foiz + '%</b></div><div class="mq-y"><i class="' + (m.foiz < m.oyFoizi ? 'past' : '') + '" style="width:' + Math.min(100, m.foiz) + '%"></i></div></div>').join('') +
      '<div class="kichik">Oyning ' + d.maqsadlar[0].oyFoizi + '% o\'tdi.</div>'
    : '<div class="kichik">Hali qo\'yilmagan. Papa Karloga yozing: "5skills bu oy 30 ta yangi o\'quvchi, tushum 120 mln".</div>') + '</div>';

  return '<div class="kontent">' + avtomat + maqsad +
    '<div class="bolim"><div class="sar"><h2>Yangi vazifa</h2></div>' + forma +
      '<div class="kichik" style="margin-top:8px">Papa Karlo chatida oddiy gap bilan ham yozish mumkin: "Shanba 16:00 da Drujbada bo\'lishim kerak, yarim soat oldin eslat".</div></div>' +
    '<div id="vzXabar"></div>' +
    bolim('Tasdiq kutmoqda', tasdiq) +
    bolim('Faol', faol, '<div class="oq"><div class="bosh-quti">Faol vazifa yo\'q.</div></div>') +
    bolim('Bajarilgan (7 kun)', tayyor) +
  '</div>';
});

PK.ulash_vazifalar = function () {
  const x = document.getElementById('vzXabar');
  const xabar = (m, xato) => { if (x) x.innerHTML = '<div class="' + (xato ? 'xato' : 'bosh-quti') + '" style="margin:12px 0">' + PK.e(m) + '</div>'; };
  const avt = async (b, a, p) => {
    b.disabled = true;
    try { const r = await PK.api(a, p); if (!r.ok) throw new Error(r.xato); PK.vzXabar = r.xabar; PK.yangila(); }
    catch (err) { b.disabled = false; xabar(err.message, true); }
  };
  const at = document.getElementById('avtTugma');
  if (at) at.onclick = () => {
    const yoq = at.getAttribute('aria-checked') !== 'true';
    if (yoq && !confirm('Avtomat yoqilsinmi? Papa Karlo belgilangan xodimlarga vazifani sizdan so\'ramasdan yuboradi.')) return;
    avt(at, 'avtomat', { y: yoq ? '1' : '0' });
  };
  document.querySelectorAll('[data-avt]').forEach(b => b.onclick = () => avt(b, 'avtomat_xodim', { id: b.dataset.avt, y: b.getAttribute('aria-pressed') === 'true' ? '0' : '1' }));
  const f = document.getElementById('vzForma');
  if (f) {
    const izoh = document.getElementById('vzIzoh'), btn = f.querySelector('button');
    const tugma = () => { btn.textContent = f.kimga.value === 'men' ? 'Saqlash' : f.kimga.value + 'ga yuborish'; };
    if (f.kimga.tagName === 'SELECT') { f.kimga.onchange = tugma; tugma(); }
    f.onsubmit = async ev => {
      ev.preventDefault();
      const kimga = f.kimga.value;
      if (kimga !== 'men' && !confirm(kimga + 'ga shu vazifa Telegram\'da yuborilsinmi?\n\n' + f.matn.value)) return;
      btn.disabled = true; btn.textContent = 'Saqlanmoqda…';
      try {
        const r = await PK.api('vazifa_qosh', { matn: f.matn.value, kimga: kimga, sana: f.sana.value, soat: f.soat.value, esl: f.esl.value });
        if (!r.ok) throw new Error(r.xato);
        PK.vzXabar = r.xabar; PK.yangila();
      } catch (err) { btn.disabled = false; tugma(); xabar(err.message, true); }
    };
    if (izoh && PK.vzXabar) { xabar(PK.vzXabar); clearTimeout(PK.vzT); PK.vzT = setTimeout(() => { PK.vzXabar = ''; }, 8000); }
  }
  document.querySelectorAll('[data-vz]').forEach(b => b.onclick = async () => {
    const h = b.dataset.h;
    if (h === 'bekor' && !confirm('Vazifani bekor qilasizmi?')) return;
    b.disabled = true;
    try {
      const r = await PK.api('vazifa_holat', { id: b.dataset.vz, h: h });
      if (!r.ok) throw new Error(r.xato);
      PK.vzXabar = r.xabar; PK.yangila();
    } catch (err) { b.disabled = false; xabar(err.message, true); }
  });
};
