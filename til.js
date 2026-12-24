// Ilova tili (uz | ru | en). Sahifa kodlari o'zbekcha yozadi; bu fayl chizilgan sahifadagi matnlarni lug'at bo'yicha almashtiradi
// (MutationObserver — har bir yangi chizishda; confirm/alert ham). Lug'atda yo'q matn o'zbekcha qoladi. Lug'at: til-lugat.js.
// Chat xabarlari o'girilmaydi — Papa Karlo ularni o'zi tanlangan tilda yozadi.
(function () {
  const ATTR = ['placeholder', 'aria-label', 'title'];
  let til = localStorage.getItem('pk_til') || 'uz', band = false, rejalandi = false;
  const L = () => window.TIL_LUGAT || { soz: {}, qolip: [], birlik: [] };
  const tashla = el => el && el.closest && el.closest('script,style,svg,textarea,[data-tarjimasiz],.pufak.men,.pufak.papa:not(.kutish),.post-matn,.ssenariy');
  const EMOJI = /^((?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\u2190-\u21FF\u2600-\u27BF+⟳✓✕▲▼•·—])[\uFE0F\u200D]*\s*)+/u;

  // Faqat son va o'lchov birliklaridan iborat matn ("5,8 mln", "3 dona · 120 ming so'm")
  function birlik(t, i) {
    const B = L().birlik || [];
    const toza = B.reduce((s, b) => s.replace(b[0], ' '), t);
    if (toza === t || /[A-Za-zʻ'‘’]/.test(toza)) return null;     // birlikdan boshqa so'z bor
    return B.reduce((s, b) => s.replace(b[0], b[i + 1]), t);
  }

  function tr(t, i, chuqur) {
    if (!t || chuqur > 4) return null;
    const lug = L();
    const top = lug.soz[t];
    if (top && top[i]) return top[i];
    for (const q of lug.qolip) {
      const m = t.match(q[0]);
      if (m) { const y = q[i + 1]; return typeof y === 'function' ? y(m, s => tr(s, i, chuqur + 1) || birlik(s, i) || s) : t.replace(q[0], y); }
    }
    const em = t.match(EMOJI);
    if (em && em[0].length < t.length) { const y = tr(t.slice(em[0].length), i, chuqur + 1); if (y) return em[0] + y; }
    if (t.indexOf(' · ') !== -1) {
      const q = t.split(' · '), y = q.map(x => tr(x, i, chuqur + 1) || birlik(x, i));
      if (y.some(Boolean)) return q.map((x, k) => y[k] || x).join(' · ');
    }
    const gap = t.split(/(?<=[.!?]) (?=[A-Z"'«])/);
    if (gap.length > 1) { const y = gap.map(x => tr(x, i, chuqur + 1)); if (y.some(Boolean)) return gap.map((x, k) => y[k] || x).join(' '); }
    const ik = t.match(/^(.+?): (.+)$/);
    if (ik) {
      const a = tr(ik[1], i, chuqur + 1), b = tr(ik[2], i, chuqur + 1) || birlik(ik[2], i);
      if (a || b) return (a || ik[1]) + ': ' + (b || ik[2]);
    }
    const son = t.match(/^(.+?) (\d+)$/);
    if (son) { const a = tr(son[1], i, chuqur + 1); if (a) return a + ' ' + son[2]; }
    const oxir = t.match(/^(.+?)(\s*[:…?!.·]+)$/);
    if (oxir) { const a = tr(oxir[1], i, chuqur + 1); if (a) return a + oxir[2]; }
    return birlik(t, i);
  }

  function bitta(s) {
    if (til === 'uz' || !s) return null;
    const t = s.trim();
    if (!t || !/[A-Za-zʻ'‘’]/.test(t)) return null;
    const y = tr(t, til === 'ru' ? 0 : 1, 0);
    return y && y !== t ? s.replace(t, () => y) : null;
  }
  // Ko'p qatorli matn (confirm/alert): har bir qatorni alohida
  const koptr = s => String(s).split('\n').map(q => bitta(q) || q).join('\n');

  function tarjima(root) {
    if (til === 'uz' || !root) return;
    band = true;
    try {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const nodlar = []; let n;
      while ((n = w.nextNode())) nodlar.push(n);
      nodlar.forEach(x => { if (tashla(x.parentNode)) return; const y = bitta(x.nodeValue); if (y !== null && y !== x.nodeValue) x.nodeValue = y; });
      (root.querySelectorAll ? root.querySelectorAll('[' + ATTR.join('],[') + ']') : []).forEach(el => {
        if (el.closest('[data-tarjimasiz],.pufak.men,.pufak.papa:not(.kutish)')) return;
        ATTR.forEach(a => { const v = el.getAttribute(a); if (!v) return; const y = bitta(v); if (y !== null && y !== v) el.setAttribute(a, y); });
      });
    } finally { band = false; }
  }

  const reja = () => { if (rejalandi || til === 'uz') return; rejalandi = true; requestAnimationFrame(() => { rejalandi = false; tarjima(document.body); }); };
  new MutationObserver(() => { if (!band) reja(); }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });

  const asl = { confirm: window.confirm.bind(window), alert: window.alert.bind(window) };
  window.confirm = s => asl.confirm(til === 'uz' ? s : koptr(s));
  window.alert = s => asl.alert(til === 'uz' ? s : koptr(s));

  window.PK_TIL = {
    til: () => til,
    qoy(t) {
      t = /^(ru|en)$/.test(t || '') ? t : 'uz';
      const ozgardi = t !== til;
      til = t; localStorage.setItem('pk_til', t); document.documentElement.lang = t;
      if (t !== 'uz') reja();
      return ozgardi;
    },
    t: s => til === 'uz' ? String(s) : koptr(s),
    tarjima: tarjima
  };
  document.documentElement.lang = til;
})();
