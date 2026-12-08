/* Simulation électromagnétique (FDTD) du montage « pile, ampoule, fils » : carte de la densité d'énergie et du vecteur de Poynting,
   zoom sur la pile et l'ampoule, mise en mouvement des électrons du filament, bilan de la localisation de l'énergie, courant dans l'ampoule.
   Conteneur :  <div class="fd-fig" data-cas="epingle_R12,epingle_R03,epingle_R5"></div>   (le premier cas est affiché au départ)
   Les données sont dans /data/ampoule/<cas>.json et <cas>.bin (calculées hors ligne ; voir la page).
   Nécessite dynsys.js. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', GR = '#006C65', GRIS = '#64748B', AXE = '#94A3B8', COND = '#475569';
  var CACHE = {};

  function pct(x) { var p = 100 * x; return nf(p, Math.abs(p) < 1 ? 2 : Math.abs(p) < 10 ? 1 : 0) + ' %'; }
  function reduit() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* palette de la carte d'énergie : blanc -> bleu -> violet -> orangé */
  var STOPS = [[0, [248, 250, 252]], [0.22, [214, 230, 244]], [0.45, [112, 168, 213]], [0.65, [24, 100, 160]], [0.82, [138, 52, 150]], [1, [232, 98, 40]]];
  var LUT = (function () {
    var l = new Uint8ClampedArray(256 * 4), i, k;
    for (i = 0; i < 256; i++) {
      var x = i / 255;
      for (k = 1; k < STOPS.length - 1 && x > STOPS[k][0]; k++);
      var a = STOPS[k - 1], b = STOPS[k], f = (x - a[0]) / (b[0] - a[0]);
      for (var c = 0; c < 3; c++) l[4 * i + c] = a[1][c] + f * (b[1][c] - a[1][c]);
      l[4 * i + 3] = 255;
    }
    return l;
  })();

  function charger(nom) {
    if (CACHE[nom]) return CACHE[nom];
    var base = '/data/ampoule/' + nom;
    CACHE[nom] = fetch(base + '.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (m) {
      return fetch(base + '.bin').then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (b) {
        var nfm = m.nf, w = m.w, h = m.h, hs = Math.floor(h / m.stride), ws = Math.floor(w / m.stride);
        m.hs = hs; m.ws = ws;
        m.U8 = new Uint8Array(b, m.offsets.u, nfm * h * w);
        m.MAG = new Uint8Array(b, m.offsets.mag, nfm * hs * ws);
        m.ANG = new Uint8Array(b, m.offsets.ang, nfm * hs * ws);
        return m;
      });
    });
    return CACHE[nom];
  }

  function stage(host, hauteur) {
    var wrap = el('div', 'dyn-stage'), cv = el('canvas');
    wrap.appendChild(cv); host.appendChild(wrap);
    var S = { wrap: wrap, cv: cv, ctx: cv.getContext('2d'), W: 0, H: 0, labs: {} };
    S.mesurer = function () {
      var w = Math.max(160, wrap.clientWidth || 300), h = hauteur(w), d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (w === S.W && h === S.H) return false;
      S.W = w; S.H = h; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px';
      S.ctx.setTransform(d, 0, 0, d, 0, 0);
      return true;
    };
    S.etq = function (id, col, left, top, ax, ay, html) {
      var e = S.labs[id];
      if (!e) { e = el('span', 'sch-l dyn-etq', ''); e.style.background = 'rgba(255,255,255,.8)'; e.style.padding = '0 2px'; wrap.appendChild(e); S.labs[id] = e; }
      e.style.color = col; e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = 'translate(' + (-100 * ax) + '%,' + (-100 * ay) + '%)';
      if (e.innerHTML !== html) e.innerHTML = html;
      e.style.display = html ? '' : 'none';
    };
    S.mesurer();
    return S;
  }

  function fleche(g, x1, y1, x2, y2, col, lw, h) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 1.5) return;
    var a = Math.atan2(y2 - y1, x2 - x1); h = Math.min(h, L * 0.8);
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - 0.6 * h * Math.cos(a), y2 - 0.6 * h * Math.sin(a)); g.stroke();
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - h * Math.cos(a - 0.42), y2 - h * Math.sin(a - 0.42)); g.lineTo(x2 - h * Math.cos(a + 0.42), y2 - h * Math.sin(a + 0.42)); g.closePath(); g.fill();
  }

  function Fig(host) {
    var noms = (host.dataset.cas || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var M = null, pos = 0, joue = !reduit(), vit = 1, dernier = 0, off = null, offc = null, centre = null;
    var titre = el('div', 'fd-choix'); host.appendChild(titre);
    var msg = el('p', 'dyn-cap', 'Chargement de la simulation…'); host.appendChild(msg);
    var boite = el('div', 'fd-boite'); host.appendChild(boite);
    boite.style.display = 'none';

    var A = stage(boite, function (w) { return M ? clamp(Math.round(w * M.h / M.w), 90, 420) : 100; });
    A.cv.setAttribute('aria-label', 'Carte de la densité d\'énergie électromagnétique et du vecteur de Poynting dans le plan du circuit.');
    var rang = el('div', 'fd-rang'); boite.appendChild(rang);
    var gz = el('div', 'fd-col'), gf = el('div', 'fd-col'); rang.appendChild(gz); rang.appendChild(gf);
    var Z = stage(gz, function (w) { return Math.round(w * 0.9); });
    Z.cv.setAttribute('aria-label', 'Zoom sur la pile et l\'ampoule.');
    var F = stage(gf, function (w) { return Math.round(w * 0.9); });
    F.cv.setAttribute('aria-label', 'Électrons de conduction dans le filament de l\'ampoule.');

    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="fd-degrade"></i><span>densité d\'énergie électromagnétique (échelle logarithmique, faible → forte)</span></span>'
      + '<span><i class="jm-pt" style="background:' + PK + '"></i><span>vecteur de Poynting <span style="white-space:nowrap">(flèche en rose)</span></span></span>';
    boite.appendChild(leg);

    // où est l'énergie fournie par la pile
    var bil = el('div', 'fd-bil'), segs = {};
    var BAR = [['amp', 'Ampoule', PK], ['ctr', 'Champs près du centre', OR], ['fil', 'Champs le long des fils', BL], ['ray', 'Rayonnée vers l\'extérieur', '#94A3B8']];
    var barre = el('div', 'fd-pile');
    BAR.forEach(function (c) { var s = el('i', ''); s.style.background = c[2]; barre.appendChild(s); segs[c[0]] = s; });
    var lg2 = el('div', 'fd-lg2'), vals = {};
    BAR.forEach(function (c) { var s = el('span', '', '<i style="background:' + c[2] + '"></i>' + c[1] + ' : <b></b>'); lg2.appendChild(s); vals[c[0]] = s.querySelector('b'); });
    var ttl = el('p', 'fd-sous', ''); bil.appendChild(ttl); bil.appendChild(barre); bil.appendChild(lg2); boite.appendChild(bil);

    var G = stage(boite, function (w) { return clamp(Math.round(w * 0.42), 190, 280); });
    G.cv.setAttribute('aria-label', 'Courant dans l\'ampoule en fonction du temps.');
    var btns = el('p', 'dyn-btns jm-btns'); boite.appendChild(btns);
    var bJoue = D.bouton(btns, '', function () { joue = !joue; self.anime = joue; if (joue) { dernier = 0; if (M && pos >= M.nf - 1.01) pos = 0; D.lancer(); } maj(); dessiner(); });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Depuis le début', function () { pos = 0; joue = true; self.anime = true; dernier = 0; D.lancer(); maj(); });
    var cur = el('label', 'fd-cur', '<span>temps</span>'), rg = el('input'); rg.type = 'range'; rg.min = 0; rg.max = 1000; rg.value = 0; cur.appendChild(rg); boite.appendChild(cur);
    rg.addEventListener('input', function () { if (!M) return; pos = +rg.value / 1000 * (M.nf - 1); joue = false; self.anime = false; maj(); dessiner(); });
    var lv = el('label', 'fd-cur', '<span>vitesse</span>'), rv = el('input'); rv.type = 'range'; rv.min = -1; rv.max = 1; rv.step = 0.01; rv.value = 0; lv.appendChild(rv); boite.appendChild(lv);
    rv.addEventListener('input', function () { vit = Math.pow(10, +rv.value); });
    var lect = el('div', 'jm-lect'), cT = el('div', 'jm-carte'), cI = el('div', 'jm-carte'), cP = el('div', 'jm-carte');
    [[cT, 'Temps écoulé'], [cI, 'Courant dans l\'ampoule'], [cP, 'Puissance reçue']].forEach(function (c) { c[0].appendChild(el('span', 'jm-k', c[1])); c[0].appendChild(el('span', 'jm-v')); lect.appendChild(c[0]); });
    boite.appendChild(lect);
    function maj() { bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture'; }
    maj();

    var self = { surveille: host, visible: true, anime: false };
    // électrons du filament
    var elec = [], i;
    for (i = 0; i < 26; i++) elec.push({ x: Math.random(), y: Math.random() });

    function choisir(nom) {
      msg.style.display = ''; msg.textContent = 'Chargement de la simulation…'; boite.style.display = 'none';
      charger(nom).then(function (m) {
        M = m; pos = 0; msg.style.display = 'none'; boite.style.display = '';
        off = document.createElement('canvas'); off.width = M.w; off.height = M.h;
        A.mesurer(); Z.mesurer(); F.mesurer(); G.mesurer();
        ttl.innerHTML = 'Où se trouve l\'énergie fournie par la pile depuis la fermeture de l\'interrupteur ?';
        joue = !reduit(); self.anime = joue; maj(); dernier = 0; D.lancer();
        marquer(nom); dessiner();
      }).catch(function () { msg.textContent = 'Les données de la simulation sont introuvables.'; });
    }
    function marquer(nom) { Array.prototype.forEach.call(titre.children, function (b) { b.className = b.dataset.cas === nom ? 'fd-on' : ''; }); }
    if (noms.length > 1) {
      var lab = { epingle_R03: 'Ampoule de faible résistance', epingle_R12: 'Ampoule adaptée', epingle_R5: 'Ampoule de grande résistance', ligne_adaptee: 'Ampoule adaptée', ligne_R4: 'Ampoule de grande résistance' };
      noms.forEach(function (n) { var b = D.bouton(titre, lab[n] || n, function () { choisir(n); }); b.dataset.cas = n; });
    }

    function interp(arr, t) { var ts = M.t, lo = 0, hi = ts.length - 1; if (t <= ts[0]) return arr[0]; if (t >= ts[hi]) return arr[hi]; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ts[m] <= t) lo = m; else hi = m; } var f = (t - ts[lo]) / (ts[hi] - ts[lo]); return arr[lo] + f * (arr[hi] - arr[lo]); }

    self.pas = function () {
      if (!M) return;
      var t = performance.now(); if (!dernier) dernier = t;
      var dt = Math.min(0.05, (t - dernier) / 1000); dernier = t;
      pos += dt * vit * 14;
      if (pos >= M.nf - 1) { pos = M.nf - 1; joue = false; self.anime = false; maj(); }
      dessiner();
    };

    function cartePlan(S, sx, sy, sw, sh, k) {
      // dessine la fenêtre (sx, sy, sw, sh) en cellules de la carte, avec flèches de Poynting
      var g = S.ctx, W = S.W, H = S.H, sc = W / sw;
      g.imageSmoothingEnabled = true; g.drawImage(off, sx, sy, sw, sh, 0, 0, W, H);
      // conducteurs
      g.strokeStyle = COND; g.lineWidth = Math.max(1.6, sc * 0.5); g.lineJoin = 'round'; g.lineCap = 'round';
      M.paths.forEach(function (p) { g.beginPath(); p.forEach(function (q, j) { var x = (q[0] - sx) * sc, y = (q[1] - sy) * sc; if (j) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); });
      // flèches de Poynting
      var espace = clamp(S.W / 18, 18, 30), st = M.stride, nx = Math.max(1, Math.round(espace / (st * sc))), ix, iy;
      var i0 = Math.max(0, Math.floor(sx / st)), i1 = Math.min(M.ws, Math.ceil((sx + sw) / st)), j0 = Math.max(0, Math.floor(sy / st)), j1 = Math.min(M.hs, Math.ceil((sy + sh) / st));
      var base = k * M.hs * M.ws;
      for (iy = j0; iy < j1; iy += nx) for (ix = i0; ix < i1; ix += nx) {
        var q = M.MAG[base + iy * M.ws + ix]; if (q < 70) continue;
        var an = M.ANG[base + iy * M.ws + ix] / 255 * TAU - Math.PI, L = (0.3 + 0.7 * (q - 70) / 185) * espace * 0.95;
        var cx = (ix * st + st / 2 - sx) * sc, cy = (iy * st + st / 2 - sy) * sc, dx = Math.cos(an) * L / 2, dy = -Math.sin(an) * L / 2;
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, 'rgba(255,255,255,.9)', 3.6, 7.5);
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, PK, 1.7, 7);
      }
    }

    function dessiner() {
      if (!M) return;
      var k = Math.round(clamp(pos, 0, M.nf - 1)), t = M.frames_t[k];
      var u = M.U8, n = M.w * M.h, p = k * n, im = off.getContext('2d').createImageData(M.w, M.h), j;
      for (j = 0; j < n; j++) { var c = u[p + j] * 4; im.data[4 * j] = LUT[c]; im.data[4 * j + 1] = LUT[c + 1]; im.data[4 * j + 2] = LUT[c + 2]; im.data[4 * j + 3] = 255; }
      off.getContext('2d').putImageData(im, 0, 0);
      var lp = M.lamp, pl = M.pile, cxm = lp.o === 'x' ? (lp.x0 + lp.x1) / 2 : lp.x, cym = lp.o === 'x' ? (lp.y + (pl.o === 'x' ? pl.y : (pl.y0 + pl.y1) / 2)) / 2 : (lp.y0 + lp.y1) / 2;
      var If = 1 / M.R, I = interp(M.Il, t), x = I / If;
      // --- vue d'ensemble
      A.mesurer(); cartePlan(A, 0, 0, M.w, M.h, k);
      var sa = A.W / M.w;
      // pile et ampoule sur la vue d'ensemble : repères
      A.etq('pile', BL, (pl.o === 'x' ? (pl.x0 + pl.x1) / 2 : pl.x) * sa, ((pl.o === 'x' ? pl.y : pl.y0) - 3) * sa, 0.5, 1, 'pile');
      A.etq('amp', PK, (lp.o === 'x' ? (lp.x0 + lp.x1) / 2 : lp.x) * sa, ((lp.o === 'x' ? lp.y : lp.y1) + 3) * sa, 0.5, 0, 'ampoule');
      // --- zoom au centre
      Z.mesurer(); var half = 22, sx0 = clamp(Math.round(cxm - half), 0, M.w - 2 * half), sy0 = clamp(Math.round(cym - half), 0, Math.max(0, M.h - 2 * half)), sw = Math.min(2 * half, M.w), sh = Math.min(2 * half, M.h);
      cartePlan(Z, sx0, sy0, sw, sh, k);
      var sz = Z.W / sw;
      function marqueLamp(S, s, ox, oy) {
        var g = S.ctx;
        if (lp.o === 'x') { var lx0 = (lp.x0 - ox) * s, lx1 = (lp.x1 - ox) * s, ly = (lp.y - oy) * s; g.fillStyle = 'rgba(251,191,36,' + (0.12 + 0.88 * Math.min(1, x * x)).toFixed(2) + ')'; g.fillRect(lx0, ly - 5, lx1 - lx0, 10); g.strokeStyle = OR; g.lineWidth = 1.6; g.strokeRect(lx0, ly - 5, lx1 - lx0, 10); }
        else { var lx = (lp.x - ox) * s, ly0 = (lp.y0 - oy) * s, ly1 = (lp.y1 - oy) * s; g.fillStyle = 'rgba(251,191,36,' + (0.12 + 0.88 * Math.min(1, x * x)).toFixed(2) + ')'; g.fillRect(lx - 5, ly0, 10, ly1 - ly0); g.strokeStyle = OR; g.lineWidth = 1.6; g.strokeRect(lx - 5, ly0, 10, ly1 - ly0); }
      }
      marqueLamp(Z, sz, sx0, sy0);
      var zg = Z.ctx; zg.strokeStyle = BL; zg.lineWidth = 2.2;
      if (pl.o === 'x') { var px0 = (pl.x0 - sx0) * sz, px1 = (pl.x1 - sx0) * sz, py = (pl.y - sy0) * sz; zg.beginPath(); zg.moveTo(px0, py - 8); zg.lineTo(px0, py + 8); zg.moveTo(px1, py - 12); zg.lineTo(px1, py + 12); zg.stroke(); }
      else { var qx = (pl.x - sx0) * sz, qy0 = (pl.y0 - sy0) * sz, qy1 = (pl.y1 - sy0) * sz, qm = (qy0 + qy1) / 2; zg.beginPath(); zg.moveTo(qx - 12, qm - 3); zg.lineTo(qx + 12, qm - 3); zg.moveTo(qx - 6, qm + 3); zg.lineTo(qx + 6, qm + 3); zg.stroke(); }
      Z.etq('pile', BL, (pl.o === 'x' ? (pl.x0 + pl.x1) / 2 - sx0 : pl.x - sx0) * sz, ((pl.o === 'x' ? pl.y - sy0 - 3 : (pl.y0 + pl.y1) / 2 - sy0 - 4)) * sz, pl.o === 'x' ? 0.5 : -0.2, 1, 'pile');
      Z.etq('amp', PK, (lp.o === 'x' ? (lp.x0 + lp.x1) / 2 - sx0 : lp.x - sx0) * sz, (lp.o === 'x' ? lp.y - sy0 + 3.5 : (lp.y0 + lp.y1) / 2 - sy0 + 5) * sz, lp.o === 'x' ? 0.5 : -0.2, 0, 'ampoule');
      // --- filament : électrons de conduction
      F.mesurer(); var g = F.ctx, W = F.W, H = F.H;
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var fy = H * 0.5, fx0 = W * 0.1, fx1 = W * 0.9, fh = H * 0.15;
      g.fillStyle = 'rgba(251,191,36,' + (0.1 + 0.9 * Math.min(1, x * x)).toFixed(2) + ')'; g.fillRect(fx0, fy - fh, fx1 - fx0, 2 * fh);
      g.strokeStyle = OR; g.lineWidth = 2; g.strokeRect(fx0, fy - fh, fx1 - fx0, 2 * fh);
      g.strokeStyle = COND; g.lineWidth = 3; g.beginPath(); g.moveTo(0, fy); g.lineTo(fx0, fy); g.moveTo(fx1, fy); g.lineTo(W, fy); g.stroke();
      // champ électrique dans le filament (vers la gauche : sens du courant conventionnel dans l'ampoule)
      var vd = x * 0.9;
      var dtp = 0.016 * vit;
      elec.forEach(function (e) {
        if (joue) e.x += dtp * vd * 2.2;   // les électrons vont dans le sens opposé au courant
        e.x = ((e.x % 1) + 1) % 1;
        var ex = fx0 + e.x * (fx1 - fx0), ey = fy - fh * 0.8 + e.y * fh * 1.6;
        g.beginPath(); g.arc(ex, ey, 3.4, 0, TAU); g.fillStyle = BL; g.fill(); g.fillStyle = '#fff'; g.fillRect(ex - 1.8, ey - 0.5, 3.6, 1);
      });
      if (x > 0.02) { fleche(g, fx1 - 6, fy - fh - 14, fx0 + 6, fy - fh - 14, GRIS, 2, 8); }
      F.etq('i', GRIS, W / 2, fy - fh - 18, 0.5, 1, x > 0.02 ? 'courant <i>i</i>' : '');
      F.etq('e', BL, W / 2, fy + fh + 14, 0.5, 0, 'électrons de conduction');
      F.etq('f', OR, W / 2, 6, 0.5, 0, 'filament de l\'ampoule');
      // --- bilan d'énergie
      var Ep = interp(M.Ep, t), El = interp(M.El, t), Ea = interp(M.Ea, t), Wc = interp(M.Wc, t), Wl = interp(M.Wl, t);
      var tot = Math.max(Ep, 1e-12), f = { amp: El / tot, ctr: Wc / tot, fil: Wl / tot };
      f.ray = Math.max(0, 1 - f.amp - f.ctr - f.fil);
      var ok = Ep > 1e-3;
      BAR.forEach(function (c) { var v = ok ? Math.max(0, f[c[0]]) : 0; segs[c[0]].style.width = (v * 100).toFixed(2) + '%'; vals[c[0]].textContent = ok ? pct(v) : '—'; });
      // --- courbe
      dessinerCourbe(t, x);
      cT.querySelector('.jm-v').textContent = nf(t, 1) + ' d/c';
      cI.querySelector('.jm-v').textContent = pct(x) + ' du final';
      cP.querySelector('.jm-v').textContent = pct(x * x) + ' du nominal';
      if (document.activeElement !== rg) rg.value = Math.round(pos / (M.nf - 1) * 1000);
    }

    function dessinerCourbe(tc, xc) {
      var q = G.ctx, w = G.W, h = G.H, ml = 46, mr = 12, mt = 14, mb = 40, ox = ml, oy = h - mb;
      var t0 = 0.5, t1 = M.tend, lx0 = Math.log10(t0), lx1 = Math.log10(t1);
      function X(t) { return ox + (Math.log10(Math.max(t, t0)) - lx0) / (lx1 - lx0) * (w - ml - mr); }
      var ymax = 1.3;
      function Y(v) { return mt + (1 - v / ymax) * (oy - mt); }
      q.fillStyle = '#fff'; q.fillRect(0, 0, w, h);
      q.font = '13px sans-serif'; q.textBaseline = 'middle'; q.textAlign = 'right'; q.lineWidth = 1;
      var v;
      for (v = 0; v <= 1.2; v += 0.25) { q.strokeStyle = v === 0 ? AXE : '#EEF2F6'; q.beginPath(); q.moveTo(ox, Y(v)); q.lineTo(w - mr, Y(v)); q.stroke(); q.fillStyle = GRIS; q.fillText(Math.round(v * 100) + '', ox - 6, Y(v)); }
      q.textAlign = 'center'; q.textBaseline = 'top';
      for (v = Math.ceil(lx0); v <= lx1 + 1e-9; v++) { var tt = Math.pow(10, v); q.strokeStyle = '#EEF2F6'; q.beginPath(); q.moveTo(X(tt), mt); q.lineTo(X(tt), oy); q.stroke(); q.fillStyle = GRIS; q.fillText(tt >= 1 ? String(tt) : nf(tt, 1), X(tt), oy + 5); }
      q.strokeStyle = AXE; q.lineWidth = 1.4; q.beginPath(); q.moveTo(ox, mt); q.lineTo(ox, oy); q.stroke();
      // repères de durée
      (M.marques || []).forEach(function (m) { q.strokeStyle = GR; q.setLineDash([4, 4]); q.lineWidth = 1.2; q.beginPath(); q.moveTo(X(m.t), mt); q.lineTo(X(m.t), oy); q.stroke(); q.setLineDash([]); q.fillStyle = GR; q.textAlign = 'center'; q.textBaseline = 'bottom'; q.fillText(m.txt, X(m.t), mt + 11); });
      // modèle de ligne (pointillés)
      if (M.theorie) {
        q.strokeStyle = GRIS; q.lineWidth = 1.8; q.setLineDash([5, 4]); q.beginPath();
        M.theorie.forEach(function (p, j) { var xx = X(p[0]), yy = Y(p[1]); if (j) q.lineTo(xx, yy); else q.moveTo(xx, yy); }); q.stroke(); q.setLineDash([]);
      }
      // courant dans l'ampoule (simulation), jusqu'au temps courant
      q.strokeStyle = BL; q.lineWidth = 2.6; q.beginPath(); var first = true, If = 1 / M.R;
      for (var j = 0; j < M.t.length; j++) { if (M.t[j] > tc) break; var xx = X(M.t[j]), yy = Y(M.Il[j] / If); if (first) { q.moveTo(xx, yy); first = false; } else q.lineTo(xx, yy); }
      q.stroke();
      q.fillStyle = BL; q.beginPath(); q.arc(X(tc), Y(xc), 4, 0, TAU); q.fill();
      var gy = Y(1); q.strokeStyle = AXE; q.setLineDash([2, 4]); q.beginPath(); q.moveTo(ox, gy); q.lineTo(w - mr, gy); q.stroke(); q.setLineDash([]);
      G.etq('x', GRIS, (ox + w - mr) / 2, h - 2, 0.5, 1, 'temps (<i>d</i>/<i>c</i>, échelle log.)');
      G.etq('y', GRIS, 3, 0, 0, 0, 'courant (% du courant final)');
      G.etq('lt', GRIS, w - mr - 4, mt + 18, 1, 0, M.theorie ? '<span style="color:' + BL + '">— simulation</span><br><span style="color:' + GRIS + '">- - modèle de ligne</span>' : '');
    }

    D.observer(boite, function () { if (!M) return; var a = A.mesurer(), b = Z.mesurer(), c = F.mesurer(), d = G.mesurer(); if (a || b || c || d) dessiner(); });
    D.enregistrer(self);
    if (noms.length) choisir(noms[0]);
    return self;
  }

  function init() {
    var h = document.querySelectorAll('.fd-fig'), i;
    for (i = 0; i < h.length; i++) if (!h[i].dataset.pret) { h[i].dataset.pret = '1'; Fig(h[i]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
