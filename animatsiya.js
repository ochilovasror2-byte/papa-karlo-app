// ANIMATSIYA: ssenariydagi sahnalardan harakatli video (1080×1920). Bitta kod ikki joyda ishlaydi:
//  - ilovada (Kontent → "Animatsiyani ko'rish") — jonli ko'rinish;
//  - video/render.js da — xuddi shu kadrlar mp4 faylga yoziladi.
// Har bir kadr faqat vaqtga (t, soniya) bog'liq, tasodif yo'q. Musiqa ham shu yerda sintez qilinadi — mualliflik huquqi muammosi yo'q.
// Sahna: {tur, belgi, kim, kim2, qahramon (kayfiyat), sarlavha, matn, bandlar[], soniya, ovoz, ovozSek}; tur: sarlavha | matn | raqam | royxat | solishtir | suhbat | chaqiruv
(function (G) {
  const W = 1080, H = 1920, P = 90, SH = '"Manrope","Segoe UI",-apple-system,Roboto,Arial,sans-serif';
  const USLUB = {
    '5skills': { fon: [['#0B2A5B', '#2459B8'], ['#F2B33D', '#F8D27A'], ['#F4F7FD', '#DCE7FA']], matn: ['#FFFFFF', '#0B1F3F', '#0B1F3F'], urg: ['#F2B33D', '#0B2A5B', '#1F4FA3'], kiyim: '#E5484D', nom: '5skills' },
    jis: { fon: [['#0F4D3A', '#23906C'], ['#FBF6EC', '#F1E3C8'], ['#B3122E', '#DD4257']], matn: ['#FFFFFF', '#13261F', '#FFFFFF'], urg: ['#E8C15A', '#C8102E', '#FFE3A1'], kiyim: '#1D3557', nom: 'JIS' },
    nurli3d: { fon: [['#3B1F6E', '#7A3FD0'], ['#FF7AA8', '#FFB36B'], ['#FFF6EE', '#FFE0CC']], matn: ['#FFFFFF', '#FFFFFF', '#2A1A14'], urg: ['#FFD25A', '#FFFFFF', '#FF6A3D'], kiyim: '#19B5A5', nom: 'Nurli3d · @nurli3d.print' }
  };
  const qis = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
  const chiq = x => 1 - Math.pow(1 - qis(x), 3);                                       // sekinlashib to'xtash
  const prujina = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(2, -9 * x) * Math.cos(x * 11);   // sakrab joylashish
  const tas = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  function quti(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function bol(c, matn, en) {
    const out = []; let q = '';
    String(matn || '').split(/\s+/).filter(Boolean).forEach(s => { const t = q ? q + ' ' + s : s; if (q && c.measureText(t).width > en) { out.push(q); q = s; } else q = t; });
    if (q) out.push(q); return out;
  }
  function sig(c, matn, en, bal, katta, kichik, vazn) {
    for (let o = katta; ; o -= 4) {
      c.font = vazn + ' ' + o + 'px ' + SH;
      const q = bol(c, matn, en);
      if ((q.length * o * 1.2 <= bal && q.every(l => c.measureText(l).width <= en)) || o <= kichik) return { q: q, o: o, b: q.length * o * 1.2 };
    }
  }
  /** Matn so'zma-so'z sakrab chiqadi; blok balandligini qaytaradi */
  function soz(c, S, x, y, vazn, rang, t, o) {
    o = o || {}; c.font = vazn + ' ' + S.o + 'px ' + SH; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    let n = 0; const bo = c.measureText(' ').width;
    S.q.forEach((l, i) => {
      let px = o.markaz ? x - c.measureText(l).width / 2 : x;
      l.split(' ').forEach(w => {
        const k = prujina((t - n * (o.qadam || .07)) / .55), en = c.measureText(w).width; n++;
        if (k > 0) {
          c.save(); c.globalAlpha *= qis(k * 1.4); c.translate(px + en / 2, y + S.o * (i + .86) * 1 + S.o * .2 * i + (1 - k) * 70); c.scale(.7 + .3 * k, .7 + .3 * k);
          c.fillStyle = rang; c.fillText(w, -en / 2, 0); c.restore();
        }
        px += en + bo;
      });
    });
    return S.b;
  }
  function belgi(c, b, x, y, o, t) {
    if (!b) return; const k = prujina(t / .7); if (k <= 0) return;
    c.save(); c.translate(x, y + Math.sin(t * 2.2) * 12); c.rotate(Math.sin(t * 1.7) * .07); c.scale(k, k);
    c.font = o + 'px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b, 0, 0); c.restore();
  }

  // Qahramonlar: kiyim rangi, soch, bo'y. Kiyim 'U' — loyiha rangi
  const ODAM = {
    yigit: { kiyim: 'U', shim: '#27364F', soch: '#2B211E', bo: .96 }, qiz: { kiyim: '#F59E4C', shim: '#5B3B8C', soch: '#4A2A1C', bo: .95, uzun: 1 },
    ustoz: { kiyim: '#2F4A6D', shim: '#1F2A3C', soch: '#3A2C25', bo: 1.05, koz: 1, galstuk: 1 }, ona: { kiyim: '#B4487A', shim: '#5A2440', soch: '#2A1B18', bo: 1.03, turmak: 1 },
    ota: { kiyim: '#4C7A5B', shim: '#33302C', soch: '#2A2522', bo: 1.07, moylov: 1 },
    papa: { kiyim: '#1E2A55', shim: '#1B2238', soch: '#ECE9E4', bo: 1.02, koz: 1.15, moylov: 1, doppi: 1, soqol: 1, bantik: 1 },   // Papa Karlo: ilova rasmidagidek
    bola: { kiyim: '#2B4C7E', shim: '#1F2A3C', soch: '#2B211E', bo: .8, sumka: 1 }, qizcha: { kiyim: '#2B4C7E', shim: '#1F2A3C', soch: '#3B2418', bo: .78, sumka: 1, kokil: 1 },
    robot: { kiyim: '#7C8BA1', shim: '#5A6678', soch: '#28E0FF', bo: .95, robot: 1 }
  };
  /** Vektor qahramon. o: {kim, kay, gapir, yon (1 — o'ngdan, -1 — chapdan kiradi)}. Kayfiyat: xursand | oylanmoqda | hayron | korsatmoqda | sakramoqda | oqimoqda | telefonda */
  function qahramon(c, x, y, m, o, rang, t) {
    if (t <= 0) return;
    const D = ODAM[o.kim] || ODAM.yigit, kay = o.kay, kir = chiq(t / .7), yur = t < .7, ky = D.kiyim === 'U' ? rang : D.kiyim, teri = D.robot ? '#D7DEE8' : '#F3C29B', soch = D.soch, kz = '#231815';
    const sak = kay === 'sakramoqda' && !yur ? Math.abs(Math.sin(t * 5)) : 0, naf = Math.sin(t * 2.6) * 5 + (yur ? Math.abs(Math.sin(t * 14)) * -16 : 0), yumuq = (t % 2.7) > 2.56;
    c.save(); c.translate(x + (1 - kir) * 760 * (o.yon || -1), y); c.scale(m * D.bo, m * D.bo); c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = 'rgba(0,0,0,' + (.17 - sak * .08) + ')'; c.beginPath(); c.ellipse(0, 6, 165 - sak * 45, 20 - sak * 6, 0, 0, 7); c.fill();
    c.translate(0, -sak * 95);
    [-1, 1].forEach(q => {   // oyoqlar: kirishda qadam tashlaydi
      const q1 = yur ? Math.sin(t * 14 + (q > 0 ? Math.PI : 0)) * 42 : q * sak * 14;
      c.strokeStyle = D.shim; c.lineWidth = 60; c.beginPath(); c.moveTo(q * 56, -150); c.lineTo(q * 56 + q1, -36); c.stroke();
      c.fillStyle = '#fff'; quti(c, q * 56 + q1 - 40 + q * 10, -34, 80, 38, 18); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(q * 56 + q1 - 30 + q * 10, -4, 60, 7);
    });
    c.translate(0, -118);
    const qol = (tom, bx, by, ex, ey) => { c.strokeStyle = ky; c.lineWidth = 58; c.beginPath(); c.moveTo(tom * 108, -262 + naf); c.quadraticCurveTo(bx, by, ex, ey); c.stroke(); c.fillStyle = teri; c.beginPath(); c.arc(ex, ey, 35, 0, 7); c.fill(); };
    const bosh = -456 + naf, egil = Math.sin(t * 1.4) * .05 + (kay === 'oylanmoqda' ? -.09 : kay === 'oqimoqda' || kay === 'telefonda' ? .06 : 0);
    if (D.uzun) {   // qiz: orqadagi uzun soch, bosh harakatidan sal kechikadi
      c.save(); c.translate(0, bosh); c.rotate(egil + Math.sin(t * 1.4 - .6) * .03); c.fillStyle = soch; c.beginPath(); c.moveTo(-162, -20); c.bezierCurveTo(-200, 120, -190, 215, -128, 250); c.lineTo(128, 250); c.bezierCurveTo(190, 215, 200, 120, 162, -20); c.closePath(); c.fill(); c.restore();
    }
    const band = kay === 'oqimoqda' || kay === 'telefonda';
    if (!band) { if (sak || kay === 'sakramoqda') qol(-1, -215, -330, -205, -440 - sak * 30); else if (yur) qol(-1, -190, -170, -150 + Math.sin(t * 14) * 50, -95); else qol(-1, -200, -160, -160 + (o.gapir ? Math.sin(t * 6) * 22 : 0), -85 + naf + (o.gapir ? Math.sin(t * 5) * 26 - 30 : 0)); }
    c.fillStyle = ky;                                                                                     // tana
    if (D.uzun || D.turmak) { c.beginPath(); c.moveTo(-92, -305 + naf); c.quadraticCurveTo(0, -335 + naf, 92, -305 + naf); c.bezierCurveTo(140, -280 + naf, 128, -120, 176, 12); c.quadraticCurveTo(0, 46, -176, 12); c.bezierCurveTo(-128, -120, -140, -280 + naf, -92, -305 + naf); c.fill(); }
    else { quti(c, -134, -308 + naf, 268, 318 - naf, 82); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.93)'; c.beginPath(); c.moveTo(-50, -308 + naf); c.lineTo(50, -308 + naf); c.lineTo(0, (D.galstuk ? -190 : -232) + naf); c.closePath(); c.fill();
    if (D.bantik) { c.fillStyle = '#F2A63B'; [-1, 1].forEach(q => { c.beginPath(); c.moveTo(0, -292 + naf); c.lineTo(q * 52, -318 + naf); c.lineTo(q * 52, -262 + naf); c.closePath(); c.fill(); }); c.beginPath(); c.arc(0, -290 + naf, 14, 0, 7); c.fill(); }
    if (D.sumka) { c.strokeStyle = '#E5484D'; c.lineWidth = 22; [-1, 1].forEach(q => { c.beginPath(); c.moveTo(q * 84, -296 + naf); c.lineTo(q * 100, -120); c.stroke(); }); }
    if (D.robot) { c.fillStyle = '#152033'; quti(c, -62, -230 + naf, 124, 84, 18); c.fill(); c.fillStyle = (t % 1.6) < .8 ? '#28E0FF' : '#FF6A3D'; c.beginPath(); c.arc(0, -188 + naf, 18, 0, 7); c.fill(); }
    if (D.galstuk) { c.fillStyle = '#E5484D'; c.beginPath(); c.moveTo(-14, -300 + naf); c.lineTo(14, -300 + naf); c.lineTo(20, -190 + naf); c.lineTo(0, -160 + naf); c.lineTo(-20, -190 + naf); c.closePath(); c.fill(); }
    if (kay === 'oqimoqda' || kay === 'telefonda') {
      qol(-1, -190, -110, -78, -128 + naf); qol(1, 190, -110, 78, -128 + naf);
      if (kay === 'oqimoqda') {
        c.save(); c.translate(0, -150 + naf); c.fillStyle = '#E5484D'; quti(c, -128, -78, 256, 158, 12); c.fill(); c.fillStyle = '#FFFDF6'; [-1, 1].forEach(q => { c.beginPath(); c.moveTo(0, -60); c.quadraticCurveTo(q * 60, -92, q * 114, -66); c.lineTo(q * 114, 62); c.quadraticCurveTo(q * 60, 38, 0, 70); c.fill(); });
        const v = (t % 2.4) / .6; if (v < 1) { c.fillStyle = '#E9E2CF'; c.beginPath(); c.moveTo(0, -60); c.lineTo(Math.cos(v * Math.PI) * 112, -66 - Math.sin(v * Math.PI) * 30); c.lineTo(Math.cos(v * Math.PI) * 112, 62 - Math.sin(v * Math.PI) * 30); c.lineTo(0, 70); c.fill(); } c.restore();
      } else { c.fillStyle = '#16202E'; quti(c, -46, -250 + naf, 92, 160, 16); c.fill(); c.fillStyle = 'hsl(' + (200 + Math.floor(t * 1.4) % 3 * 45) + ',85%,72%)'; quti(c, -37, -238 + naf, 74, 134, 8); c.fill(); }
      c.fillStyle = teri; [-88, 88].forEach(q => { c.beginPath(); c.arc(q * (kay === 'telefonda' ? .6 : 1.4), -130 + naf, 28, 0, 7); c.fill(); });
    }
    c.fillStyle = teri; c.fillRect(-34, -350 + naf, 68, 56);
    c.save(); c.translate(0, bosh); c.rotate(egil);
    if (D.robot) {   // Nurli3d roboti: ekran-yuz, antenna
      c.strokeStyle = '#9AA7B8'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, -140); c.lineTo(0, -205); c.stroke(); c.fillStyle = (t % 1.2) < .6 ? '#FF6A3D' : '#FFD25A'; c.beginPath(); c.arc(0, -215, 20, 0, 7); c.fill();
      c.fillStyle = '#B8C3D2'; [-1, 1].forEach(q => { quti(c, q * 150 - 22, -40, 44, 90, 16); c.fill(); });
      c.fillStyle = teri; quti(c, -150, -145, 300, 290, 70); c.fill(); c.fillStyle = '#152033'; quti(c, -116, -100, 232, 190, 46); c.fill();
      c.fillStyle = soch; [-48, 48].forEach(q => { c.beginPath(); if (yumuq) c.fillRect(q - 22, 2, 44, 8); else c.ellipse(q, 0 + (kay === 'oylanmoqda' ? -8 : 0), kay === 'hayron' ? 22 : 18, kay === 'sakramoqda' ? 8 : kay === 'hayron' ? 28 : 24, 0, 0, 7); c.fill(); });
      c.strokeStyle = soch; c.lineWidth = 9; c.beginPath();
      if (o.gapir) { const og = Math.abs(Math.sin(t * 9) * Math.sin(t * 5.3 + 1)); c.ellipse(0, 54, 26, 5 + og * 14, 0, 0, 7); c.fillStyle = soch; c.fill(); }
      else if (kay === 'hayron') { c.arc(0, 56, 12, 0, 7); c.stroke(); } else { c.moveTo(-30, 48); c.quadraticCurveTo(0, kay === 'oylanmoqda' ? 50 : 72, 30, 48); c.stroke(); }
      c.restore();
    } else {
    if (D.turmak) { c.fillStyle = soch; c.beginPath(); c.arc(0, -172, 58, 0, 7); c.fill(); }
    if (D.kokil) { c.fillStyle = soch; [-1, 1].forEach(q => { c.beginPath(); c.ellipse(q * 182, -10 + Math.sin(t * 2 + q) * 6, 46, 70, q * .35, 0, 7); c.fill(); c.fillStyle = '#FF7AA8'; c.beginPath(); c.arc(q * 156, -66, 20, 0, 7); c.fill(); c.fillStyle = soch; }); }
    c.fillStyle = teri; [-148, 148].forEach(q => { c.beginPath(); c.arc(q, 12, 29, 0, 7); c.fill(); });
    c.beginPath(); c.ellipse(0, 0, 148, 154, 0, 0, 7); c.fill();
    if (D.soqol) { c.fillStyle = soch; c.beginPath(); c.moveTo(-146, 10); c.bezierCurveTo(-150, 150, -70, 230, 0, 236); c.bezierCurveTo(70, 230, 150, 150, 146, 10); c.bezierCurveTo(120, 70, 80, 104, 0, 108); c.bezierCurveTo(-80, 104, -120, 70, -146, 10); c.fill(); c.fillStyle = teri; c.beginPath(); c.ellipse(0, 84, 52, 34, 0, 0, 7); c.fill(); }
    c.fillStyle = soch; c.beginPath();
    if (D.uzun) { c.moveTo(-158, 40); c.bezierCurveTo(-192, -218, 192, -218, 158, 40); c.bezierCurveTo(140, -50, 110, -84, 40, -92); c.bezierCurveTo(-20, -60, -100, -50, -158, 40); }
    else if (D.turmak) { c.moveTo(-156, 24); c.bezierCurveTo(-188, -216, 188, -216, 156, 24); c.bezierCurveTo(130, -60, 70, -104, 0, -108); c.bezierCurveTo(-70, -104, -130, -60, -156, 24); }
    else if (D.doppi) { [-1, 1].forEach(q => { c.moveTo(q * 152, 20); c.ellipse(q * 140, -40, 30, 62, q * .2, 0, 7); }); }
    else if (D.kokil) { c.moveTo(-156, 10); c.bezierCurveTo(-184, -218, 184, -218, 156, 10); c.bezierCurveTo(130, -60, 60, -96, 0, -80); c.bezierCurveTo(-60, -96, -130, -60, -156, 10); }
    else if (D.galstuk) { c.moveTo(-156, 0); c.bezierCurveTo(-182, -222, 182, -222, 156, 0); c.bezierCurveTo(140, -60, 120, -92, 84, -100); c.bezierCurveTo(10, -84, -70, -92, -96, -112); c.bezierCurveTo(-124, -80, -146, -50, -156, 0); }
    else { c.moveTo(-154, 4); c.bezierCurveTo(-182, -216, 182, -216, 154, 4); c.bezierCurveTo(126, -66, 66, -96, 8, -70); c.bezierCurveTo(-46, -98, -124, -66, -154, 4); }
    c.fill();
    if (D.uzun) { c.fillStyle = '#FFD25A'; c.beginPath(); c.arc(112, -84, 17, 0, 7); c.fill(); }
    if (D.doppi) {   // o'zbek doppisi: qora, oq bodom naqsh
      c.fillStyle = '#16181D'; c.beginPath(); c.moveTo(-150, -78); c.lineTo(-122, -206); c.quadraticCurveTo(0, -236, 122, -206); c.lineTo(150, -78); c.quadraticCurveTo(0, -104, -150, -78); c.fill();
      c.strokeStyle = '#F4F1EA'; c.lineWidth = 7; c.beginPath(); c.moveTo(-146, -96); c.quadraticCurveTo(0, -122, 146, -96); c.stroke();
      c.fillStyle = '#F4F1EA'; [-1, 1].forEach(q => { c.save(); c.translate(q * 62, -158); c.rotate(q * -.35); c.beginPath(); c.moveTo(-30, 6); c.bezierCurveTo(-30, -18, 22, -22, 30, -2); c.bezierCurveTo(18, 2, 8, 14, -30, 6); c.fill(); c.restore(); c.fillStyle = '#F4F1EA'; });
    }
    const past = band ? 12 : 0, yx = kay === 'oylanmoqda' ? 7 : 0, yy = kay === 'oylanmoqda' ? -8 : past;
    [-56, 56].forEach(q => {
      if (yumuq) { c.strokeStyle = kz; c.lineWidth = 9; c.beginPath(); c.moveTo(q - 18, 14); c.lineTo(q + 18, 14); c.stroke(); }
      else if (kay === 'sakramoqda') { c.strokeStyle = kz; c.lineWidth = 10; c.beginPath(); c.moveTo(q - 20, 18); c.quadraticCurveTo(q, -10, q + 20, 18); c.stroke(); }
      else { const r = kay === 'hayron' ? 24 : 18; c.fillStyle = kz; c.beginPath(); c.ellipse(q + yx, 12 + yy, r * .85, r, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(q + 6 + yx, 4 + yy, 6, 0, 7); c.fill(); }
      if (D.uzun || D.turmak) { c.strokeStyle = kz; c.lineWidth = 6; const z = q > 0 ? 1 : -1; c.beginPath(); c.moveTo(q + z * 14, 0 + yy); c.lineTo(q + z * 27, -9 + yy); c.stroke(); }
      c.strokeStyle = soch; c.lineWidth = D.uzun || D.turmak ? 7 : 10; const yq = kay === 'hayron' ? -44 : -32; c.beginPath(); c.moveTo(q - 24, yq + (kay === 'oylanmoqda' && q > 0 ? -12 : 0)); c.quadraticCurveTo(q, yq - 13, q + 24, yq); c.stroke();
      if (D.koz) { c.strokeStyle = '#1B2430'; c.lineWidth = 7 * D.koz; c.beginPath(); c.arc(q, 12, 40 * D.koz, 0, 7); c.stroke(); }
    });
    if (D.koz) { c.beginPath(); c.moveTo(-16, 10); c.lineTo(16, 10); c.stroke(); }
    c.fillStyle = 'rgba(232,96,84,.28)'; [-94, 94].forEach(q => { c.beginPath(); c.arc(q, 56, 22, 0, 7); c.fill(); });
    c.fillStyle = '#8C2F2B'; c.strokeStyle = '#8C2F2B'; c.lineWidth = 10; c.beginPath();
    const og = Math.abs(Math.sin(t * 9) * Math.sin(t * 5.3 + 1));
    if (o.gapir) { c.ellipse(0, 82, 30, 8 + og * 24, 0, 0, 7); c.fill(); }
    else if (kay === 'hayron') { c.ellipse(0, 82, 19, 24, 0, 0, 7); c.fill(); }
    else if (kay === 'oylanmoqda') { c.moveTo(-24, 80); c.quadraticCurveTo(4, 72, 30, 82); c.stroke(); }
    else if (band) { c.moveTo(-30, 76); c.quadraticCurveTo(0, 96, 30, 76); c.stroke(); }
    else { c.moveTo(-46, 64); c.quadraticCurveTo(0, 124, 46, 64); c.closePath(); c.fill(); }
    if (D.moylov && D.soqol) { c.fillStyle = soch; c.beginPath(); c.ellipse(-34, 62, 40, 18, -.2, 0, 7); c.ellipse(34, 62, 40, 18, .2, 0, 7); c.fill(); }
    else if (D.moylov) { c.fillStyle = soch; c.beginPath(); c.moveTo(0, 50); c.bezierCurveTo(-30, 34, -62, 50, -70, 70); c.bezierCurveTo(-40, 72, -18, 70, 0, 60); c.bezierCurveTo(18, 70, 40, 72, 70, 70); c.bezierCurveTo(62, 50, 30, 34, 0, 50); c.fill(); }
    c.restore();
    }
    if (!band) {
      if (yur) qol(1, 190, -170, 150 - Math.sin(t * 14) * 50, -95);
      else if (kay === 'sakramoqda') qol(1, 215, -330, 205, -440 - sak * 30);
      else if (kay === 'oylanmoqda') qol(1, 245, -120, 60, -312 + naf);
      else if (kay === 'korsatmoqda') qol(1, 205, -300, 235, -470 + Math.sin(t * 5) * 14);
      else if (kay === 'hayron') qol(1, 240, -220, 172, -400 + naf);
      else if (o.gapir) qol(1, 215, -170, 178 + Math.sin(t * 5.5) * 26, -210 + Math.sin(t * 7) * 34);
      else if (t < 2.4) qol(1, 230, -240, 226 + Math.sin(t * 9) * 32, -440); else qol(1, 200, -160, 160, -85 + naf);
    }
    c.restore();
  }

  function fon(c, F, loy, t, i) {
    const g = c.createLinearGradient(0, 0, W * .6, H); g.addColorStop(0, F.fon[0]); g.addColorStop(1, F.fon[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save();
    for (let n = 0; n < 4; n++) {   // suzuvchi doiralar
      const r = 170 + tas(n + i * 9) * 260, x = W * tas(n * 3 + i + 1) + Math.sin(t * .5 + n * 2) * 80, y = H * tas(n * 5 + i + 2) + Math.cos(t * .4 + n) * 90;
      c.globalAlpha = .07; c.fillStyle = F.urg; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
    c.globalAlpha = .34;
    for (let n = 0; n < 12; n++) {  // loyiha naqshi: gulbarg (JIS), yulduzcha/uchburchak (5skills), kubik (Nurli3d)
      const x = W * tas(n * 7 + 3) + Math.sin(t * .9 + n) * 40, y = (H * tas(n * 11 + 5) + (loy === 'jis' ? 1 : -1) * t * (40 + 50 * tas(n)) + H * 9) % (H + 120) - 60, o = 14 + tas(n * 13) * 22;
      c.save(); c.translate(x, y); c.rotate(t * (tas(n) - .5) * 2 + n); c.fillStyle = F.urg; c.strokeStyle = F.urg; c.lineWidth = 5; c.beginPath();
      if (loy === 'jis') { c.ellipse(0, 0, o, o * .55, 0, 0, 7); c.fill(); }
      else if (loy === 'nurli3d') { c.strokeRect(-o, -o, o * 2, o * 2); }
      else if (n % 2) { c.moveTo(0, -o); c.lineTo(o, o); c.lineTo(-o, o); c.closePath(); c.stroke(); } else { c.arc(0, 0, o * .6, 0, 7); c.stroke(); }
      c.restore();
    }
    c.restore();
  }

  function sahna(c, s, i, n, loy, t) {
    const U = USLUB[loy] || USLUB['5skills'], z = s.tur === 'chaqiruv' ? 0 : i % 3, F = { fon: U.fon[z], matn: U.matn[z], urg: U.urg[z] };
    const en = W - 2 * P, q = s.qahramon && s.qahramon !== 'yoq' ? s.qahramon : '', b = (s.bandlar || []).filter(Boolean);
    fon(c, F, loy, t, i);
    c.fillStyle = F.urg; c.font = '800 38px ' + SH; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText(U.nom, P, 190);
    const past = q ? 900 : s.belgi && !b.length && s.tur !== 'chaqiruv' ? 1080 : 1480;       // qahramon bo'lsa — matn tepada, u pastda; eng pastki qism Instagram tugmalari uchun bo'sh
    const aytmoqda = t > .25 && t < .25 + (s.ovozSek || 0), ikki = s.tur === 'suhbat' && q && ODAM[s.kim2];
    const qad0 = Math.min(1.3, Math.max(.7, ((s.soniya || 4) - 1.2) / Math.max(1, b.length))), navbat = Math.floor((t - .3) / qad0), soz0 = s.tur === 'suhbat' && navbat >= 0 && navbat < b.length && (t - .3) % qad0 < .75 ? navbat % 2 : -1;
    if (ikki) { qahramon(c, W * .28, 1630, .84, { kim: s.kim, kay: q, gapir: soz0 === 0, yon: -1 }, U.kiyim, t); qahramon(c, W * .73, 1630, .84, { kim: s.kim2, kay: 'xursand', gapir: soz0 === 1, yon: 1 }, U.kiyim, t - .2); }
    else if (q) qahramon(c, s.belgi && s.tur !== 'suhbat' ? W * .4 : W / 2, 1630, .95, { kim: s.kim, kay: q, gapir: s.tur === 'suhbat' ? soz0 === 0 : aytmoqda, yon: i % 2 ? 1 : -1 }, U.kiyim, t - .1);
    if (s.belgi && s.tur !== 'suhbat') { if (q) belgi(c, s.belgi, W * .77, 1190, 190, t - .5); else if (!b.length && s.tur !== 'chaqiruv') belgi(c, s.belgi, W / 2, 1290, 330, t - .35); }
    const tepa = 300, chiziq = y => { c.fillStyle = F.urg; c.fillRect(P, y, 130 * chiq(t / .5), 12); };
    if (s.tur === 'raqam') {
      const m = String(s.sarlavha).match(/\d[\d\s.,]*\d|\d/), son = m ? Number(m[0].replace(/[\s,]/g, '')) : NaN, butun = m && /^\d[\d\s]*$/.test(m[0]) && isFinite(son);
      const hozir = butun ? String(s.sarlavha).replace(m[0], String(Math.round(son * chiq(t / 1.3))).replace(/\B(?=(\d{3})+$)/g, ' ') + (/\s$/.test(m[0]) ? ' ' : '')) : s.sarlavha;
      const S = sig(c, s.sarlavha, en, 420, 300, 90, '800'), M = sig(c, s.matn, en, past - tepa - S.b - 90, 76, 40, '600'), y = tepa + Math.max(0, (past - tepa - S.b - M.b - 60) / 2);
      c.save(); c.translate(W / 2, y + S.b / 2); const k = prujina(t / .7) * (1 + .03 * Math.sin(t * 3)); c.scale(k, k); c.font = '800 ' + S.o + 'px ' + SH; c.fillStyle = F.urg; c.textAlign = 'center'; c.textBaseline = 'middle';
      const L = S.q.length > 1 ? bol(c, hozir, en) : [hozir]; L.forEach((l, j) => c.fillText(l, 0, (j - (L.length - 1) / 2) * S.o * 1.2)); c.restore();
      soz(c, M, W / 2, y + S.b + 60, '600', F.matn, t - .6, { markaz: 1 });
    } else if (s.tur === 'royxat' || s.tur === 'solishtir') {
      const S = sig(c, s.sarlavha, en, 290, 92, 50, '800'), sol = s.tur === 'solishtir'; chiziq(tepa - 44); soz(c, S, P, tepa, '800', F.matn, t);
      let y = tepa + S.b + 60; const bl = Math.min(sol ? 340 : 190, (past - y) / Math.max(1, b.length) - 26);
      b.forEach((x, j) => {
        const k = prujina((t - .5 - j * (sol ? .9 : .45)) / .6); if (k > 0) {
          const yon = sol && j % 2 ? 1 : -1, dx = (1 - k) * 900 * yon, yx = sol ? j % 2 === 1 : true;
          c.save(); c.globalAlpha = qis(k); c.translate(dx, 0); c.fillStyle = '#FFFFFF'; c.shadowColor = 'rgba(0,0,0,.18)'; c.shadowBlur = 30; c.shadowOffsetY = 10; quti(c, P, y, en, bl, 36); c.fill(); c.shadowColor = 'transparent';
          const r = Math.min(40, bl * .28), cx = P + 78, cy = y + bl / 2; c.fillStyle = yx ? '#22A565' : '#E04848'; c.beginPath(); c.arc(cx, cy, r * prujina((t - .75 - j * (sol ? .9 : .45)) / .5), 0, 7); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
          if (yx) { c.moveTo(cx - r * .42, cy); c.lineTo(cx - r * .08, cy + r * .34); c.lineTo(cx + r * .45, cy - r * .32); } else { const a = r * .34; c.moveTo(cx - a, cy - a); c.lineTo(cx + a, cy + a); c.moveTo(cx + a, cy - a); c.lineTo(cx - a, cy + a); } c.stroke();
          const M = sig(c, x, en - 190, bl - 36, 58, 30, '700'); c.fillStyle = '#16202E'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; M.q.forEach((l, a) => c.fillText(l, P + 146, y + (bl - M.b) / 2 + M.o * (.92 + a * 1.2))); c.restore();
        }
        y += bl + 26;
      });
    } else if (s.tur === 'suhbat') {
      let o = 60; const olch = () => b.map(x => { c.font = '700 ' + o + 'px ' + SH; const l = bol(c, x, en - 210); return { q: l, o: o, b: l.length * o * 1.2 }; });
      let MM = olch(); while (o > 34 && MM.reduce((a, m) => a + m.b + 64 + 44, 0) > past - tepa + 30) { o -= 2; MM = olch(); }
      let y = tepa - 20; const qad = Math.min(1.3, Math.max(.7, ((s.soniya || 4) - 1.2) / Math.max(1, b.length)));
      b.forEach((x, j) => {
        c.font = '700 ' + o + 'px ' + SH; const tt = t - .15 - j * qad, ong = j % 2 === 1, M = MM[j], w = Math.max.apply(0, M.q.map(l => c.measureText(l).width)) + 90, h = M.b + 64, k = prujina(tt / .5);
        if (k > 0) {
          const bx = ong ? W - P - w : P; c.save(); c.translate(ong ? bx + w : bx, y + h); c.scale(k, k); c.translate(-(ong ? bx + w : bx), -(y + h));
          c.fillStyle = ong ? F.urg : '#FFFFFF'; quti(c, bx, y, w, h, 46); c.fill(); c.beginPath(); if (ong) { c.moveTo(bx + w - 70, y + h - 4); c.lineTo(bx + w - 4, y + h + 34); c.lineTo(bx + w - 20, y + h - 40); } else { c.moveTo(bx + 70, y + h - 4); c.lineTo(bx + 4, y + h + 34); c.lineTo(bx + 20, y + h - 40); } c.fill();
          c.fillStyle = ong ? F.fon[0] : '#16202E'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; M.q.forEach((l, a) => c.fillText(l, bx + 45, y + 32 + M.o * (.92 + a * 1.2))); c.restore();
        }
        y += h + 44;
      });
    } else {
      const ch = s.tur === 'chaqiruv', as = s.tur === 'sarlavha', tb = past - tepa - (ch ? 210 : 0);
      const S = sig(c, s.sarlavha, en, s.matn && !ch ? tb * .62 : tb, as ? 150 : 112, 52, '800'), M = s.matn && !ch ? sig(c, s.matn, en, tb - S.b - 50, 62, 36, '500') : null;
      const y = tepa + (q || s.belgi ? 0 : Math.max(0, (tb - S.b - (M ? M.b + 50 : 0)) / 2.4)); chiziq(y - 44);
      soz(c, S, P, y, '800', F.matn, t); if (M) soz(c, M, P, y + S.b + 50, '500', F.matn, t - .5, { qadam: .045 });
      if (ch) {
        const T = sig(c, s.matn || 'Direct\'ga yozing', en - 120, 70, 54, 34, '800'), bw = c.measureText(T.q.join(' ')).width + 120, k = prujina((t - .8) / .6) * (1 + .035 * Math.sin(Math.max(0, t - 1.4) * 6)), by = y + S.b + 60;
        c.save(); c.translate(P + bw / 2, by + 65); c.scale(k, k); c.fillStyle = F.urg; quti(c, -bw / 2, -65, bw, 130, 65); c.fill(); c.fillStyle = F.fon[0]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(T.q.join(' '), 0, 4); c.restore();
      }
    }
    for (let a = 0; a < n; a++) { c.globalAlpha = a === i ? 1 : .35; c.fillStyle = F.urg; quti(c, P + a * (en / n), 110, en / n - 10, 8, 4); c.fill(); } c.globalAlpha = 1;
  }

  const son = s => qis(Number(s.soniya) || 3.5, 2, 12);
  function boshlar(S) { let t = 0; return S.map(s => { const b = t; t += son(s); return b; }); }
  function davomiylik(S) { return S.reduce((a, s) => a + son(s), 0); }
  /** t-soniyadagi kadr: keyingi sahna avvalgisini doira bo'lib yopadi */
  function chiz(c, d, t) {
    const S = d.sahnalar, B = boshlar(S); let i = 0; while (i < S.length - 1 && t >= B[i + 1]) i++;
    c.setTransform(c.canvas.width / W, 0, 0, c.canvas.height / H, 0, 0); c.globalAlpha = 1;
    const ich = t - B[i];
    if (i && ich < .5) {
      sahna(c, S[i - 1], i - 1, S.length, d.loyiha, t - B[i - 1]);
      c.save(); c.beginPath(); c.arc(W * (i % 2 ? .85 : .15), H * .8, 2200 * Math.pow(ich / .5, 1.6), 0, 7); c.clip(); sahna(c, S[i], i, S.length, d.loyiha, ich); c.restore();
    } else sahna(c, S[i], i, S.length, d.loyiha, ich);
  }

  /** Musiqa: yumshoq akkord, bosh, baraban va sahna almashuvida "vush" */
  function musiqa(S, ovozlar) {   // ovozlar: [{bosh, buffer}] — gap bo'lsa, musiqa pasayadi
    const V = ovozlar || [], BAL = V.length ? .26 : .8, L = davomiylik(S), R = 44100, A = new OfflineAudioContext(2, Math.ceil(L * R), R), G0 = A.createGain(), bp = .5625;
    G0.gain.setValueAtTime(0, 0); G0.gain.linearRampToValueAtTime(BAL, .25); G0.gain.setValueAtTime(BAL, Math.max(.3, L - 1)); G0.gain.linearRampToValueAtTime(0, L); G0.connect(A.destination);
    const nota = (f, t, d, k, tip) => { if (t >= L) return; const o = A.createOscillator(), g = A.createGain(); o.type = tip; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(G0); o.start(t); o.stop(t + d); };
    const buf = A.createBuffer(1, R, R), D = buf.getChannelData(0); for (let i = 0; i < R; i++) D[i] = tas(i) * 2 - 1;
    const shov = (t, d, k, f, f2) => { if (t >= L) return; const s = A.createBufferSource(), g = A.createGain(), l = A.createBiquadFilter(); s.buffer = buf; l.type = 'bandpass'; l.frequency.setValueAtTime(f, t); l.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(k, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(l); l.connect(g); g.connect(G0); s.start(t, 0, d); };
    const AK = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]];
    for (let k = 0, t = 0; t < L; k++, t += bp) {
      const a = AK[Math.floor(k / 4) % 4];
      if (k % 4 === 0) { a.forEach(f => nota(f, t, bp * 4.2, .05, 'triangle')); nota(a[0] / 2, t, bp * 3, .13, 'sine'); }
      nota(a[k % 3] * 2, t, .5, .075, 'sine'); nota(a[(k + 1) % 3] * 2, t + bp / 2, .4, .05, 'sine');
      if (k % 2 === 0) { const o = A.createOscillator(), g = A.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); g.gain.setValueAtTime(.34, t); g.gain.exponentialRampToValueAtTime(.001, t + .25); o.connect(g); g.connect(G0); o.start(t); o.stop(t + .26); } else shov(t, .12, .12, 2200, 1500);
      shov(t + bp / 2, .045, .05, 8000, 7000);
    }
    boshlar(S).slice(1).forEach(b => shov(b, .4, .2, 500, 4200));
    V.forEach(v => { const s = A.createBufferSource(), g = A.createGain(); g.gain.value = 1.15; s.buffer = v.buffer; s.connect(g); g.connect(A.destination); s.start(v.bosh); });
    return A.startRendering();
  }
  /** Kichik avatar rasmi (tanlash tugmalari uchun): c — kichik canvas konteksti */
  function avatar(c, kim, loy) {
    const w = c.canvas.width, h = c.canvas.height, U = USLUB[loy] || USLUB['5skills'];
    c.clearRect(0, 0, w, h); qahramon(c, w / 2, h * .97, h / 800, { kim: kim, kay: 'xursand' }, U.kiyim, 1.3);
  }
  G.PK_ANIM = { W: W, H: H, chiz: chiz, davomiylik: davomiylik, boshlar: boshlar, musiqa: musiqa, avatar: avatar, QAHRAMONLAR: Object.keys(ODAM) };
})(typeof window !== 'undefined' ? window : globalThis);
