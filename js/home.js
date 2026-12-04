/* ==========================================================
   Accueil — carrousel, dock, écran de verrouillage
   ========================================================== */
(function () {
  var ME = 'assets/img/maxim.webp';

  /* ---------- Données (maquette Carrousel) ---------- */
  var P = [
    { title: 'Mon profil', group: 0, date: 'M1 · 2026', cta: 'Voir mon profil', href: 'apropos.html',
      bgImg: 'assets/img/fond-profil.webp', bgPos: '50% 40%', img: ME, pos: '50% 12%',
      bg: 'linear-gradient(160deg, #2c3d73 0%, #6a46b0 55%, #e08a6a 100%)', thumb: ME, thumbPos: '50% 18%',
      descM: '3 ans d’alternance en marketing digital et deux activités lancées. Je vise le business et la tech.',
      desc: 'Spécialisé en marketing digital, avec 3 ans d’alternance et deux activités lancées, je veux développer mes compétences en business et en gestion de projet, au cœur de la tech et de l’IA.',
      m1: 'Master ingénieur d\'affaire dans la tech PGE INSEEC x ECE (M1)', m2: 'Je recherche : alternance Business Developer / Ingénieur d’affaires tech, sept. 2027',
      sub1: 'Business B2B · Tech & IA', sub2: 'Île-de-France' },
    { title: 'Xanlite Group', href: 'xanlite.html', vid: 'assets/video/xanlite.mp4', vidPos: '50% 62%', cat: 'Expérience pro', logo: true, group: 1,
      date: 'Alternance · 3e année', cta: 'Voir le projet', bgImg: 'assets/img/xanlite.webp', bgPos: '50% 50%', img: 'assets/img/xanlite.webp', pos: '50% 50%',
      bg: '#1a0607', thumb: 'assets/img/xanlite-icone.webp', thumbPos: '50% 50%',
      descM: '3 ans d’alternance en digital et e-commerce chez une marque d’éclairage LED.',
      desc: 'Assistant digital & e-commerce depuis 3 ans chez Xanlite, marque d’éclairage LED. J’ai repris le travail de toute l’équipe, passée de 5 à 2 : une vraie montée en compétences et une vision plus business et stratégique.',
      m1: 'Type de contrat: alternant', m2: 'Outils : PrestaShop, Suite adobe, Office 365, Figma, Canva, Claude, Meta',
      sub1: 'Expérience · Alternance', sub2: 'Depuis 2024' },
    { title: 'Klean Auto', href: 'klean-auto.html', focus: { x: 0.74, y: 0.58, ratio: 784 / 1559, wc: 940, ws: 1220 },
      vid: 'assets/video/klean-auto.mp4', vidPos: '50% 60%', cat: 'Expérience pro', logo: true, group: 1,
      date: 'Ma boîte · 2026', cta: 'Voir le projet', bgImg: 'assets/img/klean-auto.webp', bgPos: '50% 50%', img: 'assets/img/klean-auto.webp', pos: '50% 50%',
      bg: '#1b1a14', thumb: 'assets/img/klean-auto-icone.webp', thumbPos: '50% 50%',
      descM: 'Ma boîte de nettoyage intérieur auto, lancée de A à Z en Île-de-France.',
      desc: 'Nettoyage intérieur auto en Île-de-France, lancé de A à Z : matériel, offre, site web, fiche Google notée 5,0 ★, réseaux sociaux.',
      m1: 'Rôle : fondateur', m2: 'Outils : Claude, Vercel, Supabase, GitHub, Google Business, TikTok, Instagram',
      sub1: 'Expérience · Entrepreneuriat', sub2: 'Depuis septembre 2026' },
    { title: 'OAC Location', href: 'oac.html', vid: 'assets/video/oac.mp4', vidPos: '50% 42%', cat: 'Expérience pro', logo: true, group: 1,
      date: 'Co-fondation', cta: 'Voir le projet', bgImg: 'assets/img/oac.jpg', bgPos: '40% 60%', img: 'assets/img/oac.jpg', pos: '30% 66%',
      bg: '#2a0f0b', thumb: 'assets/img/oac-icone.webp', thumbPos: '50% 50%',
      descM: 'Une agence de location de voitures co-fondée avec des amis.',
      desc: 'Agence de location de voitures co-fondée avec des amis : création de l’agence, achat de la flotte, réseaux et clients. J\'y donne encore un coup de main, à côté de Klean Auto.',
      m1: 'Rôle : co-fondateur', m2: 'Flotte : Rs3, golf 8 R, Rs6, Gt3 rs, Classe G, clio 5, clio 5 alpine',
      sub1: 'Expérience · Entrepreneuriat', sub2: 'Co-fondation avec des amis' },
    { title: 'StudioBook', href: 'studiobook.html', cat: 'Projet d’école', logo: true, group: 2,
      date: 'Mémoire B3 · solo', cta: 'Voir le projet', bgImg: 'assets/img/studiobook.webp', bgPos: '50% 50%', img: 'assets/img/studiobook.webp', pos: '50% 60%',
      bg: '#071226', thumb: 'assets/img/studiobook-icone.webp', thumbPos: '50% 50%',
      descM: 'Projet fictif : le cadrage d’une appli de réservation de studios créatifs.',
      desc: 'Cadrage complet d’une marketplace de réservation de studios créatifs : stratégie, benchmark, maquette mobile, plan de lancement.',
      m1: 'Projet de fin d\'année pour la validation de mon bac +3', m2: '',
      sub1: 'Projet d’école · Digital Campus', sub2: 'Mené seul' },
    { title: 'Phyxel', href: 'phyxel.html', cat: 'Projet d’école', logo: true, group: 2,
      date: 'Projet de groupe', cta: 'Voir le projet', bgImg: 'assets/img/phyxel.webp', bgPos: '50% 50%', img: 'assets/img/phyxel.webp', pos: '60% 50%',
      bg: '#06201d', thumb: 'assets/img/phyxel-icone.webp', thumbPos: '50% 50%',
      descM: 'Projet fictif : une marketplace B2B qui relie les marques à des lieux physiques.',
      desc: 'Marketplace B2B qui connecte les marques aux annonces de location de local, studio etc... Nous faisons le liens entre marques et bailleurs pour permettre aux deux acteurs de se trouver rapidement.',
      m1: 'Rôle : gestion de projet, cadrage projet, stratégie marketing', m2: 'Liens : phyxel.vercel.app',
      sub1: 'Projet d’école · En groupe', sub2: 'Digital Campus' },
    { title: 'L’Harmony', href: 'harmony.html', cat: 'Projet d’école', logo: true, group: 2,
      date: 'Client réel', cta: 'Voir le projet', bgImg: 'assets/img/harmony.jpg', bgPos: '50% 50%', img: 'assets/img/harmony.jpg', pos: '50% 50%',
      bg: '#0d1f12', thumb: 'assets/img/harmony-icone.webp', thumbPos: '50% 50%',
      descM: 'Le site d’un hôtel-restaurant des Yvelines, livré en deux semaines.',
      desc: 'Le site d’un hôtel-restaurant dans les Yvelines : trouver le client, comprendre son besoin et lui livrer un site complet en deux semaines.',
      m1: 'Rôle : marketing et UX', m2: 'Site déployé pour un vrai client',
      sub1: 'Projet d’école · Client réel', sub2: 'Site bilingue' }
  ];
  var N = P.length;

  var GROUPS = [
    { label: 'Mon profil', icon: '<circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path>' },
    { label: 'Expériences', icon: '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><path d="M3 13h18"></path>' },
    { label: 'Projets d’école', icon: '<path d="M2 9l10-5 10 5-10 5z"></path><path d="M6 11v5c3 2 9 2 12 0v-5"></path>' }
  ];

  function svg(paths, size, sw) {
    return '<svg width="' + (size || 16) + '" height="' + (size || 16) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var I_LEFT = svg('<path d="M15 18l-6-6 6-6"></path>', 16, 2.2);
  var I_RIGHT = svg('<path d="M9 18l6-6-6-6"></path>', 16, 2.2);
  var I_OPEN = svg('<path d="M15 3h6v6"></path><path d="M9 21H3v-6"></path><path d="M21 3l-7 7"></path><path d="M3 21l7-7"></path>', 14, 2.2);
  var SB = '<span class="sb-logo"><span class="w">Studio</span><span class="b">Book</span></span>';

  function isSB(p) { return p.title === 'StudioBook'; }

  function chipHTML(p, cls) {
    return '<div class="chip ' + cls + '"><div class="chip-th"><img src="' + p.thumb + '" alt="" style="object-position:' + p.thumbPos + '">' +
      (isSB(p) ? SB : '') + '</div><div class="chip-txt"><b>' + p.title + '</b><span>' + p.cat + '</span></div></div>';
  }

  /* ---------- Construction ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var bgEls = [], cardEls = [], dotEls = [], dockEls = [], groupEls = [];

  P.forEach(function (p) {
    var im = document.createElement('img');
    im.src = p.bgImg; im.alt = ''; im.style.objectPosition = p.bgPos;
    $('bgs').appendChild(im);
    bgEls.push(im);
  });

  GROUPS.forEach(function (g, k) {
    var b = document.createElement('button');
    b.className = 'sbb';
    b.setAttribute('aria-label', g.label);
    b.innerHTML = svg(g.icon, 16, 2) + '<span class="lbl">' + g.label + '</span>';
    b.addEventListener('click', function () { go(P.findIndex(function (p) { return p.group === k; })); });
    $('groups').appendChild(b);
    groupEls.push(b);
  });

  P.forEach(function (p, i) {
    var el = document.createElement('div');
    el.className = 'cd';
    var media;
    if (p.focus) {
      media = '<div class="cd-focus"><img src="' + p.img + '" alt="" draggable="false"></div>';
    } else {
      media = '<img class="cd-img" src="' + p.img + '" alt="" draggable="false" style="object-position:' + p.pos + '">';
    }
    el.innerHTML =
      '<div class="cd-in" style="background:' + p.bg + '">' +
        media +
        '<div class="cd-vslot"></div>' +
        (p.logo ? chipHTML(p, 'chip-side') : '') +
        '<button class="cd-pick" aria-label="Afficher ' + p.title + '"></button>' +
        '<div class="cd-top">' +
          '<button class="gb r40" data-prev aria-label="Précédent">' + I_LEFT + '</button>' +
          '<a class="gb cd-cta" href="' + p.href + '">' + I_OPEN + ' ' + p.cta + '</a>' +
          '<button class="gb r40" data-next aria-label="Suivant">' + I_RIGHT + '</button>' +
        '</div>' +
        '<div class="cd-bot">' +
          (p.logo ? chipHTML(p, 'chip-in') : '') +
          '<div class="cd-row">' + (!p.logo ? '<div class="cd-title">' + p.title + '</div>' : '') + '<div class="cd-date">' + p.date + '</div></div>' +
          '<div class="cd-desc"><span class="m-hide">' + p.desc + '</span><span class="m-only">' + (p.descM || p.desc) + '</span></div>' +
          '<div class="cd-meta"><div>' + p.m1 + '</div><div>' + p.m2 + '</div></div>' +
        '</div>' +
        '<a class="cd-open" href="' + p.href + '" aria-label="' + p.cta + ' : ' + p.title + '"></a>' +
      '</div>';
    el.querySelector('.cd-pick').addEventListener('click', function () { go(i); });
    $('cards').appendChild(el);
    cardEls.push({
      el: el,
      img: el.querySelector('.cd-img'),
      fimg: el.querySelector('.cd-focus img'),
      vslot: el.querySelector('.cd-vslot'),
      side: el.querySelector('.chip-side'),
      pick: el.querySelector('.cd-pick'),
      top: el.querySelector('.cd-top'),
      bot: el.querySelector('.cd-bot'),
      open: el.querySelector('.cd-open'),
      links: el.querySelectorAll('a, .cd-top button')
    });

    var d = document.createElement('button');
    d.className = 'dot';
    d.setAttribute('aria-label', p.title);
    d.addEventListener('click', function () { go(i); });
    $('dots').appendChild(d);
    dotEls.push(d);

    var k = document.createElement('button');
    k.className = 'dk';
    k.setAttribute('aria-label', p.title);
    k.innerHTML = '<img src="' + p.thumb + '" alt="" draggable="false" style="object-position:' + p.thumbPos + ';background:' + p.bg + '">' +
      (isSB(p) ? SB : '') + '<span class="run"></span><span class="tip">' + p.title + '</span>';
    k.addEventListener('click', function () { go(i); });
    $('dockApps').appendChild(k);
    dockEls.push(k);
  });

  document.querySelectorAll('[data-prev]').forEach(function (b) { b.addEventListener('click', function () { go(sel - 1); }); });
  document.querySelectorAll('[data-next]').forEach(function (b) { b.addEventListener('click', function () { go(sel + 1); }); });

  /* ---------- État ---------- */
  var sel = 0;
  var vidTimer = null;

  function go(i) {
    sel = ((i % N) + N) % N;
    clearTimeout(vidTimer);
    cardEls.forEach(function (c) { c.vslot.innerHTML = ''; c.el.classList.remove('live'); });
    var s = sel;
    // Pas de vidéo : zoom lent sur l'image, lancé tout de suite
    if (!P[s].vid) cardEls[s].el.classList.add('live');
    else vidTimer = setTimeout(function () { if (sel === s) showVideo(s); }, 1500);
    render();
    try { history.replaceState(null, '', location.pathname + (sel ? '?p=' + sel : '') + location.hash); } catch (e) {}
  }

  function showVideo(i) {
    var p = P[i];
    if (!p.vid) return;
    var v = document.createElement('video');
    v.className = 'cd-vid';
    v.src = p.vid;
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.style.objectPosition = p.vidPos;
    v.addEventListener('loadeddata', function () { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); });
    cardEls[i].vslot.appendChild(v);
  }

  function render() {
    var cur = P[sel];
    // Largeur réelle des cartes : 480 px sur ordinateur, plus étroite sur mobile
    var CW = cardEls[0].el.offsetWidth || 480, CH = cardEls[0].el.offsetHeight || 510;
    var fk = CW / 480, mob = CW < 480;
    P.forEach(function (p, i) {
      var d = i - sel;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      var a = Math.abs(d), s = Math.sign(d);
      var tx = (a === 0 ? 0 : a === 1 ? 370 * s : a === 2 ? 620 * s : 800 * s) * fk;
      var ry = a === 0 ? 0 : a === 1 ? -24 * s : -34 * s;
      var sc = a === 0 ? 1 : a === 1 ? 0.84 : 0.7;
      var c = cardEls[i];
      var st = c.el.style;
      st.transform = 'translateX(' + tx + 'px) rotateY(' + ry + 'deg) scale(' + sc + ')';
      st.opacity = a <= 2 ? (a === 0 ? 1 : a === 1 ? 0.92 : 0.6) : 0;
      st.zIndex = 10 - a;
      st.pointerEvents = a <= 2 ? 'auto' : 'none';
      st.filter = a === 0 ? 'none' : 'brightness(0.8)';
      c.top.style.opacity = a === 0 ? 1 : 0;
      c.top.style.pointerEvents = a === 0 ? 'auto' : 'none';
      c.bot.style.opacity = a === 0 ? 1 : 0;
      c.pick.style.display = a === 0 ? 'none' : 'block';
      c.open.style.display = a === 0 ? 'block' : 'none';
      if (c.side) c.side.style.display = a !== 0 ? 'flex' : 'none';
      c.links.forEach(function (l) { l.tabIndex = a === 0 ? 0 : -1; });
      c.pick.tabIndex = a === 0 ? -1 : 0;

      // Image identique que la carte soit au centre ou sur le côté (plein cadre)
      if (c.fimg) {
        var f = p.focus, W = (a === 0 ? f.wc : f.ws) * fk;
        if (mob) W = Math.max(W, CH / f.ratio); // carte haute : l'image doit couvrir toute la hauteur
        var H = W * f.ratio;
        c.fimg.style.width = Math.round(W) + 'px';
        c.fimg.style.height = Math.round(H) + 'px';
        var L = CW / 2 - f.x * W, T = CH / 2 - f.y * H;
        if (mob) { L = Math.min(0, Math.max(CW - W, L)); T = Math.min(0, Math.max(CH - H, T)); }
        c.fimg.style.left = Math.round(L) + 'px';
        c.fimg.style.top = Math.round(T) + 'px';
      }

      bgEls[i].classList.toggle('on', i === sel);
      dotEls[i].classList.toggle('on', i === sel);
      dockEls[i].classList.toggle('on', i === sel);
    });
    groupEls.forEach(function (g, k) { g.classList.toggle('on', cur.group === k); });

    $('infoThumb').innerHTML = '<img src="' + cur.thumb + '" alt="" style="object-position:' + cur.thumbPos + ';background:' + cur.bg + '">' + (isSB(cur) ? SB : '');
    $('infoTitle').textContent = cur.title;
    $('infoSub1').textContent = cur.sub1;
    $('infoSub2').textContent = cur.sub2;
  }

  /* ---------- Navigation : molette, glisser, clavier ---------- */
  var stepLock = false, stepT = null, acc = 0;
  function canNav() { return !lockOn && !(window.Contact && Contact.isOpen()); }
  function step(dir) {
    if (stepLock) return;
    stepLock = true;
    clearTimeout(stepT);
    stepT = setTimeout(function () { stepLock = false; acc = 0; }, 650);
    go(sel + dir);
  }

  window.addEventListener('wheel', function (e) {
    if (!canNav()) return;
    var dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx) return;
    e.preventDefault();
    acc += dx;
    if (Math.abs(acc) > 40) { var d = acc > 0 ? 1 : -1; acc = 0; step(d); }
  }, { passive: false });

  var px = null, dragged = false;
  var stage = $('stage');
  stage.addEventListener('pointerdown', function (e) { px = e.clientX; dragged = false; });
  window.addEventListener('pointerup', function (e) {
    if (px == null || !canNav()) { px = null; return; }
    var dx = e.clientX - px;
    px = null;
    if (Math.abs(dx) > 60) { dragged = true; step(dx < 0 ? 1 : -1); }
  });
  // empêche le clic sur un lien après un glisser
  stage.addEventListener('click', function (e) {
    if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; }
  }, true);

  document.addEventListener('keydown', function (e) {
    if (!canNav()) return;
    if (e.key === 'ArrowRight') go(sel + 1);
    else if (e.key === 'ArrowLeft') go(sel - 1);
  });

  /* ---------- Écran de verrouillage ---------- */
  var lockEl = $('lock');
  var lockOn = !document.documentElement.classList.contains('no-lock');
  var TXT = 'Maxim Bondarenco · Portfolio';
  var typed = 0, lt0, lti, lt1;

  function unlock() {
    if (!lockOn) return;
    clearTimeout(lt0); clearInterval(lti); clearTimeout(lt1);
    typed = TXT.length; paintTyped();
    lockOn = false;
    lockEl.classList.add('out');
    setTimeout(function () { lockEl.style.display = 'none'; afterUnlock(); }, 850);
  }
  function paintTyped() {
    $('lockTyped').textContent = TXT.slice(0, typed);
    $('lockPh').style.display = typed === 0 ? '' : 'none';
    $('lockGo').classList.toggle('ready', typed >= TXT.length);
  }

  function afterUnlock() {
    if (location.hash === '#contact' && window.Contact) Contact.open();
  }

  if (lockOn) {
    try { sessionStorage.setItem('mb-unlocked', '1'); } catch (e) {}
    var now = new Date();
    $('lockTime').textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    $('lockDate').textContent = now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    paintTyped();
    lockEl.addEventListener('click', unlock);
    lockEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unlock(); } });
    lt0 = setTimeout(function () {
      lti = setInterval(function () {
        if (typed + 1 > TXT.length) { clearInterval(lti); lt1 = setTimeout(unlock, 550); }
        else { typed++; paintTyped(); }
      }, 55);
    }, 1100);
  }

  window.addEventListener('resize', function () { render(); });

  /* ---------- Démarrage ---------- */
  var q = parseInt(new URLSearchParams(location.search).get('p'), 10);
  go(isNaN(q) ? 0 : q);
  if (!lockOn) afterUnlock();
  window.addEventListener('hashchange', function () { if (location.hash === '#contact' && window.Contact) Contact.open(); });
})();
