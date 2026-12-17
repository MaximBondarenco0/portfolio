/* ==========================================================
   Base commune — Portfolio Maxim Bondarenco
   ========================================================== */

/* Liens à compléter (demander à Maxim) */
window.SITE = {
  cv: 'assets/cv-maxim-bondarenco.pdf',
  linkedin: 'https://www.linkedin.com/in/maxim-bondarenco-185996451/',
  email: 'bondarencomaxim9@gmail.com'
};

(function () {
  /* L'écran de verrouillage (New York) ne s'affiche que si la visite commence par l'accueil :
     dès qu'une page est vue dans l'onglet, on le marque comme passé. */
  try { sessionStorage.setItem('mb-unlocked', '1'); } catch (e) {}

  /* ---------- Liens CV / LinkedIn ---------- */
  function wireLinks() {
    document.querySelectorAll('[data-link]').forEach(function (a) {
      var url = window.SITE[a.getAttribute('data-link')];
      if (url) {
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
      } else {
        a.addEventListener('click', function (e) { e.preventDefault(); });
      }
    });
  }

  /* ---------- Échelle k = min(w/1440, h/900) ---------- */
  function setK() {
    var k = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
    document.documentElement.style.setProperty('--k', k);
    return k;
  }
  window.getK = setK;
  window.addEventListener('resize', setK);
  setK();

  /* ---------- Apparitions au scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll('[data-rv]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('on'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || en.boundingClientRect.top < 0) {
          en.target.classList.add('on');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -14% 0px', threshold: 0 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Sommaire des chapitres ---------- */
  function initChapNav() {
    var secs = Array.prototype.slice.call(document.querySelectorAll('[data-chapter]'));
    if (!secs.length) return;
    var nav = document.createElement('div');
    nav.className = 'chapnav';
    nav.setAttribute('aria-hidden', 'true');
    nav.innerHTML = '<div class="bars">' + secs.map(function () { return '<span class="bar"></span>'; }).join('') +
      '</div><span class="lbl"></span>';
    document.body.appendChild(nav);
    var bars = nav.querySelectorAll('.bar');
    var lbl = nav.querySelector('.lbl');
    var last = -2;
    var raf = null;

    function check() {
      raf = null;
      var vh = window.innerHeight;
      var cur = -1;
      secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < vh * 0.5) cur = i; });
      if (cur === last) return;
      last = cur;
      bars.forEach(function (b, i) {
        b.classList.toggle('cur', i === cur);
        b.classList.toggle('past', i < cur);
      });
      nav.classList.toggle('on', cur >= 0);
      if (cur >= 0) lbl.textContent = secs[cur].getAttribute('data-chapter');
    }
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
    window.addEventListener('resize', check);
    check();
  }

  /* ---------- Zoom du fond au scroll ---------- */
  function initBgZoom() {
    var img = document.querySelector('.page-bg img');
    if (!img) return;
    var raf = null;
    function upd() {
      raf = null;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      img.style.transform = 'scale(' + (1.08 + 0.22 * p).toFixed(4) + ')';
    }
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    upd();
  }

  /* ---------- Lien « Mentions légales » en bas des pages (sauf accueil) ---------- */
  function addLegalFoot() {
    if (/mentions-legales/.test(location.pathname)) return;
    /* Pages plein écran (accueil, résumé) : lien fixé dans un coin, sans ajouter de scroll */
    var fixed = document.body.classList.contains('home');
    var page = fixed ? document.body : (document.querySelector('.page') || document.body);
    var f = document.createElement('footer');
    f.className = fixed ? 'legal-foot legal-fixed' : 'legal-foot';
    f.innerHTML = '<a href="mentions-legales.html">Mentions légales et confidentialité</a>';
    page.appendChild(f);
  }

  document.addEventListener('DOMContentLoaded', function () {
    addLegalFoot();
    wireLinks();
    initReveal();
    initChapNav();
    initBgZoom();
  });
})();
