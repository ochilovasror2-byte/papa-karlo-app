// META REKLAMA (Nurli3d) — faqat Asror. Marketing sahifasining o'ng ustunida.
// Yaratish har doim TO'XTATILGAN (PAUSED) holda; pul faqat "Yoqish" bosilib, tasdiqlangandan keyin ketadi.
(function () {
  const usd = n => n === null || n === undefined ? '—' : '$' + (Math.round(n * 100) / 100).toString();
  const HOLAT = { ACTIVE: ['Faol', 'yuq'], PAUSED: ['To\'xtatilgan', ''], CAMPAIGN_PAUSED: ['To\'xtatilgan', ''], ADSET_PAUSED: ['To\'xtatilgan', ''],
    IN_PROCESS: ['Tekshirilmoqda', ''], PENDING_REVIEW: ['Meta tekshiryapti', ''], DISAPPROVED: ['Rad etildi', 'past'], WITH_ISSUES: ['Muammo bor', 'past'], ARCHIVED: ['Arxiv', ''], DELETED: ['O\'chirilgan', ''], TUGADI: ['Muddati tugagan', ''] };

  /** Hisobot sahifasi uchun qisqa natija kartasi (d.reklama — server keshi) */
  PK.reklamaQisqa = function (R) {
    const { e, fmt } = PK;
    if (!R) return '';
    if (R.xato) return '<div class="karta"><h2 style="font-size:17px">Reklama (Meta) · Nurli3d</h2><div class="xato">' + e(R.xato) + '</div></div>';
    if (!R.kampaniyalar || !R.kampaniyalar.length) return '<div class="karta"><h2 style="font-size:17px">Reklama (Meta) · Nurli3d</h2><div class="kichik">Hali kampaniya yo\'q. Marketing → Nurli3d → "Yangi reklama".</div></div>';
    const J = R.jami, faol = R.kampaniyalar.filter(k => k.holat === 'ACTIVE').length;
    return '<div class="karta"><h2 style="font-size:17px">Reklama (Meta) · Nurli3d</h2><div class="kpi">' +
      '<div><div class="nom">Sarflandi</div><div class="qiy">' + usd(J.sarf) + '</div><div class="farq">' + faol + ' ta faol</div></div>' +
      '<div><div class="nom">Direct suhbat</div><div class="qiy">' + fmt(J.suhbat) + '</div><div class="farq">1 ta: ' + usd(J.suhbatNarxi) + '</div></div>' +
      '<div><div class="nom">Qamrov</div><div class="qiy">' + fmt(J.qamrov) + '</div><div class="farq">' + fmt(J.korishlar) + ' ko\'rish</div></div>' +
      '</div><a class="kichik" href="#marketing">Batafsil va to\'xtatish → Marketing</a></div>';
  };

  /** Marketing sahifasidagi joy (keyin PK.reklamaUlash to'ldiradi) */
  PK.reklamaJoy = () => '<div class="karta" id="pkReklama"><h2>Meta reklama</h2><label>Reklama loyihasi <select id="rkProfil" disabled></select></label><div id="rkPanel">Yuklanmoqda…</div></div>';
  PK.reklamaUlash = async function(){
    const select=document.getElementById('rkProfil'),panel=document.getElementById('rkPanel');
    if(!select || !panel) return;
    try{
      const m=await PK.api('reklama_profillar');
      if(!m.ok) throw Error(m.xato);
      select.add(new Option('Loyihani tanlang',''));
      m.profillar.forEach(x=>select.add(new Option(x.nom+' · '+x.id+(x.yozish?'':' (faqat ko‘rish)'),x.id)));
      select.disabled=false;
      select.onchange=()=>{
        const r=m.profillar.find(x=>x.id===select.value);
        panel.replaceChildren();
        if(!r) return;
        const el=document.createElement('div');
        panel.appendChild(el);
        yukla(el,r);
      };
      if(m.profillar.length===1 && PK.holat && ['hammasi','nurli3d'].includes(PK.holat.loyiha)) select.value='nurli3d';
      select.onchange();
    }catch(err){panel.textContent=err.message;}
  };
  async function yukla(el,rk){
    const {e,fmt}=PK;
    el.textContent='Meta ma’lumotlari yuklanmoqda…';
    const api=(a,p)=>PK.api(a,Object.assign({},p,{profil:rk.id}));
    let R;
    try { R = await api('reklama'); if (!R.ok || R.profil!==rk.id) throw new Error(R.xato || 'Profil mos kelmadi'); }
    catch (err) { el.innerHTML = '<h2 style="font-size:17px">Reklama · ' + e(rk.nom) + '</h2><div class="xato">' + e(err.message) + '</div>'; return; }
    if (!document.body.contains(el)) return;
    const H = R.meta, N = R.natija || { kampaniyalar: [] }, C = H.chegara;
    let h = '<h2 style="font-size:17px">Reklama · ' + e(rk.nom) + '</h2>';

    // 1) Ulanish holati
    if (!H.tayyor) {
      h += '<div class="xato"><b>Meta hali to\'liq ulanmagan.</b>' +
        (H.yetishmaydi.length ? '<br>Script Properties\'da yo\'q: ' + H.yetishmaydi.map(e).join(', ') : '') +
        (H.xatolar.length ? '<br>' + H.xatolar.map(e).join('<br>') : '') +
        (H.ruxsatYoq && H.ruxsatYoq.length ? '<br>Tokenda ruxsat yetishmaydi: ' + H.ruxsatYoq.map(e).join(', ') : '') +
        (H.hisob && H.hisob.holat !== 'faol' ? '<br>Reklama hisobi: ' + e(H.hisob.holat) : '') + '</div>';
    } else {
      h += '<div class="kichik">Hisob: <b>' + e(H.hisob.nom) + '</b> (' + e(H.hisob.valyuta) + ')' + (H.instagram ? ' · ' + (H.instagram.username ? '@' + e(H.instagram.username) : 'Instagram ' + e(H.instagram.id)) : '') +
        (H.sahifa ? ' · ' + e(H.sahifa.nom) : '') + (H.ruxsatYoq && H.ruxsatYoq.length ? '<br><span style="color:var(--qizil)">Ruxsat yetishmaydi: ' + H.ruxsatYoq.map(e).join(', ') + '</span>' : '') + '</div>';
    }

    // 2) Kampaniyalar va natijalar
    if (N.kampaniyalar && N.kampaniyalar.length) {
      const J = N.jami;
      h += '<div class="kpi" style="margin-top:8px">' +
        '<div><div class="nom">Sarflandi</div><div class="qiy">' + usd(J.sarf) + '</div></div>' +
        '<div><div class="nom">Direct suhbat</div><div class="qiy">' + fmt(J.suhbat) + '</div><div class="farq">1 ta: ' + usd(J.suhbatNarxi) + '</div></div>' +
        '<div><div class="nom">Qamrov</div><div class="qiy">' + fmt(J.qamrov) + '</div><div class="farq">' + fmt(J.korishlar) + ' ko\'rish</div></div></div>';
      h += '<div class="royxat" style="margin-top:8px">' + N.kampaniyalar.map(k => {
        const s = HOLAT[k.holat] || [k.holat, ''];
        const yoqilgan = k.holat === 'ACTIVE' || k.holat === 'IN_PROCESS' || k.holat === 'PENDING_REVIEW';
        return '<div style="display:block;padding:10px 0;border-bottom:1px solid var(--ram)">' +
          '<div style="display:flex;gap:8px;align-items:center"><b style="flex-grow:1">' + e(k.sana) + ' · ' + usd(k.kunlik) + '/kun × ' + k.kun + ' kun</b><span class="farq ' + s[1] + '">' + e(s[0]) + '</span></div>' +
          '<div class="kichik">Ko\'rish ' + fmt(k.korishlar) + ' · qamrov ' + fmt(k.qamrov) + ' · suhbat ' + fmt(k.suhbat) + ' · sarf ' + usd(k.sarf) + ' · 1 suhbat ' + usd(k.suhbatNarxi) + ' · jami limit ' + usd(k.jami) + '</div>' +
          '<div class="kichik">ID ' + e(k.kampaniya) + (k.sozlama ? ' · Yaratilganda Toshkent ' + e(k.sozlama) : '') + '</div>' +
          (k.postInfo ? '<div style="display:flex;gap:8px;align-items:center;margin:6px 0">' +
            (k.postInfo.rasm ? '<img src="' + e(k.postInfo.rasm) + '" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:8px;flex-shrink:0">' : '') +
            '<div class="kichik" style="flex-grow:1;min-width:0">' + (k.postInfo.matn ? e(k.postInfo.matn) : 'Post') +
            (/^https:\/\/(www\.)?instagram\.com\//.test(k.postInfo.havola || '') ? ' · <a href="' + e(k.postInfo.havola) + '" target="_blank" rel="noopener">Instagramda ochish</a>' : '') + '</div></div>'
            : '<div class="kichik">Post: ' + e(k.post || '—') + '</div>') +
          (yoqilgan && k.tugash ? '<div class="kichik">⏱ Avtomatik o\'chadi: ' + e(new Date(k.tugash).toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })) + '</div>' : '') +
          (k.jami && k.sarf > k.jami ? '<div class="kichik" style="color:var(--qizil)">⚠ Sarf limitdan ' + usd(Math.round((k.sarf - k.jami) * 100) / 100) + ' oshdi (limit ' + usd(k.jami) + ')</div>' : '') +
          (k.xato ? '<div class="kichik" style="color:var(--qizil)">' + e(k.xato) + '</div>' : '') +
          '<div style="display:flex;gap:8px;margin-top:6px">' +
          (yoqilgan ? '<button class="knopka" data-rk-toxtat="' + e(k.kampaniya) + '">To\'xtatish</button>'
            : H.tayyor && k.holat !== 'DISAPPROVED' && k.holat !== 'ARCHIVED' && k.holat !== 'DELETED' ? '<button class="knopka yashil" data-rk-yoq="' + e(k.kampaniya) + '" data-jami="' + k.jami + '" data-kunlik="' + k.kunlik + '" data-kun="' + k.kun + '">Yoqish</button>' : '') +
          (!yoqilgan ? '<button class="knopka" style="color:var(--qizil)" data-rk-ochir="' + e(k.kampaniya) + '" data-nom="' + e(k.sana + ' · ' + usd(k.kunlik) + '/kun × ' + k.kun + ' kun') + '">O\'chirish</button>' : '') +
          '</div></div>';
      }).join('') + '</div><div class="kichik">Natijalar Meta\'dan, 15 daqiqada yangilanadi.</div>';
    } else if (N.xato) h += '<div class="xato">' + e(N.xato) + '</div>';

    // 3) Yangi reklama
    if (H.tayyor && rk.yozish) {
      const P = R.postlar || [];
      h += '<details' + (N.kampaniyalar && N.kampaniyalar.length ? '' : ' open') + ' style="margin-top:10px"><summary class="knopka asosiy" style="display:flex;align-items:center;justify-content:center;list-style:none">Yangi reklama</summary>' +
        '<form id="rkForma" class="byudjet" style="display:flex;flex-direction:column;gap:10px;margin-top:10px">' +
        (R.postXato ? '<div class="xato">' + e(R.postXato) + '</div>' : '') +
        '<div class="kichik">1. Postni tanlang (reklama shu post bilan chiqadi, tugma — "Xabar yuborish" → Direct):</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' + P.map(p =>
          '<label style="position:relative;cursor:pointer"><input type="radio" name="post" value="' + e(p.id) + '" data-matn="' + e(p.matn) + '" required style="position:absolute;top:6px;left:6px;z-index:1;width:18px;height:18px;padding:0;margin:0">' +
          '<img src="' + e(p.rasm) + '" alt="" loading="lazy" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;border:2px solid var(--ram);display:block">' +
          '<span class="kichik" style="display:block">' + e(p.sana) + ' · ♥' + p.layk + '</span></label>').join('') + '</div>' +
        (P.length ? '' : '<div class="kichik">Postlar ro\'yxati kelmadi. Instagram\'da postni oching → "…" → "Ссылка" (havolani nusxalash) va shu yerga qo\'ying:</div>' +
          '<input name="postQol" placeholder="https://www.instagram.com/p/…" style="width:100%">') +
        '<div class="kichik">2. Byudjet va auditoriya (Toshkent, 30 km):</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
        '<label class="kichik">Kunlik $ <input name="kunlik" inputmode="decimal" value="3" required style="width:70px"></label>' +
        '<label class="kichik">Kun <input name="kun" inputmode="numeric" value="3" required style="width:60px"></label>' +
        '<label class="kichik">Yosh <input name="yd" inputmode="numeric" value="18" style="width:56px"> – <input name="yg" inputmode="numeric" value="35" style="width:56px"></label></div>' +
        '<div class="kichik" id="rkJami"></div>' +
        '<div id="rkMaslahat" class="kichik"></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="knopka" id="rkMaslahatBtn">Papa Karlo maslahati</button>' +
        '<button type="submit" class="knopka asosiy">Yaratish (to\'xtatilgan holda)</button></div>' +
        '<div class="kichik">Yaratilgandan keyin pul ketmaydi. Ro\'yxatda "Yoqish" bosib tasdiqlasangiz — reklama boshlanadi. Chegara: kunlik ≤ $' + C.KUNLIK_MAX_USD + ', jami ≤ $' + C.JAMI_MAX_USD + ', ≤ ' + C.KUN_MAX + ' kun.</div>' +
        '</form></details>';
    }
    el.innerHTML = h;
    if(!rk.yozish){el.querySelectorAll('button').forEach(b=>b.remove());return;}

    // --- tugmalar
    const qayta = () => { el.innerHTML = '<h2 style="font-size:17px">Reklama · ' + e(rk.nom) + '</h2><div class="kichik">Yangilanmoqda…</div>'; yukla(el,rk); };
    el.querySelectorAll('[data-rk-yoq]').forEach(b => b.onclick = async () => {
      if (!confirm(rk.nom + ' (' + rk.id + ') reklamasi ' + b.dataset.rkYoq + ' yoqilsinmi? Boshqa faol kampaniyalar davom etadi.\n\nKunlik $' + b.dataset.kunlik + ' × ' + b.dataset.kun + ' kun = jami ko\'pi bilan $' + b.dataset.jami + '.\nPul ' + rk.nom + ' reklama hisobidagi kartadan yechiladi.')) return;
      b.disabled = true; b.textContent = 'Yoqilmoqda…';
      try { const r = await api('reklama_yoq', { id: b.dataset.rkYoq }); if (!r.ok) throw new Error(r.xato); qayta(); }
      catch (err) { alert(err.message); b.disabled = false; b.textContent = 'Yoqish'; }
    });
    el.querySelectorAll('[data-rk-toxtat]').forEach(b => b.onclick = async () => {
      if (!confirm('Reklamani to\'xtatasizmi?')) return;
      b.disabled = true; b.textContent = 'To\'xtatilmoqda…';
      try { const r = await api('reklama_toxtat', { id: b.dataset.rkToxtat }); if (!r.ok) throw new Error(r.xato); qayta(); }
      catch (err) { alert(err.message); b.disabled = false; b.textContent = 'To\'xtatish'; }
    });
    el.querySelectorAll('[data-rk-ochir]').forEach(b => b.onclick = async () => {
      if (!confirm('Reklamani BUTUNLAY O\'CHIRASIZMI?\n\n' + b.dataset.nom + '\n\nBu amalni qaytarib bo\'lmaydi. Natijalari (sarf, suhbatlar) "Reklama log" jadvalida saqlanib qoladi.')) return;
      b.disabled = true; b.textContent = 'O\'chirilmoqda…';
      try { const r = await api('reklama_ochir', { id: b.dataset.rkOchir }); if (!r.ok) throw new Error(r.xato); qayta(); }
      catch (err) { alert(err.message); b.disabled = false; b.textContent = 'O\'chirish'; }
    });
    const f = document.getElementById('rkForma');
    if (!f) return;
    const jami = () => {
      const k = Number(String(f.kunlik.value).replace(',', '.')), n = Number(f.kun.value), j = Math.round(k * n * 100) / 100;
      const ok = k >= C.KUNLIK_MIN_USD && k <= C.KUNLIK_MAX_USD && n >= 1 && n <= C.KUN_MAX && j <= C.JAMI_MAX_USD;
      document.getElementById('rkJami').innerHTML = isFinite(j) ? 'Jami ko\'pi bilan: <b style="color:' + (ok ? 'inherit' : 'var(--qizil)') + '">$' + j + '</b>' + (ok ? '' : ' — chegaradan tashqarida') : '';
      return ok;
    };
    f.oninput = jami; jami();
    document.getElementById('rkMaslahatBtn').onclick = async ev => {
      const b = ev.target, t = f.querySelector('input[name=post]:checked') || (f.postQol && f.postQol.value.trim() ? { dataset: { matn: '' } } : null), m = document.getElementById('rkMaslahat');
      if (!t) { m.innerHTML = '<span style="color:var(--qizil)">Avval postni tanlang.</span>'; return; }
      b.disabled = true; b.textContent = 'O\'ylayapti…';
      try {
        const r = await api('reklama_maslahat', { m: t.dataset.matn });
        if (!r.ok) throw new Error(r.xato);
        const s = r.maslahat;
        f.yd.value = s.yoshDan; f.yg.value = s.yoshGacha; f.kunlik.value = s.kunlik; f.kun.value = s.kun; jami();
        m.innerHTML = '<b>Maslahat:</b> ' + e(s.yoshDan + '–' + s.yoshGacha + ' yosh, $' + s.kunlik + '/kun × ' + s.kun + ' kun') + '<br>' + e(s.sabab) + (s.salomlashish ? '<br><i>Direct salomlashuv: ' + e(s.salomlashish) + '</i>' : '');
      } catch (err) { m.innerHTML = '<span style="color:var(--qizil)">' + e(err.message) + '</span>'; }
      b.disabled = false; b.textContent = 'Papa Karlo maslahati';
    };
    f.onsubmit = async ev => {
      ev.preventDefault();
      if (!jami()) { alert('Byudjet chegaradan tashqarida'); return; }
      const r0 = f.querySelector('input[name=post]:checked'), qol = f.postQol ? f.postQol.value.trim() : '';
      const t = r0 || (/^\d{6,}$/.test(qol) || /instagram\.com\//.test(qol) ? { value: qol } : null);
      if (!t) { alert(f.postQol ? 'Instagram post havolasini qo\'ying (instagram.com/p/…)' : 'Postni tanlang'); return; }
      const b = f.querySelector('button[type=submit]'); b.disabled = true; b.textContent = 'Meta\'da yaratilyapti…';
      try {
        const r = await api('reklama_yarat', { post: t.value, kunlik: String(f.kunlik.value).replace(',', '.'), kun: f.kun.value, yd: f.yd.value, yg: f.yg.value });
        if (!r.ok) throw new Error(r.xato);
        alert('Reklama yaratildi (to\'xtatilgan holda, pul ketmaydi).\nTayyor bo\'lsangiz ro\'yxatda "Yoqish" ni bosing.');
        qayta();
      } catch (err) { alert(err.message); b.disabled = false; b.textContent = 'Yaratish (to\'xtatilgan holda)'; }
    };
  };
})();
