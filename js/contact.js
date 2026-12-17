/* ==========================================================
   Popup de contact (Web3Forms) — réutilisable sur toutes les pages
   Contact.open(), Contact.close(), Contact.isOpen()
   ========================================================== */
(function () {
  var ACCESS_KEY = '782938dc-08b1-4331-8bd7-8e1a62618c40';
  var MAIL = (window.SITE && window.SITE.email) || 'bondarencomaxim9@gmail.com';
  var root = null;
  var open = false;

  var ICON_MAIL = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>';
  var ICON_X = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>';

  function build() {
    root = document.createElement('div');
    root.className = 'ct-root';
    root.innerHTML =
      '<div class="ct-bk" data-close></div>' +
      '<div class="ct-pop" role="dialog" aria-modal="true" aria-label="Me contacter">' +
        '<button class="gb ct-x" data-close aria-label="Fermer">' + ICON_X + '</button>' +
        '<div class="ct-ico">' + ICON_MAIL + '</div>' +
        '<div class="ct-h">Me contacter</div>' +
        '<div class="ct-form-view">' +
          '<div class="ct-lead">Une alternance, un projet ou une question ? Écrivez-moi, je réponds rapidement.</div>' +
          '<form class="ct-form" novalidate>' +
            '<div class="ct-row">' +
              '<label>Nom<input class="cin" name="name" type="text" required placeholder="Votre nom" autocomplete="name"></label>' +
              '<label>Email<input class="cin" name="email" type="email" required placeholder="votre@email.com" autocomplete="email"></label>' +
            '</div>' +
            '<label>Message<textarea class="cin" name="message" required rows="4" placeholder="Votre message…"></textarea></label>' +
            '<input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off">' +
            '<div class="ct-err" role="alert"></div>' +
            '<button class="cbtn" type="submit">Envoyer</button>' +
          '</form>' +
          '<div class="ct-alt">Ou directement : <button type="button" class="ct-copy">' + MAIL + '</button> <span class="ct-hint"></span></div>' +
          '<div class="ct-legal">Vos données servent uniquement à vous répondre. <a href="mentions-legales.html#confidentialite">En savoir plus</a></div>' +
        '</div>' +
        '<div class="ct-sent-view">' +
          '<div class="ct-thanks">Merci pour votre message ! Je vous réponds très vite.</div>' +
          '<button class="cbtn" data-close type="button">Fermer</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(root);

    root.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', close);
    });
    root.querySelector('.ct-copy').addEventListener('click', function () {
      var hint = root.querySelector('.ct-hint');
      var done = function () { hint.textContent = '(copiée)'; };
      try { navigator.clipboard.writeText(MAIL).then(done, done); } catch (e) { done(); }
    });
    root.querySelector('.ct-form').addEventListener('submit', send);
  }

  function send(e) {
    e.preventDefault();
    var form = e.target;
    var err = root.querySelector('.ct-err');
    var btn = form.querySelector('.cbtn');
    err.textContent = '';
    if (!form.checkValidity()) {
      err.textContent = 'Merci de remplir tous les champs avec un email valide.';
      return;
    }
    var data = {
      access_key: ACCESS_KEY,
      subject: 'Nouveau message depuis le portfolio',
      from_name: 'Portfolio Maxim Bondarenco',
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
      botcheck: form.botcheck.checked
    };
    btn.disabled = true;
    btn.textContent = 'Envoi…';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.success) {
          form.reset();
          root.classList.add('sent');
        } else {
          throw new Error((res && res.message) || 'Erreur');
        }
      })
      .catch(function () {
        err.textContent = 'L’envoi n’a pas fonctionné. Vous pouvez m’écrire directement à ' + MAIL + '.';
      })
      .then(function () {
        btn.disabled = false;
        btn.textContent = 'Envoyer';
      });
  }

  function openC(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (!root) build();
    root.classList.remove('sent');
    root.querySelector('.ct-hint').textContent = '';
    root.querySelector('.ct-err').textContent = '';
    // relance l'animation
    root.classList.remove('open');
    void root.offsetWidth;
    root.classList.add('open');
    open = true;
    setTimeout(function () {
      var f = root.querySelector('input[name="name"]');
      if (f && window.matchMedia('(pointer: fine)').matches) f.focus();
    }, 50);
  }

  function close() {
    if (!root) return;
    root.classList.remove('open');
    open = false;
    if (location.hash === '#contact') history.replaceState(null, '', location.pathname + location.search);
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) close(); });

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-contact]');
    if (t) openC(e);
  });

  window.Contact = { open: openC, close: close, isOpen: function () { return open; } };
})();
