// ⚙️ Sozlamalar oynasi (o'ng yuqori burchak): til, Papa Karlo ovozi, ovozli javob rejimi. Har kim o'zi uchun (58_Sozlama.gs).
(function () {
  const { e, api } = PK;
  let pleer = null, pleerBtn = null;
  const tingla = (b, url) => {
    if (pleer) { pleer.pause(); if (pleerBtn) pleerBtn.textContent = '▶️'; }
    if (pleerBtn === b) { pleer = null; pleerBtn = null; return; }
    pleer = new Audio(url); pleerBtn = b; b.textContent = '⏸';
    pleer.onended = () => { b.textContent = '▶️'; pleer = null; pleerBtn = null; };
    pleer.play().catch(() => { b.textContent = '▶️'; });
  };
  const yop = () => { if (pleer) pleer.pause(); pleer = null; pleerBtn = null; const o = document.getElementById('sozOyna'); if (o) o.remove(); document.body.style.overflow = ''; };

  async function och() {
    yop();
    document.body.insertAdjacentHTML('beforeend', '<div id="sozOyna" class="soz-fon"><div class="soz-oyna" role="dialog" aria-label="Sozlamalar"><div class="soz-bosh"><h2>Sozlamalar</h2>' +
      '<button class="soz-yop" aria-label="Yopish">✕</button></div><div id="sozIch"><div class="yuklanmoqda">Yuklanmoqda…</div></div></div></div>');
    document.body.style.overflow = 'hidden';
    const fon = document.getElementById('sozOyna');
    fon.onclick = ev => { if (ev.target === fon) yop(); };
    fon.querySelector('.soz-yop').onclick = yop;
    let r;
    try { r = await api('sozlama'); } catch (err) { r = { ok: false, xato: err.message }; }
    if (!document.getElementById('sozIch')) return;
    if (!r.ok) { document.getElementById('sozIch').innerHTML = '<div class="xato">' + e(r.xato) + '</div>'; return; }
    chiz(r);
  }

  function chiz(r) {
    const S = r.sozlama, joy = document.getElementById('sozIch');
    const g = { erkak: 'Erkak ovozlar', ayol: 'Ayol ovozlar', '': 'Boshqa' };
    const ovoz = !r.ovozUlangan ? '<div class="kichik">Ovozlar ro\'yxati uchun VoiceLab kaliti kerak (Script Properties → VOICELAB_KEY).</div>'
      : r.xato ? '<div class="xato">' + e(r.xato) + '</div>'
      : '<div class="ov-royxat"><div class="ov-qator"><button class="chip-och ov-tanla' + (!S.ovoz ? ' on' : '') + '" data-ov="">Avtomatik (birinchi erkak ovozi)</button></div>' +
        Object.keys(g).map(j => { const L = r.ovozlar.filter(v => v.jins === j); return L.length ? '<div class="ov-guruh">' + g[j] + '</div>' + L.map(v => '<div class="ov-qator"><button class="chip-och ov-tanla' + (S.ovoz === v.nom ? ' on' : '') + '" data-ov="' + e(v.nom) + '">' + e(v.nom) + '</button>' +
          (v.izoh ? '<span class="kichik">' + e(v.izoh) + '</span>' : '') + (v.namuna ? '<button class="ov-tingla" data-tingla="' + e(v.namuna) + '" aria-label="' + e(v.nom) + ' ovozini tinglash">▶️</button>' : '') + '</div>').join('') : ''; }).join('') + '</div>';
    joy.innerHTML =
      '<div class="soz-bolim"><div class="soz-nom">Til</div><div class="chiplar">' + r.tillar.map(t => '<button class="chip-och ov-tanla' + (S.til === t.kod ? ' on' : '') + '" data-til="' + t.kod + '" lang="' + t.kod + '">' + e(t.nom) + '</button>').join('') + '</div>' +
        '<div class="kichik">Ilova va Papa Karloning javoblari shu tilda bo\'ladi.</div></div>' +
      '<div class="soz-bolim"><div class="soz-nom">Papa Karlo ovozi</div><div class="kichik">Botdagi ovozli javoblar shu ovozda bo\'ladi. ▶️ — tinglash.</div>' + ovoz + '</div>' +
      '<div class="soz-bolim"><div class="soz-nom">Ovozli javob</div><div class="chiplar" style="flex-wrap:wrap">' +
        [['ovozga', 'Faqat ovozli xabarimga'], ['doim', 'Har doim ovoz bilan ham']].map(x => '<button class="chip-och ov-tanla' + (S.rejim === x[0] ? ' on' : '') + '" data-rejim="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' +
        '<div class="kichik">Matnli javob ostida 🔊 tugmasi baribir bo\'ladi.</div></div>' +
      '<div id="sozXabar" class="kichik" style="min-height:18px"></div>';
    const xabar = t => { const x = document.getElementById('sozXabar'); if (x) x.textContent = t; };
    const saqla = async (q, keyin) => {
      xabar('Saqlanyapti…');
      try {
        const j = await api('sozlama_saqla', q);
        if (!j.ok) { xabar(j.xato); return; }
        r.sozlama = j.sozlama; xabar('✓ Saqlandi'); if (keyin) await keyin(j);
      } catch (err) { xabar(err.message); }
    };
    joy.querySelectorAll('[data-til]').forEach(b => b.onclick = () => saqla({ til: b.dataset.til }, async j => {
      PK.tilQoy(j.sozlama.til);
      const n = await api('sozlama', { til: j.sozlama.til }).catch(() => null);   // ovozlar yangi tilda
      if (n && n.ok && document.getElementById('sozIch')) chiz(n);
      PK.yangila();
    }));
    joy.querySelectorAll('[data-ov]').forEach(b => b.onclick = () => saqla({ ovoz: b.dataset.ov }, () => {
      joy.querySelectorAll('[data-ov]').forEach(x => x.classList.toggle('on', x === b));
    }));
    joy.querySelectorAll('[data-rejim]').forEach(b => b.onclick = () => saqla({ rejim: b.dataset.rejim }, () => {
      joy.querySelectorAll('[data-rejim]').forEach(x => x.classList.toggle('on', x === b));
    }));
    joy.querySelectorAll('[data-tingla]').forEach(b => b.onclick = () => tingla(b, b.dataset.tingla));
  }

  PK.sozlamaOch = och;
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') yop(); });
})();
