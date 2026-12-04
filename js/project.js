/* ==========================================================
   Pages projets — rendu des chapitres à partir de window.CHAPTERS
   Types de blocs : ps, tags, cards, checks, phases, duo, facts/hyps, changes, brand
   Doit être chargé AVANT base.js (qui branche les apparitions et le sommaire).
   ========================================================== */
(function () {
  var host = document.getElementById('chapters');
  var CH = window.CHAPTERS || [];
  if (!host) return;

  var CHECK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>';
  var ARROW = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>';

  function delay(j, mod, step) { return 'transition-delay:' + ((j % mod) * step).toFixed(2) + 's'; }
  function list(items, cls) {
    return items.map(function (it) { return '<div class="' + cls + '"><span class="bullet"></span>' + it + '</div>'; }).join('');
  }

  var html = CH.map(function (c) {
    var out = '<div class="pj-chap" data-chapter="' + c.n + ' · ' + c.lab + '">';
    out += '<section class="chap pj">' +
      '<div class="chap-side" data-rv="left"><div class="chap-num">' + c.n + '</div><div class="kicker">' + c.lab + '</div></div>' +
      '<div class="chap-body" data-rv="up"><h2>' + c.h + '</h2>' +
        (c.ps || []).map(function (p) { return '<p>' + p + '</p>'; }).join('') +
        (c.tags ? '<div class="pj-tags">' + c.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') +
      '</div></section>';

    if (c.cards) {
      out += '<div class="pj-cards">' + c.cards.map(function (m, j) {
        return '<div class="pj-card" data-rv="card" style="' + delay(j, 3, 0.1) + '"><div class="pj-card-i">' + m.i + '</div>' +
          '<div class="pj-card-t">' + m.t + '</div><div class="pj-card-x">' + m.x + '</div></div>';
      }).join('') + '</div>';
    }
    if (c.checks) {
      out += '<div class="pj-checks">' + c.checks.map(function (m, j) {
        return '<div class="pj-check" data-rv="card" style="' + delay(j, 2, c.checkDelay || 0.12) + '"><span class="pj-check-i">' + CHECK + '</span>' +
          '<div><div class="pj-check-t">' + m.t + '</div><div class="pj-check-x">' + m.x + '</div></div></div>';
      }).join('') + '</div>';
    }
    if (c.phases) {
      out += '<div class="pj-phases">' + c.phases.map(function (m, j) {
        return '<div class="pj-phase" data-rv="card" style="' + delay(j, 4, 0.12) + '"><span class="pj-phase-dot"></span>' +
          '<div class="pj-phase-k">' + m.k + '</div><div class="pj-phase-t">' + m.t + '</div>' +
          '<div class="pj-phase-l">' + list(m.items, 'pj-li') + '</div></div>';
      }).join('') + '</div>';
    }
    if (c.duo) {
      out += '<div class="pj-duo">' + c.duo.map(function (m, j) {
        return '<div class="pj-duo-card" data-rv="card" style="' + delay(j, 2, 0.15) + '"><div class="pj-duo-k">' + m.k + '</div>' +
          '<div class="pj-duo-t">' + m.t + '</div><div class="pj-duo-l">' + list(m.items, 'pj-li') + '</div></div>';
      }).join('') + '</div>';
    }
    if (c.hyps) {
      out += '<div class="pj-facts">' + (c.facts || []).map(function (f) { return '<span>' + f + '</span>'; }).join('') + '</div>' +
        '<div class="pj-hyps">' + c.hyps.map(function (h, j) {
          return '<div class="pj-hyp" data-rv="up30" style="' + delay(j, 2, 0.1) + '"><span class="pj-hyp-k">' + h.k + '</span>' +
            '<div><div class="pj-hyp-t">' + h.t + '</div><div class="pj-hyp-x">' + h.x + '</div></div></div>';
        }).join('') + '</div>';
    }
    if (c.changes) {
      out += '<div class="pj-changes"><div class="pj-ch-head"><span>Ce que les tests ont révélé</span><span></span><span class="acc">Ce qu’on a changé</span></div>' +
        c.changes.map(function (g) {
          return '<div class="pj-ch" data-rv="left40"><span class="a">' + g.a + '</span><span class="arr">' + ARROW + '</span><span class="b">' + g.b + '</span></div>';
        }).join('') + '</div>';
    }
    if (c.brand) {
      var b = c.brand;
      out += '<div class="pj-brand" data-rv="card">' +
        '<div class="pj-brand-cover"><img src="' + b.cover + '" alt="' + b.coverAlt + '" loading="lazy"></div>' +
        '<div class="pj-box"><div class="pj-box-k">Couleurs</div><div class="pj-pal">' +
          b.palette.map(function (p) { return '<div><span class="sw" style="background:' + p.h + '"></span><span class="n">' + p.n + '</span><span class="h">' + p.h + '</span></div>'; }).join('') +
        '</div></div>' +
        '<div class="pj-box pj-typo"><div class="pj-box-k">Typographies</div>' +
          '<div class="f1">Bricolage Grotesque</div><div class="d">Titres · Light, Regular, Medium, Bold</div>' +
          '<div class="f2">Inter</div><div class="d">Textes · Light, Regular, Medium, Bold</div>' +
        '</div></div>';
    }
    return out + '</div>';
  }).join('');

  host.innerHTML = html;
})();
