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
    if (x.holat === 'ssenariy') return '<button class="knopka yashil" data-holat="tasdiq" data-id="' + id + '">✅ Tasdiqlash</button><button class="knopka" data-qayta="' + id + '">Qayta yozish</button><button class="knopka" data-holat="rad" data-id="' + id + '">Rad etish</button>';
    if (x.holat === 'tasdiq') return '<button class="knopka" data-korish="' + id + '">Ssenariyni ko\'rish</button>';
    if (x.holat === 'rad') return '<button class="knopka" data-holat="reja" data-id="' + id + '">Qaytarish</button>';
    return '';
  };

  const karta = (x) => '<div class="k-karta h-' + e(x.holat) + '">' +
    '<div class="k-tepa"><span class="kichik">' + sanaNom(x.sana) + '</span><span class="nishon tur-' + e(x.tur) + '">' + e(TUR[x.tur] || x.tur) + '</span>' +
      (ruxsat.length > 1 && holat.loyiha === 'hammasi' ? '<span class="nishon">' + e(x.loyiha === 'jis' ? 'JIS' : x.loyiha) + '</span>' : '') +
      '<span class="holat hl-' + e(x.holat) + '">' + e(x.holatNomi) + '</span></div>' +
    '<div class="k-mavzu">' + e(x.mavzu) + '</div>' +
    '<div class="kichik">' + e(x.goya) + (x.maqsad ? ' <i>Maqsad: ' + e(x.maqsad) + '</i>' : '') + '</div>' +
    (x.izoh ? '<div class="kichik">Sizning izohingiz: ' + e(x.izoh) + '</div>' : '') +
    ssenariy(x) +
    '<div class="k-tugmalar">' + tugmalar(x) + (x.ssenariy && x.holat !== 'rad' ? '<button class="knopka" data-rasm="' + e(x.id) + '">🖼 ' + (x.tur === 'reels' ? 'Muqova' : 'Rasmlar') + '</button>' : '') + '</div>' +
    '<div class="rasm-joy" id="rp-' + e(x.id) + '" hidden></div>' +
    '<form class="qayta-forma" id="qf-' + e(x.id) + '" hidden><textarea placeholder="Nimani o\'zgartirish kerak? Masalan: qisqaroq, ko\'proq hazil, o\'quvchi gapirsin…" maxlength="1000"></textarea><button class="knopka asosiy" type="submit">Qayta yozdirish</button></form>' +
  '</div>';

  const reja = d.egasi
    ? '<div class="k-reja">' + rejaLoy.map(l => '<button class="knopka asosiy" data-reja="' + e(l) + '">+ Haftalik reja: ' + e(l === 'jis' ? 'JIS' : l) + '</button>').join('') + '</div>'
    : '';

  return '<div class="kontent">' +
    '<div class="bolim"><div class="sar"><h2>Kontent</h2><span class="son">' + (kutmoqda ? kutmoqda + ' ta tasdiq kutmoqda' : L.length + ' ta') + '</span></div>' +
      '<div class="kichik">Papa Karlo reja va ssenariy yozadi, siz tasdiqlaysiz. Videoni xodim telefonda oladi. Hech narsa o\'zi e\'lon qilinmaydi.</div>' + reja + '</div>' +
    '<div id="k-xabar"></div>' +
    (L.length ? '<div class="k-royxat">' + L.map(karta).join('') + '</div>'
      : '<div class="oq"><div class="bosh-quti">Hali kontent yo\'q.' + (d.egasi ? ' "Haftalik reja" tugmasini bosing: Papa Karlo keyingi 7 kunga g\'oyalar beradi.' : '') + '</div></div>') +
  '</div>';
});

PK.ulash_kontent = function (d) {
  const { e } = PK;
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
  document.querySelectorAll('[data-holat]').forEach(b => b.onclick = async () => {
    if (await ish(b, '…', 'kontent_holat', { id: b.dataset.id, h: b.dataset.holat })) PK.yangila();
  });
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
