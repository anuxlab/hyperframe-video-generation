/* HF helper library: deterministic (seeded) utilities + SVG characters. */
(function () {
  function rng(seed) { var a = seed >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var root = document.querySelector('[data-composition-id]');
  var ID = root.getAttribute('data-composition-id');
  var D = parseFloat(root.getAttribute('data-duration'));
  function $(s, c) { return (c || root).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || root).querySelectorAll(s)); }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  function split(node) {
    var t = node.textContent; node.textContent = ''; var out = [];
    for (var i = 0; i < t.length; i++) { var s = document.createElement('span'); s.className = 'ch';
      s.textContent = t[i]; node.appendChild(s); out.push(s); }
    return out;
  }
  function stars(tl, host, n, seed, o) {
    o = o || {}; var r = rng(seed), maxY = o.maxY || 700;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('div'); s.className = 'star'; var z = 1 + r() * 3;
      s.style.cssText = 'left:' + (r() * 1920) + 'px;top:' + (r() * maxY) + 'px;width:' + z + 'px;height:' + z + 'px;opacity:' + (.3 + r() * .7);
      host.appendChild(s);
      var d = 1 + r() * 2, rep = Math.ceil(D / d) + 1;
      tl.to(s, { opacity: .1 + r() * .3, duration: d, yoyo: true, repeat: rep, ease: 'sine.inOut' }, r() * 2);
    }
  }
  function sparks(tl, host, n, seed, o) { /* rising fireflies / embers, finite loops */
    o = o || {}; var r = rng(seed);
    for (var i = 0; i < n; i++) {
      var s = document.createElement('div'); s.className = 'star';
      var z = 4 + r() * 8, c = o.color || '#ffe9a6';
      s.style.cssText = 'left:' + (r() * 1920) + 'px;top:' + ((o.y0 || 500) + r() * (o.h || 450)) + 'px;width:' + z + 'px;height:' + z +
        'px;background:' + c + ';box-shadow:0 0 ' + (z * 3) + 'px ' + c + ';opacity:0';
      host.appendChild(s);
      var d = 3 + r() * 3, rep = Math.ceil(D / d) + 1, st = r() * 2;
      tl.to(s, { opacity: .9, duration: d / 2, yoyo: true, repeat: rep * 2, ease: 'sine.inOut' }, st);
      tl.to(s, { x: (r() - .5) * 220, y: -(40 + r() * 160), duration: d * rep, ease: 'none' }, st);
    }
  }
  function scene(fn) {
    window.__timelines = window.__timelines || {};
    var tl = gsap.timeline({ paused: true });
    fn(tl, { $: $, $$: $$, rng: rng, D: D, root: root, split: split, stars: stars, sparks: sparks, el: el });
    tl.set({}, {}, D);                       // pad so the timeline spans the whole slot
    window.__timelines[ID] = tl;
  }

  /* ---------------- Characters (inline SVG) ---------------- */
  var C = {};
  C.pip = function () { return '' +
  '<svg class="char pip" viewBox="0 0 220 300"><g class="body">' +
  '<line x1="110" y1="42" x2="110" y2="14" stroke="#9aa7b5" stroke-width="6" stroke-linecap="round"/>' +
  '<circle class="ant" cx="110" cy="10" r="9" fill="#ffd23f"/>' +
  '<rect x="50" y="40" width="120" height="92" rx="30" fill="#4fd1c5"/>' +
  '<rect x="62" y="54" width="96" height="62" rx="22" fill="#0f2a3a"/>' +
  '<ellipse class="eye eL" cx="90" cy="84" rx="11" ry="15" fill="#9ef5ff"/>' +
  '<ellipse class="eye eR" cx="130" cy="84" rx="11" ry="15" fill="#9ef5ff"/>' +
  '<path class="mouth" d="M96 106 Q110 116 124 106" stroke="#9ef5ff" stroke-width="4" fill="none" stroke-linecap="round"/>' +
  '<rect x="64" y="140" width="92" height="92" rx="26" fill="#f6f1e7"/>' +
  '<circle class="chest" cx="110" cy="186" r="16" fill="#ffd23f"/>' +
  '<g class="armL"><rect x="26" y="146" width="42" height="14" rx="7" fill="#4fd1c5"/><circle cx="28" cy="153" r="11" fill="#ffd23f"/></g>' +
  '<g class="armR"><rect x="152" y="146" width="42" height="14" rx="7" fill="#4fd1c5"/><circle cx="192" cy="153" r="11" fill="#ffd23f"/></g>' +
  '<rect x="78" y="232" width="20" height="28" rx="8" fill="#4fd1c5"/><rect x="122" y="232" width="20" height="28" rx="8" fill="#4fd1c5"/>' +
  '<ellipse cx="88" cy="268" rx="24" ry="14" fill="#2b3d4f"/><ellipse cx="132" cy="268" rx="24" ry="14" fill="#2b3d4f"/>' +
  '</g></svg>'; };

  C.luna = function () { return '' +
  '<svg class="char luna" viewBox="0 0 320 260"><g class="tail"><path d="M250 170 Q330 120 300 60 Q270 110 230 140Z" fill="#f08a3c"/><path d="M300 60 Q320 90 296 112 Q282 86 300 60Z" fill="#fff"/></g>' +
  '<g class="body"><ellipse cx="170" cy="170" rx="90" ry="52" fill="#f08a3c"/>' +
  '<rect x="105" y="196" width="18" height="46" rx="9" fill="#c8641f"/><rect x="215" y="196" width="18" height="46" rx="9" fill="#c8641f"/>' +
  '<rect x="135" y="200" width="18" height="42" rx="9" fill="#f08a3c"/><rect x="185" y="200" width="18" height="42" rx="9" fill="#f08a3c"/>' +
  '<g class="head"><path d="M58 90 L78 22 L112 70Z" fill="#f08a3c"/><path d="M130 70 L164 22 L176 92Z" fill="#f08a3c"/>' +
  '<path d="M80 40 L94 68 L72 76Z" fill="#5a2d14"/><path d="M146 44 L152 76 L136 72Z" fill="#5a2d14"/>' +
  '<ellipse cx="118" cy="118" rx="68" ry="54" fill="#f08a3c"/><path d="M70 130 Q118 190 166 130 Q118 150 70 130Z" fill="#fff"/>' +
  '<ellipse class="eye" cx="96" cy="108" rx="7" ry="10" fill="#2b1a10"/><ellipse class="eye" cx="140" cy="108" rx="7" ry="10" fill="#2b1a10"/>' +
  '<ellipse cx="118" cy="136" rx="9" ry="7" fill="#2b1a10"/></g></g></svg>'; };

  C.owl = function () { return '' +
  '<svg class="char owl" viewBox="0 0 240 300"><g class="body">' +
  '<ellipse cx="120" cy="180" rx="84" ry="100" fill="#8a5a3c"/><ellipse cx="120" cy="200" rx="52" ry="70" fill="#e8d3b0"/>' +
  '<path d="M52 92 L66 30 L100 70Z" fill="#8a5a3c"/><path d="M188 92 L174 30 L140 70Z" fill="#8a5a3c"/>' +
  '<ellipse cx="120" cy="104" rx="72" ry="64" fill="#8a5a3c"/>' +
  '<circle cx="88" cy="104" r="30" fill="#fff6d8"/><circle cx="152" cy="104" r="30" fill="#fff6d8"/>' +
  '<circle class="eye" cx="88" cy="106" r="13" fill="#1d1208"/><circle class="eye" cx="152" cy="106" r="13" fill="#1d1208"/>' +
  '<circle cx="88" cy="104" r="40" fill="none" stroke="#ffd23f" stroke-width="5"/><circle cx="152" cy="104" r="40" fill="none" stroke="#ffd23f" stroke-width="5"/>' +
  '<line x1="128" y1="104" x2="112" y2="104" stroke="#ffd23f" stroke-width="5"/>' +
  '<path d="M108 126 L120 148 L132 126Z" fill="#f2a516"/>' +
  '<g class="wingL"><path d="M44 150 Q10 210 50 260 Q70 200 62 150Z" fill="#6b4328"/></g>' +
  '<g class="wingR"><path d="M196 150 Q230 210 190 260 Q170 200 178 150Z" fill="#6b4328"/></g>' +
  '<rect x="80" y="262" width="22" height="22" rx="8" fill="#f2a516"/><rect x="138" y="262" width="22" height="22" rx="8" fill="#f2a516"/>' +
  '</g></svg>'; };

  C.octo = function () { var t = '', i; for (i = 0; i < 4; i++) {
      t += '<path class="tent t' + i + '" d="M' + (70 + i * 34) + ' 200 Q' + (50 + i * 40) + ' 250 ' + (80 + i * 30) + ' 290" stroke="#8e5bd1" stroke-width="22" fill="none" stroke-linecap="round"/>'; }
    return '' +
  '<svg class="char octo" viewBox="0 0 260 320"><g class="body">' + t +
  '<ellipse cx="130" cy="130" rx="86" ry="84" fill="#9b6be0"/>' +
  '<ellipse cx="104" cy="120" rx="16" ry="20" fill="#fff"/><ellipse cx="156" cy="120" rx="16" ry="20" fill="#fff"/>' +
  '<circle class="eye" cx="106" cy="124" r="8" fill="#1b1030"/><circle class="eye" cx="158" cy="124" r="8" fill="#1b1030"/>' +
  '<path d="M104 164 Q130 184 156 164" stroke="#1b1030" stroke-width="5" fill="none" stroke-linecap="round"/>' +
  '<path d="M44 78 Q130 -20 216 78 Q130 56 44 78Z" fill="#1c2a4a"/><rect x="40" y="70" width="180" height="14" rx="7" fill="#ffd23f"/>' +
  '<circle cx="130" cy="42" r="10" fill="#ffd23f"/></g></svg>'; };

  C.nimbus = function () { return '' +
  '<svg class="char nimbus" viewBox="0 0 520 320"><g class="tailg">' +
  '<circle cx="90" cy="200" r="50" fill="#5c6a8f"/><circle cx="150" cy="230" r="58" fill="#6b7aa3"/><circle cx="60" cy="240" r="34" fill="#4f5c80"/></g>' +
  '<g class="body"><circle cx="230" cy="210" r="86" fill="#7c8cb8"/><circle cx="310" cy="220" r="70" fill="#8a9ac6"/>' +
  '<circle cx="210" cy="260" r="50" fill="#6b7aa3"/></g>' +
  '<g class="head"><circle cx="400" cy="150" r="78" fill="#97a7d1"/>' +
  '<path d="M360 90 L346 28 L396 70Z" fill="#cdd7f5"/><path d="M430 84 L452 22 L470 90Z" fill="#cdd7f5"/>' +
  '<ellipse class="eye" cx="380" cy="146" rx="12" ry="16" fill="#1c2340"/><ellipse class="eye" cx="428" cy="146" rx="12" ry="16" fill="#1c2340"/>' +
  '<circle cx="384" cy="140" r="4" fill="#fff"/><circle cx="432" cy="140" r="4" fill="#fff"/>' +
  '<path class="mouth" d="M384 184 Q404 196 424 184" stroke="#1c2340" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>'; };

  C.star = function () { return '' +
  '<svg class="char fstar" viewBox="0 0 200 200"><defs><radialGradient id="sg"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#ffc83a"/></radialGradient></defs>' +
  '<circle class="halo" cx="100" cy="100" r="92" fill="#ffd96a" opacity=".25"/>' +
  '<polygon class="core" points="100,14 122,72 186,76 136,116 152,180 100,144 48,180 64,116 14,76 78,72" fill="url(#sg)" stroke="#fff3b0" stroke-width="4" stroke-linejoin="round"/></svg>'; };

  C.boat = function () { return '' +
  '<svg class="char boat" viewBox="0 0 420 300"><g class="hull">' +
  '<path d="M20 200 L400 200 Q370 270 300 270 L120 270 Q50 270 20 200Z" fill="#a8683a"/><rect x="20" y="192" width="380" height="14" rx="7" fill="#7a4524"/>' +
  '<line x1="210" y1="200" x2="210" y2="20" stroke="#5c3a1e" stroke-width="10"/>' +
  '<path class="sail" d="M220 30 Q330 100 300 180 L220 180Z" fill="#f6f1e7"/><path d="M200 50 L200 180 L120 180Q130 110 200 50Z" fill="#e8dcc2"/>' +
  '<path d="M210 20 L270 36 L210 52Z" fill="#e0453a"/></g></svg>'; };

  window.HF = { rng: rng, scene: scene, C: C, split: split, $: $, $$: $$, el: el, root: root, D: D, ID: ID };
})();
