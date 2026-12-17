/* ==========================================================
   Galerie du hero : pile de visuels + plein écran
   window.GALLERY = [{ v: 'video.mp4', p: 'poster.webp' } | { i: 'image.webp' }, …]
   ========================================================== */
(function () {
  var host = document.querySelector('[data-gal]');
  var items = window.GALLERY || [];
  if (!host || !items.length) return;

  var n = items.length, cur = 0, soundOn = false;
  var I = {
    prev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg>',
    next: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"></path></svg>',
    zoom: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>',
    on: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>',
    off: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M22 9l-6 6M16 9l6 6"></path></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"></path></svg>'
  };
  function media(it, big) {
    return it.v
      ? '<video src="' + it.v + '"' + (it.p ? ' poster="' + it.p + '"' : '') + ' muted loop playsinline preload="' + (big ? 'auto' : 'none') + '"' + (big ? ' autoplay' : '') + '></video>'
      : '<img src="' + it.i + '" alt=""' + (big ? '' : ' loading="lazy"') + '>';
  }
  function count(i) { return '<b>' + (i + 1) + '</b> / ' + n; }

  /* ---------- Pile ---------- */
  host.innerHTML =
    '<div class="gal-stage"><div class="gal-glow"></div></div>' +
    '<div class="gal-ctrl">' +
      '<button class="gal-btn gal-prev" type="button" aria-label="Visuel précédent">' + I.prev + '</button>' +
      '<div class="gal-count" aria-live="polite"></div>' +
      '<button class="gal-btn gal-next" type="button" aria-label="Visuel suivant">' + I.next + '</button>' +
      '<button class="gal-btn gal-snd" type="button"></button>' +
    '</div>';
  var stage = host.querySelector('.gal-stage');
  var counter = host.querySelector('.gal-count');
  var cards = items.map(function (it, i) {
    var c = document.createElement('button');
    c.type = 'button'; c.className = 'gal-card';
    c.setAttribute('aria-label', 'Agrandir le visuel ' + (i + 1) + ' sur ' + n);
    c.innerHTML = media(it, false) + '<span class="gal-zoom">' + I.zoom + '</span>';
    c.addEventListener('click', function () { if (i === cur) openLb(); else go(i); });
    stage.appendChild(c);
    return c;
  });

  function rel(i) { var d = (i - cur + n) % n; return d > n / 2 ? d - n : d; }
  function layout() {
    var w = stage.offsetWidth, off = w * 0.34;
    cards.forEach(function (c, i) {
      var d = rel(i), a = Math.abs(d), s = d < 0 ? -1 : 1;
      c.style.transform = 'translateX(' + (a ? s * (off + (a - 1) * off * 0.45) : 0) + 'px) scale(' + (1 - Math.min(a, 3) * 0.12) + ') rotate(' + (s * Math.min(a, 3) * 3) + 'deg)';
      c.style.zIndex = n - a;
      c.style.opacity = a > 2 ? 0 : 1;
      c.style.filter = a ? 'brightness(' + (a === 1 ? 0.5 : 0.32) + ')' : '';
      c.style.pointerEvents = a > 1 ? 'none' : '';
      c.tabIndex = a ? -1 : 0;
      c.classList.toggle('on', !a);
      var v = c.querySelector('video');
      if (!v) return;
      if (!a) { v.preload = 'auto'; play(v); }
      else { v.pause(); if (a === 1) v.preload = 'metadata'; }
    });
    counter.innerHTML = count(cur);
    sound();
  }
  /* lecture : avec le son si activé, sinon (ou si le navigateur refuse) en muet */
  function play(v) {
    v.muted = !soundOn;
    var p = v.play();
    if (p && p.catch) p.catch(function () { if (!v.muted) { v.muted = true; soundOn = false; sound(); v.play().catch(function () {}); } });
  }
  function sound() {
    document.querySelectorAll('.gal-card video, .gal-lb-media video').forEach(function (v) { v.muted = !soundOn; });
    document.querySelectorAll('.gal-snd').forEach(function (b) {
      b.innerHTML = soundOn ? I.on : I.off;
      b.setAttribute('aria-label', soundOn ? 'Couper le son' : 'Activer le son');
      b.classList.toggle('is-on', soundOn);
      b.style.visibility = items[cur].s ? '' : 'hidden'; /* bouton visible seulement si la vidéo a du son */
    });
  }
  function toggleSound() { soundOn = !soundOn; sound(); }
  function go(i) { cur = (i + n) % n; layout(); }
  host.querySelector('.gal-prev').addEventListener('click', function () { go(cur - 1); });
  host.querySelector('.gal-next').addEventListener('click', function () { go(cur + 1); });
  host.querySelector('.gal-snd').addEventListener('click', toggleSound);
  window.addEventListener('resize', layout);
  swipe(stage, function (dir) { go(cur + dir); });

  /* ---------- Plein écran ---------- */
  var lb = document.createElement('div');
  lb.className = 'gal-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Visuels');
  lb.innerHTML =
    '<div class="gal-lb-media"></div>' +
    '<button class="gal-btn gal-lb-close" type="button" aria-label="Fermer">' + I.close + '</button>' +
    '<button class="gal-btn gal-snd gal-lb-snd" type="button"></button>' +
    '<button class="gal-btn gal-prev" type="button" aria-label="Visuel précédent">' + I.prev + '</button>' +
    '<button class="gal-btn gal-next" type="button" aria-label="Visuel suivant">' + I.next + '</button>' +
    '<div class="gal-count"></div>';
  document.body.appendChild(lb);
  var box = lb.querySelector('.gal-lb-media'), lbCount = lb.querySelector('.gal-count');
  var lastFocus = null;

  function showLb() {
    box.innerHTML = media(items[cur], true); lbCount.innerHTML = count(cur);
    var v = box.querySelector('video'); if (v) play(v);
  }
  function openLb() {
    lastFocus = document.activeElement;
    cards.forEach(function (c) { var v = c.querySelector('video'); if (v) v.pause(); });
    soundOn = true; /* agrandir = regarder : on lance avec le son */
    showLb(); sound(); lb.classList.add('open'); document.documentElement.style.overflow = 'hidden';
    lb.querySelector('.gal-lb-close').focus();
  }
  function closeLb() {
    lb.classList.remove('open'); document.documentElement.style.overflow = '';
    setTimeout(function () { if (!lb.classList.contains('open')) box.innerHTML = ''; }, 300);
    layout(); if (lastFocus) lastFocus.focus();
  }
  function step(d) { cur = (cur + d + n) % n; showLb(); layout(); sound(); var v = cards[cur].querySelector('video'); if (v) v.pause(); }
  lb.querySelector('.gal-lb-close').addEventListener('click', closeLb);
  lb.querySelector('.gal-snd').addEventListener('click', toggleSound);
  lb.querySelector('.gal-prev').addEventListener('click', function () { step(-1); });
  lb.querySelector('.gal-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
  swipe(lb, step);

  function swipe(el, fn) {
    /* pavé tactile : glissement horizontal à deux doigts */
    var acc = 0, lock = 0;
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      var now = Date.now();
      if (now < lock) { lock = Math.max(lock, now + 120); return; } /* absorbe l'inertie du geste */
      acc += e.deltaX;
      if (Math.abs(acc) > 40) { fn(acc > 0 ? 1 : -1); acc = 0; lock = now + 450; }
    }, { passive: false });

    var x0 = null, y0 = 0;
    el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) fn(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  layout();
})();
