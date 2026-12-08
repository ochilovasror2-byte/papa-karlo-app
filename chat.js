// Papa Karlo CHATI: personaj yoki savol qatori bosilganda ochiladi (#chat).
// Tarix serverda ("Suhbatlar" varag'i), telefonda esa tez ochilishi uchun nusxasi saqlanadi.
(function () {
  const { e } = PK;
  const TEZKOR = ['Bugun qanday?', 'Oylik reja qanday ketyapti?', 'Kim qarzdor?', 'Sotuvchilar reytingi', 'Davomat qanday?', 'Nimaga e\'tibor beray?'];
  const KESH = 'pk_chat';
  let xabarlar = [], band = false;

  // **qalin** va "• " ro'yxatli oddiy matn → xavfsiz HTML
  const bezak = t => e(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');

  function pufak(x) {
    if (x.kim === 'kutish') return '<div class="pufak papa kutish"><span></span><span></span><span></span><em id="kutishMatn">' + e(x.holat || 'Papa Karlo o\'ylayapti…') + '</em></div>';
    if (x.kim === 'xato') return '<div class="pufak xato">' + e(x.matn) + (x.savol ? ' <button class="qayta" data-qayta>Qayta yuborish</button>' : '') + '</div>';
    return '<div class="pufak ' + (x.kim === 'men' ? 'men' : 'papa') + '">' + bezak(x.matn) + (x.vaqt ? '<small>' + e(x.vaqt) + '</small>' : '') + '</div>';
  }

  function chizRoyxat() {
    const el = document.getElementById('xabarlar');
    if (!el) return;
    el.innerHTML = xabarlar.length ? xabarlar.map(pufak).join('')
      : '<div class="chat-salom"><div class="personaj katta" style="width:96px;height:96px">' + window.PK_PERSONAJ + '</div><b>Assalomu alaykum!</b><span>Loyihalar bo\'yicha istalgan savolni bering: tushum, reja, lidlar, qarzlar, davomat, sotuvchilar.</span></div>';
    el.querySelectorAll('[data-qayta]').forEach(b => b.onclick = () => { const x = xabarlar.pop(); xabarlar.pop(); yubor(x.savol); });
    window.scrollTo(0, document.body.scrollHeight);
  }

  function saqla() {
    try { localStorage.setItem(KESH, JSON.stringify({ kun: new Date().toDateString(), xabarlar: xabarlar.filter(x => x.kim === 'men' || x.kim === 'papa') })); } catch (x) { }
  }

  async function yubor(matn) {
    matn = String(matn || '').trim();
    if (!matn || band) return;
    band = true;
    xabarlar.push({ kim: 'men', matn: matn, vaqt: new Date().toTimeString().slice(0, 5) });
    xabarlar.push({ kim: 'kutish' });
    chizRoyxat(); tugmalar();
    document.body.classList.add('oylayapti');
    // kutish paytida server nima qilayotganini so'rab turamiz
    const kut = xabarlar[xabarlar.length - 1], boshVaqt = Date.now();
    const kuzat = setInterval(async () => {
      try {
        const h = await PK.api('chat_holat');
        const s = Math.round((Date.now() - boshVaqt) / 1000);
        if (h.ok && h.holat && band) {
          kut.holat = h.holat + ' · ' + s + ' s';
          const el = document.getElementById('kutishMatn');
          if (el) el.textContent = kut.holat;
        }
      } catch (x) { }
    }, 2500);
    try {
      const r = await PK.api('chat', { m: matn });
      clearInterval(kuzat);
      xabarlar.pop();
      if (!r.ok) {
        if (r.tgId || /telegram|imzo/i.test(r.xato || '')) return PK.kirishOynasi(r);
        xabarlar.push({ kim: 'xato', matn: r.xato || 'Xato', savol: matn });
      } else xabarlar.push({ kim: 'papa', matn: r.javob, vaqt: r.vaqt });
    } catch (err) {
      clearInterval(kuzat);
      xabarlar.pop();
      xabarlar.push({ kim: 'xato', matn: 'Ulanib bo\'lmadi: ' + err.message, savol: matn });
    }
    band = false;
    document.body.classList.remove('oylayapti');
    saqla(); chizRoyxat(); tugmalar();
  }

  function tugmalar() {
    const y = document.getElementById('chatYubor');
    if (y) y.disabled = band;
  }

  async function och() {
    let eski = null;
    try { eski = JSON.parse(localStorage.getItem(KESH) || 'null'); } catch (x) { }
    xabarlar = eski && eski.kun === new Date().toDateString() ? eski.xabarlar : [];
    document.getElementById('sahifa').innerHTML =
      '<div class="chat">' +
        '<div class="chat-sar"><h2>Papa Karlo bilan suhbat' + (PK.holat.loyiha !== 'hammasi' ? ' <span class="kichik">· ' + e(PK.holat.loyiha === 'jis' ? 'JIS' : PK.holat.loyiha) + '</span>' : '') + '</h2><button class="knopka" id="chatYangi" style="padding:0 12px">Yangi suhbat</button></div>' +
        '<div id="xabarlar" class="xabarlar" aria-live="polite"></div>' +
        '<div class="chat-past">' +
          '<div class="tezkor">' + TEZKOR.map(t => '<button class="chip-och" data-tez="' + e(t) + '">' + e(t) + '</button>').join('') + '</div>' +
          '<form class="sorov faol" id="chatForma"><label for="chatSavol" style="position:absolute;left:-9999px">Savol</label>' +
            '<textarea id="chatSavol" rows="1" placeholder="Savol yozing…" maxlength="1500" enterkeyhint="send"></textarea>' +
            '<button type="submit" id="chatYubor" class="mik" aria-label="Yuborish"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>' +
          '</form>' +
          '<div class="kichik" style="text-align:center">Papa Karlo jadvallarga yozmaydi va xabar yubormaydi. Kontentni esa o\'zi tahrirlay oladi.</div>' +
        '</div>' +
      '</div>';
    chizRoyxat();
    const ta = document.getElementById('chatSavol');
    const jonat = () => { const m = ta.value; ta.value = ''; ta.style.height = ''; yubor(m); };
    document.getElementById('chatForma').onsubmit = ev => { ev.preventDefault(); jonat(); };
    ta.onkeydown = ev => { if (ev.key === 'Enter' && !ev.shiftKey && window.matchMedia('(pointer:fine)').matches) { ev.preventDefault(); jonat(); } };
    ta.oninput = () => { ta.style.height = ''; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; };
    document.querySelectorAll('[data-tez]').forEach(b => b.onclick = () => yubor(b.dataset.tez));
    document.getElementById('chatYangi').onclick = async () => {
      if (band) return;
      xabarlar = []; saqla(); chizRoyxat();
      try { await PK.api('chat_yangi'); } catch (x) { }
    };

    const savol = sessionStorage.getItem('pk_savol');
    sessionStorage.removeItem('pk_savol');
    if (savol) return yubor(savol);

    // serverdagi tarix bilan solishtirish (boshqa qurilmadan yozilgan bo'lishi mumkin)
    try {
      const r = await PK.api('chat_tarix');
      if (r.ok && !band && location.hash === '#chat') { xabarlar = r.xabarlar; saqla(); chizRoyxat(); }
      else if (!r.ok && (r.tgId || /telegram|imzo/i.test(r.xato || ''))) PK.kirishOynasi(r);
    } catch (x) { }
  }

  PK.chat = { och };
})();
