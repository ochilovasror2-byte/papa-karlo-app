// Papa Karlo personaji — alohida fayl: almashtirilsa, hamma sahifada birdan o'zgaradi.
// Rasm: papa.jpg (Asror tasdiqlagan, Chust do'ppili). Jonli ko'rinish CSS'da (uslub.css → .pk3d):
// sekin 3D burilish, nafas, ko'z pirpiratish, oltin halqa nuri; chat o'ylayotganda halqa tezlashadi.
// Ko'zlar markazi rasmda: chap 46.9% / 53.7%, o'ng 58.1% / 53.4%.
window.PK_PERSONAJ =
  '<span class="pk3d" aria-hidden="true"><span class="pk3d-ich">' +
    '<img src="papa.jpg?v=15" alt="" draggable="false" decoding="async">' +
    '<i class="pk-qovoq chap"></i><i class="pk-qovoq ong"></i>' +
    '<i class="pk-yaltir"></i>' +
  '</span></span>';

// Katta personaj barmoq yoki sichqonchaga qarab sal egiladi (3D hissi)
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let kutilmoqda = false, x = 0, y = 0;
  function qol() {
    kutilmoqda = false;
    document.querySelectorAll('.personaj.katta .pk3d').forEach(el => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (x - (r.left + r.width / 2)) / 300));
      const dy = Math.max(-1, Math.min(1, (y - (r.top + r.height / 2)) / 300));
      el.style.setProperty('--ry', (dx * 14).toFixed(1) + 'deg');
      el.style.setProperty('--rx', (-dy * 10).toFixed(1) + 'deg');
    });
  }
  window.addEventListener('pointermove', ev => {
    x = ev.clientX; y = ev.clientY;
    if (!kutilmoqda) { kutilmoqda = true; requestAnimationFrame(qol); }
  }, { passive: true });
})();
