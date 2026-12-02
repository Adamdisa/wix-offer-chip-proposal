/* Renders the pane header + offer banner from copy.js. Used by index.html (interactive) and states.html (static reference). */
(function () {
  var ICON = {
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h13l-3-3M19 16H6l3 3"/></svg>',
    dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };
  function p(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(left, typ) {
    var d = Math.floor(left / 86400), r = left % 86400;
    var t = p(Math.floor(r / 3600)) + ':' + p(Math.floor(r % 3600 / 60)) + ':' + p(left % 60);
    if (typ === 'per') return p(Math.floor(left / 3600)) + ':' + p(Math.floor(left % 3600 / 60)) + ':' + p(left % 60);
    return d > 0 ? d + 'd ' + t : t;
  }
  /* o: {lang, typ, left, gone, pop, menu, cmp, hover, name, domain} */
  function paneHtml(id, o) {
    var c = C[o.lang][o.typ], tm = c.tm > 0, off = o.gone || (tm && o.left <= 0), time = tm ? fmt(o.left, o.typ) : '';
    var tl = tm ? '<time data-t>' + time + '</time>' : '';
    var h = '<div class="pane' + (o.cmp ? ' cmp' : '') + (off ? ' nobnr' : '') + (o.hover ? ' hv-' + o.hover : '') + '" data-id="' + id + '">';
    h += '<div class="hdr"><span class="nm">' + o.name + '</span><span class="mid">' +
      '<button class="sw" data-act="mock" aria-label="Suggest another name">' + ICON.swap + '<span class="tip" role="tooltip">Suggest another name</span></button>' +
      '<button class="dom" data-act="mock">' + o.domain + '</button><span class="avl">is available!</span>' +
      '<button class="lnk" data-act="mock">Connect domain</button></span>' +
      '<span class="acts"><button class="dashb" data-act="mock">Dashboard</button>' +
      '<button class="more" data-act="menu" aria-label="More actions" aria-haspopup="menu" aria-expanded="' + !!o.menu + '">' + ICON.dots + '</button>' +
      (o.menu ? '<div class="menu" role="menu"><button role="menuitem" data-act="mock">' + ICON.refresh + 'Refresh preview</button><button role="menuitem" data-act="mock">' + ICON.ext + 'Open in new tab</button></div>' : '') +
      '</span></div>';
    if (!off) {
      h += '<div class="bnr" role="region" aria-label="Wix plan offer">' +
        '<button class="bi" data-act="pop" aria-expanded="' + !!o.pop + '" aria-label="' + c.t + (tm ? '. Ends in ' + time : '') + '. Show terms"><span>' + c.t + '</span>' +
        (tm ? '<span class="dot" aria-hidden="true">&middot;</span><time data-t role="timer">' + time + '</time>' : '') + '</button>' +
        '<button class="bu" data-act="save">' + (o.cmp ? c.cn : c.c) + '</button>' +
        '<button class="bx" data-act="dismiss" aria-label="Dismiss offer">' + ICON.x + '</button>';
      if (o.pop) {
        h += '<div class="pop" role="region" aria-label="Offer terms"><b>' + c.pt + '</b>';
        if (c.bul) h += '<ul>' + c.bul.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' + (tm ? '<p>Time left ' + tl + '.</p>' : '');
        else h += '<p>' + c.pb + (tm ? tl + '.' : '') + '</p>';
        h += '<small>' + c.terms + '</small></div>';
      }
      h += '</div>';
    }
    return h + '</div>';
  }
  window.OfferBanner = { paneHtml: paneHtml, fmt: fmt };

  /* ---- interactive page ---- */
  var pw = document.getElementById('pane-w'), pn = document.getElementById('pane-n');
  if (!pw) return;
  var S = { lang: 'H', typ: 'sea', left: START.sea, gone: false, pop: {}, menu: {} };
  function opts(id, cmp) { return { lang: S.lang, typ: S.typ, left: S.left, gone: S.gone, pop: S.pop[id], menu: S.menu[id], cmp: cmp, name: 'Flour & Fold', domain: 'flourandfold.us' }; }
  function draw() {
    var a = document.activeElement, key = a && a.closest && a.closest('[data-id]') ? a.closest('[data-id]').dataset.id + '|' + (a.dataset.act || a.className) : null;
    pw.innerHTML = paneHtml('w', opts('w', false));
    pn.innerHTML = paneHtml('n', opts('n', true));
    if (key) { var kid = key.split('|'); var el = document.querySelector('[data-id="' + kid[0] + '"] [data-act="' + kid[1] + '"]'); if (el) el.focus(); }
  }
  function closeAll() { S.pop = {}; S.menu = {}; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'), box = e.target.closest('[data-id]');
    if (!b || !box) { if (S.pop.w || S.pop.n || S.menu.w || S.menu.n) { closeAll(); draw(); } return; }
    var id = box.dataset.id, act = b.dataset.act;
    if (act === 'pop') { var v = !S.pop[id]; closeAll(); S.pop[id] = v; }
    else if (act === 'menu') { var m = !S.menu[id]; closeAll(); S.menu[id] = m; }
    else if (act === 'dismiss') { S.gone = true; closeAll(); }
    else { closeAll(); if (act === 'save') toast('Opens the plan picker with the offer applied (mock)'); }
    draw();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && (S.pop.w || S.pop.n || S.menu.w || S.menu.n)) { var id = S.pop.w || S.menu.w ? 'w' : 'n', act = (S.pop[id] ? 'pop' : 'menu'); closeAll(); draw(); var el = document.querySelector('[data-id="' + id + '"] [data-act="' + act + '"]'); if (el) el.focus(); }
  });
  function toast(t) { var el = document.getElementById('toast'); el.textContent = t; el.style.display = 'block'; setTimeout(function () { el.style.display = 'none'; }, 2500); }
  setInterval(function () {
    if (C[S.lang][S.typ].tm && S.left > 0) {
      S.left--; if (S.left === 0) draw();
      else [].forEach.call(document.querySelectorAll('[data-t]'), function (e) { e.textContent = fmt(S.left, S.typ); });
    }
  }, 1000);
  function sync() {
    [].forEach.call(document.querySelectorAll('[data-l]'), function (x) { x.setAttribute('aria-pressed', x.dataset.l === S.lang); });
    [].forEach.call(document.querySelectorAll('[data-ty]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ty === S.typ); });
  }
  [].forEach.call(document.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { S.lang = b.dataset.l; closeAll(); sync(); draw(); }; });
  [].forEach.call(document.querySelectorAll('[data-ty]'), function (b) { b.onclick = function () { S.typ = b.dataset.ty; S.left = START[S.typ]; S.gone = false; closeAll(); sync(); draw(); }; });
  document.getElementById('reset').onclick = function () { S.left = START[S.typ]; S.gone = false; closeAll(); draw(); };
  function fit() { var w = document.getElementById('wrap'), s = Math.min(1, w.clientWidth / 2000), st = document.getElementById('stage'); st.style.transform = 'scale(' + s + ')'; w.style.height = (1160 * s) + 'px'; }
  addEventListener('resize', fit); fit(); sync(); draw();
})();
