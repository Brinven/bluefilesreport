/* Blue Files Report: desk.js
   1. Builds the scattered desk items.
   2. Makes the folder tabs swap the paper in place (progressive enhancement:
      the tabs are real links, and every page still works on its own without this file).
   3. Runs the "More details" fly-out on the report. */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');

  /* ------------------------------------------------------------------
     1. DESK ITEMS
     [file, alt text, wide layout, narrow layout, options]
     Layouts are [x, y, width, tilt in degrees, stacking order] in design
     units: the wide desk is 1440 units across, the narrow one is 430.
     To swap a picture, change the file name on its line.
     ------------------------------------------------------------------ */
  var ITEMS = [
    ['saucer-sketches.webp', 'Line drawings of saucer profiles reported at Helleland, Norway; Cowichan, British Columbia; and near Rabat, Morocco', [12, 65, 230, -3, 1], [6, 8, 124, -4, 1], { cls: 'item--photo item--print', w: 447, h: 447 }],
    ['ufo-blurry.webp', 'Blurry photo of an oval, saucer-like object in a blue sky', [184, 32, 166, -18, 5], [96, 2, 84, -16, 5], { cls: 'item--photo', w: 229, h: 180 }],
    ['saucer-photo.webp', 'Grainy black-and-white side view of a dark, saucer-shaped object', [236, 104, 177, 1, 3], [150, 46, 124, 2, 3], { cls: 'item--photo', w: 760, h: 277 }],
    ['compass-schematic.webp', 'Aged-parchment circular schematic of a saucer with paddle propellers, containment barrels and a gas-filled envelope', [429, 12, 210, 1.5, 1], [282, 4, 138, 2, 1], { w: 720, h: 624 }],
    ['fbi-memo.webp', 'Photocopy of an FBI office memorandum dated March 22, 1950, titled Flying Saucers, Information Concerning', [7, 274, 158, -1.5, 1], [4, 942, 96, -3, 2], { w: 569, h: 745 }],
    ['usb-stick.webp', 'Black USB flash drive', [-9, 494, 122, -55, 4], [-4, 1054, 88, -50, 4], { cls: 'item--decor', w: 308, h: 94 }],
    ['clipping-washington.webp', 'Newspaper clipping: Flying Saucers Seen Over Washington For 2nd Time In 4 Days', [6, 583, 151, 1.5, 2], [14, 1082, 100, 2, 2], { w: 433, h: 537 }],

    ['reactor-blueprint.webp', 'White-on-black technical sheet labeled Sport Model, side view, showing a reactor, reaction tower and emitters', [760, 4, 415, -.5, 1], [92, 928, 262, -1, 1], { w: 1200, h: 847 }],
    ['hidden-cover.webp', 'Book cover of Hidden in Plain Sight: Evidence of Exotic UFO Propulsion, by Chad Wanless and Professor Dave Palachik', [1122, 7, 248, 2, 4], [290, 952, 132, 3, 2], { w: 496, h: 731 }],
    ['ufology-cover.webp', 'Book cover of UFOLOGY by James M. McCampbell, showing a house at night with lights in the sky', [1019, 88, 198, -1, 6], [196, 1004, 104, -2, 4], { w: 214, h: 339 }],
    ['sky-photo.webp', 'Color photograph of a disc-shaped object in the clouds, captioned Provo, Utah, July 1966, pilot photograph', [874, 255, 112, 0, 4], [126, 1092, 92, 2, 5], { cls: 'item--photo', w: 459, h: 336 }],
    ['screen-schematic.webp', 'Blue-on-black grid schematic of a reactor or plasma confinement setup, with a glowing core and handwritten notes', [778, 372, 190, -1.5, 5], [236, 1112, 128, -2, 5], { w: 500, h: 375 }],
    ['pencil-drawing.jpg', 'Hand-drawn pencil cutaway of a saucer, with seats in the cabin and handwritten annotations', [830, 392, 247, 3, 3], [40, 1182, 190, 3, 3], { bg: [1080, 754] }],
    ['triangle-blueprint.jpg', 'Blue technical blueprint of a triangular craft labeled TR-3B, with a top view and a plan view showing the crew compartment, electromagnetic panels and a reactor', [1065, 392, 335, 1, 4], [220, 1212, 200, 1, 3], { bg: [736, 748] }],
    ['green-lights.webp', 'Dark photograph of two green glowing shapes', [1283, 431, 139, 6, 7], [340, 1132, 84, 6, 7], { cls: 'item--photo', w: 386, h: 436 }],
    ['reactor-cutaway.webp', 'Color cutaway diagrams of two reactor vessels, labeled a and b, showing the core, steam generators and pressurizer', [934, 602, 161, 0, 6], [120, 1302, 122, 0, 6], { w: 550, h: 409 }],
    ['pen.webp', 'Green Pentel P205 mechanical pencil', [775, 213, 25, 16, 12], [394, 952, 18, 12, 12], { cls: 'item--decor', w: 53, h: 563 }],
    ['sticky-emc2.webp', 'Yellow sticky note with the formulas E equals m c squared and E equals m left-right-arrow c squared', [760, 529, 147, .5, 11], [14, 1332, 100, -2, 8], { w: 462, h: 489 }]
  ];

  function buildItems() {
    var box = doc.querySelector('.items');
    if (!box) return;
    var frag = doc.createDocumentFragment();
    ITEMS.forEach(function (it) {
      var o = it[4] || {};
      var wide = it[2], nar = it[3], el;
      var path = 'images/desk/' + it[0];
      if (o.bg) {
        el = doc.createElement('div');
        el.setAttribute('role', 'img');
        el.setAttribute('aria-label', it[1]);
        el.style.aspectRatio = o.bg[0] + '/' + o.bg[1];
        el.style.background = 'url(' + path + ') center / cover no-repeat';
        el.className = 'item';
      } else {
        el = doc.createElement('img');
        el.src = path;
        el.alt = it[1];
        if (o.w && o.h) { el.width = o.w; el.height = o.h; }
        el.className = 'item' + (o.cls ? ' ' + o.cls : '');
        el.decoding = 'async';
        el.draggable = false;
      }
      el.style.cssText += ';--x:' + wide[0] + ';--y:' + wide[1] + ';--w:' + wide[2] + ';--r:' + wide[3] + 'deg;--z:' + wide[4];
      if (nar) {
        el.setAttribute('data-narrow', '1');
        el.style.cssText += ';--nx:' + nar[0] + ';--ny:' + nar[1] + ';--nw:' + nar[2] + ';--nr:' + nar[3] + 'deg;--nz:' + nar[4];
      }
      frag.appendChild(el);
    });
    box.appendChild(frag);
  }

  /* ------------------------------------------------------------------
     2. FOLDER TABS: swap the paper in place
     ------------------------------------------------------------------ */
  var TABS = {
    'report': { href: 'index.html', label: 'the Blue Files Report' },
    'appendix-a': { href: 'appendix-a.html', label: 'Appendix A' },
    'appendix-b': { href: 'appendix-b.html', label: 'Appendix B' },
    'science-papers': { href: 'science-papers.html', label: 'Science Papers' }
  };
  var panelEl = doc.getElementById('folder-panel');
  var statusEl = doc.getElementById('folder-status');
  var tabLinks = Array.prototype.slice.call(doc.querySelectorAll('.tabs .tab'));
  var pageKey = panelEl ? panelEl.getAttribute('data-panel') : null;
  var current = pageKey;
  var cache = {};          // key -> { html, title, attrs }
  var inflight = {};
  var swapToken = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function snapshot(el, title) {
    return { html: el.innerHTML, title: title, aria: el.getAttribute('aria-label') || '' };
  }

  function load(key) {
    if (cache[key]) return Promise.resolve(cache[key]);
    if (inflight[key]) return inflight[key];
    inflight[key] = fetch(TABS[key].href, { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (text) {
        var d = new DOMParser().parseFromString(text, 'text/html');
        var p = d.getElementById('folder-panel');
        if (!p) throw new Error('no panel');
        cache[key] = snapshot(p, d.title);
        delete inflight[key];
        return cache[key];
      })
      .catch(function (e) { delete inflight[key]; throw e; });
    return inflight[key];
  }

  function keyFromHash() {
    var h = (location.hash || '').replace(/^#/, '');
    return TABS[h] ? h : pageKey;
  }

  function markTabs(key) {
    tabLinks.forEach(function (a) {
      if (a.getAttribute('data-tab') === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function animate(el, frames, ms) {
    if (!el.animate || (reduce && reduce.matches)) return Promise.resolve();
    return el.animate(frames, { duration: ms, easing: 'ease-out' }).finished.catch(function () {});
  }

  function showTab(key, opts) {
    opts = opts || {};
    if (!TABS[key] || !panelEl) return;
    if (key === current) { root.classList.remove('swap-pending'); return; }
    var token = ++swapToken;
    load(key).then(function (data) {
      if (token !== swapToken) return;                      // a newer click won
      var out = opts.instant ? Promise.resolve() :
        animate(panelEl, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-14px)' }], 130);
      return out.then(function () {
        if (token !== swapToken) return;
        panelEl.innerHTML = data.html;
        panelEl.setAttribute('data-panel', key);
        panelEl.scrollTop = 0;
        current = key;
        markTabs(key);
        if (data.title) doc.title = data.title;
        if (statusEl) statusEl.textContent = 'Showing ' + TABS[key].label;
        root.classList.remove('swap-pending');
        if (opts.push) history.pushState({ tab: key }, '', '#' + key);
        if (!opts.instant) animate(panelEl, [{ opacity: 0, transform: 'translateX(16px)' }, { opacity: 1, transform: 'none' }], 200);
      });
    }).catch(function () {
      root.classList.remove('swap-pending');
      location.href = TABS[key].href;                       // fall back to a normal page load
    });
  }

  function initTabs() {
    if (!panelEl) return;
    cache[pageKey] = snapshot(panelEl, doc.title);
    tabLinks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var key = a.getAttribute('data-tab');
        if (!TABS[key]) return;
        e.preventDefault();
        if (key !== current) showTab(key, { push: true });
      });
      // Warm the cache as soon as someone points at or focuses a tab
      var warm = function () { var k = a.getAttribute('data-tab'); if (!cache[k]) load(k).catch(function () {}); };
      a.addEventListener('mouseenter', warm);
      a.addEventListener('focus', warm);
      a.addEventListener('touchstart', warm, { passive: true });
    });
    var onNav = function () { showTab(keyFromHash(), { instant: false }); };
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);

    // Deep link such as /#appendix-b
    var start = keyFromHash();
    if (start !== pageKey) showTab(start, { instant: true });
    else root.classList.remove('swap-pending');

    // Quietly fetch the other tabs so swaps feel instant
    setTimeout(function () {
      Object.keys(TABS).forEach(function (k) { if (!cache[k]) load(k).catch(function () {}); });
    }, 900);
  }

  /* ------------------------------------------------------------------
     3. "MORE DETAILS" FLY-OUT (event delegation, so it survives tab swaps)
     ------------------------------------------------------------------ */
  function setDrawer(toggle, open, focusToggle) {
    var id = toggle.getAttribute('aria-controls');
    var drawer = id && doc.getElementById(id);
    if (!drawer) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.classList.toggle('is-open', open);
    if (!open && focusToggle) toggle.focus();
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.more-toggle');
    if (t) { setDrawer(t, t.getAttribute('aria-expanded') !== 'true'); return; }
    // Click on the paper outside the fly-out closes it
    var open = doc.querySelector('.more-toggle[aria-expanded="true"]');
    if (open && !(e.target.closest && e.target.closest('.drawer'))) setDrawer(open, false);
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = doc.querySelector('.more-toggle[aria-expanded="true"]');
    if (open) { setDrawer(open, false, true); }
  });

  buildItems();
  initTabs();
})();
