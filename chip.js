/* Renders the pane header + offer banner from copy.js. Used by index.html (interactive) and states.html (static reference). */
(function () {
  var ICON = {
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h13l-3-3M19 16H6l3 3"/></svg>',
    dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v5h-5"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.3 2.5 13.7 0 16M12 4c-2.5 2.3-2.5 13.7 0 16"/></svg>',
    dash: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };
  function p(n) { return (n < 10 ? '0' : '') + n; }
  function fmt(left, typ) {
    var d = Math.floor(left / 86400), r = left % 86400;
    var t = p(Math.floor(r / 3600)) + ':' + p(Math.floor(r % 3600 / 60)) + ':' + p(left % 60);
    if (typ === 'per') return p(Math.floor(left / 3600)) + ':' + p(Math.floor(left % 3600 / 60)) + ':' + p(left % 60);
    return d > 0 ? d + 'd ' + t : t;
  }
  /* o: {lang, typ, left, gone, pop, menu, mode ('auto'|'col'|'all'), hover, name, domain} */
  function paneHtml(id, o) {
    var c = C[o.lang][o.typ], tm = c.tm > 0, off = o.gone || (tm && o.left <= 0), time = tm ? fmt(o.left, o.typ) : '';
    var tl = tm ? '<time data-tm>' + time + '</time>' : '';
    var mode = o.mode || 'auto';
    var h = '<div class="pane m-' + mode + (off ? ' nobnr' : '') + (o.hover ? ' hv-' + o.hover : '') + '" data-id="' + id + '">';
    h += '<div class="hdr"><span class="lft"><span class="nm">' + o.name + '</span>' +
      '<button class="cm" data-act="mock" data-msg="Starts commenting on the site (mock)" aria-label="Comment">' + ICON.comment + '<span class="cl">Comment</span><span class="tip tip2" role="tooltip"><b>Ask for changes</b>Click any part of the site and write what to change.</span></button></span>' +
      '<span class="mid"><span class="dgrp">' +
      '<button class="sw" data-act="mock" data-msg="Suggests another domain name (mock)" aria-label="Suggest another name">' + ICON.swap + '<span class="tip" role="tooltip">Suggest another name</span></button>' +
      '<button class="dom" data-act="mock" data-msg="Opens the domain (mock)">' + o.domain + '</button><span class="avl">is available!</span></span>' +
      '<button class="lnk" data-act="mock" data-msg="Opens Connect domain (mock)">Connect domain</button></span>' +
      '<span class="acts">' +
      '<span class="xtra"><button class="ib" data-act="mock" data-msg="Refreshes the preview (mock)" aria-label="Refresh preview">' + ICON.refresh + '<span class="tip" role="tooltip">Refresh preview</span></button>' +
      '<button class="ib" data-act="mock" data-msg="Opens the site in a new tab (mock)" aria-label="Open in new tab">' + ICON.ext + '<span class="tip" role="tooltip">Open in new tab</span></button></span>' +
      '<span class="more-wrap"><button class="more" data-act="menu" aria-label="More actions" aria-haspopup="menu" aria-expanded="' + !!o.menu + '">' + ICON.dots + (o.menu ? '' : '<span class="tip" role="tooltip">More actions</span>') + '</button>' +
      (o.menu ? '<div class="menu" role="menu">' +
        '<button class="mi mi3" role="menuitem" data-act="mock" data-msg="Starts commenting on the site (mock)">' + ICON.comment + 'Comment</button>' +
        '<button class="mi mi2" role="menuitem" data-act="mock" data-msg="Opens the domain (mock)">' + ICON.globe + o.domain + '</button>' +
        '<button class="mi mi1" role="menuitem" data-act="mock" data-msg="Opens Connect domain (mock)">' + ICON.link + 'Connect domain</button>' +
        '<button class="mi mi4" role="menuitem" data-act="mock" data-msg="Refreshes the preview (mock)">' + ICON.refresh + 'Refresh preview</button>' +
        '<button class="mi mi5" role="menuitem" data-act="mock" data-msg="Opens the site in a new tab (mock)">' + ICON.ext + 'Open in new tab</button>' +
        '<button class="mi mi6" role="menuitem" data-act="mock" data-msg="Opens the Wix dashboard (mock)">' + ICON.dash + 'Dashboard</button></div>' : '') +
      '</span><button class="dashb" data-act="mock" data-msg="Opens the Wix dashboard (mock)">Dashboard</button></span></div>';
    if (!off) {
      h += '<div class="bnr" role="region" aria-label="Wix plan offer">' +
        '<button class="bi" data-act="pop" aria-expanded="' + !!o.pop + '" aria-label="' + c.t + (tm ? '. Ends in ' + time : '') + '. Show terms"><span>' + c.t + '</span>' +
        (tm ? '<span class="dot" aria-hidden="true">&middot;</span><time data-tm role="timer">' + time + '</time>' : '') + '</button>' +
        '<button class="bu" data-act="save"><span class="l">' + c.c + '</span><span class="s">' + c.cn + '</span></button>' +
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
  var pw = document.getElementById('pane-w'), pc = document.getElementById('pane-c'), pn = document.getElementById('pane-n');
  if (!pw) return;
  var S = { ctx: 'chat', lang: 'H', typ: 'sea', mode: 'auto', w: 787, left: START.sea, gone: false, pop: {}, menu: {} };
  function mainId() { return S.ctx === 'side' ? 'w' : 'c'; }
  function opts(id) {
    var main = id === mainId();
    return { lang: S.lang, typ: S.typ, left: S.left, gone: S.gone, pop: S.pop[id], menu: S.menu[id] || (main && S.mode === 'menu'), mode: main ? (S.mode === 'menu' ? 'col' : S.mode) : 'auto', name: 'Flour & Fold', domain: 'flourandfold.us' };
  }
  function closeAll() { S.pop = {}; S.menu = {}; if (S.mode === 'menu') S.mode = 'col'; }
  function draw() {
    var a = document.activeElement, box = a && a.closest ? a.closest('[data-id]') : null, key = box ? box.dataset.id + '|' + (a.dataset.act || a.className) : null;
    document.getElementById('ctx-side').hidden = S.ctx !== 'side';
    document.getElementById('ctx-chat').hidden = S.ctx !== 'chat';
    document.getElementById('wctl').hidden = S.ctx !== 'chat';
    document.getElementById('chatstage').style.setProperty('--cw', S.w + 'px');
    document.getElementById('wv').textContent = S.w + ' px';
    if (S.ctx === 'side') pw.innerHTML = paneHtml('w', opts('w')); else pc.innerHTML = paneHtml('c', opts('c'));
    pn.innerHTML = paneHtml('n', opts('n'));
    sync();
    if (key) { var kid = key.split('|'); var el = document.querySelector('[data-id="' + kid[0] + '"] [data-act="' + kid[1] + '"]'); if (el) el.focus(); }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.top')) return;
    var b = e.target.closest('[data-act]'), box = e.target.closest('[data-id]');
    if (!b || !box) { if (S.pop.w || S.pop.c || S.pop.n || S.menu.w || S.menu.c || S.menu.n || S.mode === 'menu') { closeAll(); draw(); } return; }
    var id = box.dataset.id, act = b.dataset.act;
    if (act === 'pop') { var v = !S.pop[id]; closeAll(); S.pop[id] = v; }
    else if (act === 'menu') { var m = !(S.menu[id] || (id === mainId() && S.mode === 'menu')); closeAll(); S.menu[id] = m; }
    else if (act === 'dismiss') { S.gone = true; closeAll(); }
    else { closeAll(); toast(act === 'save' ? 'Opens the plan picker with the offer applied (mock)' : (b.dataset.msg || 'Mock')); }
    draw();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var id = null, act = null;
    ['w', 'c', 'n'].forEach(function (k) { if (id) return; if (S.pop[k]) { id = k; act = 'pop'; } else if (S.menu[k] || (k === mainId() && S.mode === 'menu')) { id = k; act = 'menu'; } });
    if (!id) return;
    closeAll(); draw(); var el = document.querySelector('[data-id="' + id + '"] [data-act="' + act + '"]'); if (el) el.focus();
  });
  function toast(t) { var el = document.getElementById('toast'); el.textContent = t; el.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function () { el.style.display = 'none'; }, 2200); }
  setInterval(function () {
    if (C[S.lang][S.typ].tm && S.left > 0) {
      S.left--; if (S.left === 0) draw();
      else [].forEach.call(document.querySelectorAll('[data-tm]'), function (e) { e.textContent = fmt(S.left, S.typ); });
    }
  }, 1000);
  function sync() {
    [].forEach.call(document.querySelectorAll('[data-cx]'), function (x) { x.setAttribute('aria-pressed', x.dataset.cx === S.ctx); });
    [].forEach.call(document.querySelectorAll('[data-l]'), function (x) { x.setAttribute('aria-pressed', x.dataset.l === S.lang); });
    [].forEach.call(document.querySelectorAll('[data-ty]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ty === S.typ); });
    [].forEach.call(document.querySelectorAll('[data-m]'), function (x) { x.setAttribute('aria-pressed', x.dataset.m === S.mode); });
  }
  [].forEach.call(document.querySelectorAll('[data-cx]'), function (b) { b.onclick = function () { S.ctx = b.dataset.cx; closeAll(); draw(); fit(); }; });
  [].forEach.call(document.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { S.lang = b.dataset.l; closeAll(); draw(); }; });
  [].forEach.call(document.querySelectorAll('[data-ty]'), function (b) { b.onclick = function () { S.typ = b.dataset.ty; S.left = START[S.typ]; S.gone = false; closeAll(); draw(); }; });
  [].forEach.call(document.querySelectorAll('[data-m]'), function (b) { b.onclick = function () { S.pop = {}; S.menu = {}; S.mode = b.dataset.m; draw(); }; });
  document.getElementById('cw').oninput = function () { S.w = +this.value; closeAll(); draw(); };
  document.getElementById('reset').onclick = function () { S.left = START[S.typ]; S.gone = false; closeAll(); draw(); };
  function fit() { var w = document.getElementById('wrap'), s = Math.min(1, w.clientWidth / 2000), st = document.getElementById('stage'); st.style.transform = 'scale(' + s + ')'; w.style.height = (1160 * s) + 'px'; }
  addEventListener('resize', fit); fit(); draw();
})();
