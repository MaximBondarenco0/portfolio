/* À propos — frise chronologique animée au scroll */
(function () {
  var TL = [
    { t: 'Baccalauréat', y: '2022', d: 'Lycée', x: 'Spécialités Mathématiques et SES.', c: '#9aa4b8' },
    { t: 'STAPS', y: '2022', d: 'Première année', x: 'Les cours me plaisaient, mais pas vraiment les débouchés. Une blessure m’a empêché de finir l’année, donc pas de diplôme. J’en garde le goût de l’effort et des challenges.', c: '#8fd19e' },
    { t: 'Digital Campus', y: '2023', d: 'Bachelor', x: 'Réorientation vers le marketing digital, dans une école très professionnalisante. Beaucoup de projets en équipe, qui m’ont appris à travailler à plusieurs et à gérer un projet. J’en sors avec un bachelor marketing digital et influence, et le titre RNCP de chef de projet digital.',
      links: [{ l: 'StudioBook', h: 'index.html?p=4' }, { l: 'Phyxel', h: 'index.html?p=5' }, { l: 'L’Harmony', h: 'index.html?p=6' }], c: '#7fd6ff' },
    { t: 'Xanlite Group', y: '2024', d: 'Sept. 2024', x: 'Arrivé comme community manager, je reprends peu à peu tout le digital quand l’équipe passe de 5 à 2.', c: '#ff4d5e', exp: true, tag: 'Alternance',
      links: [{ l: 'En savoir plus', h: 'index.html?p=1' }] },
    { t: 'OAC Location', y: '', d: '2025', x: 'Co-fondation d’une agence de location de voitures avec des amis.', c: '#c9ced6', exp: true, tag: 'Expérience pro',
      links: [{ l: 'En savoir plus', h: 'index.html?p=3' }] },
    { t: 'INSEEC x ECE', y: '2026', d: 'Sept. 2026', x: 'Programme Grande École, Grade de Master Ingénieur d’affaires Tech (M1).', c: '#c77dff' },
    { t: 'Klean Auto', y: '', d: 'Sept. 2026', x: 'Je lance ma boîte de nettoyage intérieur auto, en parallèle du M1.', c: '#c9a24b', exp: true, tag: 'Expérience pro',
      links: [{ l: 'En savoir plus', h: 'index.html?p=2' }] }
  ];

  var tl = document.getElementById('tl');
  var fill = document.getElementById('tlFill');
  var items = [];

  TL.forEach(function (s, i) {
    var left = i % 2 === 0;
    var tag = s.exp ? '<span class="tl-tag">' + s.tag + '</span>' : '';
    var date = '<div class="tl-date">' + (left ? tag + '<span>' + s.d + '</span>' : '<span>' + s.d + '</span>' + tag) + '</div>';
    var links = (s.links || []).map(function (k) { return '<a href="' + k.h + '">' + k.l + ' <span>→</span></a>'; }).join('');
    var card = '<div class="tl-card">' + date + '<div class="tl-t">' + s.t + '</div><div class="tl-x">' + s.x + '</div><div class="tl-links">' + links + '</div></div>';
    var year = '<div class="tl-year" style="color:' + s.c + '">' + s.y + '</div>';
    var el = document.createElement('div');
    el.className = 'tl-item' + (s.exp ? ' exp' : '');
    el.innerHTML =
      '<div class="tl-col l">' + (left ? card : year) + '</div>' +
      '<div class="tl-dot" style="background:' + s.c + ';box-shadow:0 0 0 6px rgba(255,255,255,0.08), 0 0 20px ' + s.c + '"></div>' +
      '<div class="tl-col r">' + (left ? year : card) + '</div>';
    tl.appendChild(el);
    items.push(el);
  });

  var raf = null;
  function check() {
    raf = null;
    var vh = window.innerHeight;
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      el.classList.toggle('on', r.top + 12 < vh * 0.75);
    });
    var r = tl.getBoundingClientRect();
    var p = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / r.height));
    fill.style.transform = 'scaleY(' + p.toFixed(3) + ')';
  }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  window.addEventListener('resize', check);
  check();
})();
