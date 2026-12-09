/* Simulation électromagnétique (FDTD) d'un circuit RC : une pile charge un condensateur plan à travers un dipôle ohmique.
   Carte de la densité d'énergie et du vecteur de Poynting dans le plan du circuit, zooms sur le dipôle ohmique et sur le condensateur,
   localisation de l'énergie fournie par la pile, courant et tension du condensateur en fonction du temps.
   Conteneur :  <div class="rc-fig" data-cas="rc"></div>      Données : /data/ampoule/<cas>.json et <cas>.bin (calculées hors ligne).
   Nécessite dynsys.js. */
(function () {
  'use strict';
  var D = window.Dyn;
  if (!D) return;
  var el = D.el, nf = D.nf, clamp = D.clamp, TAU = D.TAU;
  var BL = '#0B4F7C', OR = '#B8680A', PK = '#970E53', GRIS = '#64748B', AXE = '#94A3B8', COND = '#475569', RO = '#DC2626', BU = '#1D4ED8';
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
        var hs = Math.floor(m.h / m.stride), ws = Math.floor(m.w / m.stride);
        m.hs = hs; m.ws = ws;
        m.U8 = new Uint8Array(b, m.offsets.u, m.nf * m.h * m.w);
        m.MAG = new Uint8Array(b, m.offsets.mag, m.nf * hs * ws);
        m.ANG = new Uint8Array(b, m.offsets.ang, m.nf * hs * ws);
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
      if (!e) { e = el('span', 'sch-l dyn-etq', ''); e.style.textShadow = '0 0 2px #fff, 0 0 2px #fff, 0 0 4px #fff, 0 0 4px #fff, 0 0 6px #fff'; if (S.gras) e.style.fontWeight = '600'; wrap.appendChild(e); S.labs[id] = e; }
      e.style.color = col; e.style.left = left.toFixed(1) + 'px'; e.style.top = top.toFixed(1) + 'px'; e.style.right = 'auto'; e.style.bottom = 'auto';
      e.style.transform = 'translate(' + (-100 * ax) + '%,' + (-100 * ay) + '%)';
      if (e.innerHTML !== html) e.innerHTML = html;
      e.style.display = html ? '' : 'none';
      if (html && S.W) {
        var lw = e.offsetWidth, g = left - ax * lw, dx = 0;
        if (g < 2) dx = 2 - g; else if (g + lw > S.W - 2) dx = S.W - 2 - g - lw;
        if (dx) e.style.left = (left + dx).toFixed(1) + 'px';
      }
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
    var nom = (host.dataset.cas || 'rc').trim();
    var M = null, pos = 0, joue = !reduit(), vit = 1, dernier = 0, off = null;
    var msg = el('p', 'dyn-cap', 'Chargement de la simulation…'); host.appendChild(msg);
    var boite = el('div', 'fd-boite'); host.appendChild(boite);
    boite.style.display = 'none';

    var A = stage(boite, function (w) { return M ? clamp(Math.round(w * (M.h - 14) / (M.w - 8)), 90, 520) : 100; });
    A.gras = true;
    A.cv.setAttribute('aria-label', 'Carte de la densité d\'énergie électromagnétique et du vecteur de Poynting dans le plan du circuit RC.');
    var rang = el('div', 'fd-rang'); boite.appendChild(rang);
    var gz = el('div', 'fd-col'), gf = el('div', 'fd-col'); rang.appendChild(gz); rang.appendChild(gf);
    var Z = stage(gz, function (w) { return Math.round(w * 0.9); });
    Z.gras = true;
    Z.cv.setAttribute('aria-label', 'Zoom sur le dipôle ohmique.');
    var C = stage(gf, function (w) { return Math.round(w * 0.9); });
    C.gras = true;
    C.cv.setAttribute('aria-label', 'Zoom sur le condensateur.');

    var leg = el('div', 'jm-leg');
    leg.innerHTML = '<span><i class="fd-degrade"></i><span>densité d\'énergie électromagnétique (échelle logarithmique, faible → forte)</span></span>'
      + '<span><i class="jm-pt" style="background:' + PK + '"></i><span>vecteur de Poynting <span style="white-space:nowrap">(flèche en rose)</span></span></span>';
    boite.appendChild(leg);

    // où est l'énergie fournie par la pile
    var bil = el('div', 'fd-bil'), segs = {};
    var BAR = [['res', 'Dissipée dans le dipôle ohmique', PK], ['cap', 'Champs près du condensateur', OR], ['fil', 'Champs le long des fils', BL], ['ray', 'Rayonnée vers l\'extérieur', '#94A3B8']];
    var barre = el('div', 'fd-pile');
    BAR.forEach(function (c) { var s = el('i', ''); s.style.background = c[2]; barre.appendChild(s); segs[c[0]] = s; });
    var lg2 = el('div', 'fd-lg2'), vals = {};
    BAR.forEach(function (c) { var s = el('span', '', '<i style="background:' + c[2] + '"></i>' + c[1] + ' : <b></b>'); lg2.appendChild(s); vals[c[0]] = s.querySelector('b'); });
    var ttl = el('p', 'fd-sous', 'Où se trouve l\'énergie fournie par la pile depuis la fermeture de l\'interrupteur ?'); bil.appendChild(ttl); bil.appendChild(barre); bil.appendChild(lg2); boite.appendChild(bil);

    var G = stage(boite, function (w) { return clamp(Math.round(w * 0.5), 230, 300); });
    G.cv.setAttribute('aria-label', 'Courant et tension du condensateur en fonction du temps.');
    var btns = el('p', 'dyn-btns jm-btns'); boite.appendChild(btns);
    var bJoue = D.bouton(btns, '', function () { joue = !joue; self.anime = joue; if (joue) { dernier = 0; if (M && pos >= M.nf - 1.01) pos = 0; D.lancer(); } maj(); dessiner(); });
    bJoue.className = 'jm-large';
    D.bouton(btns, '↺ Depuis le début', function () { pos = 0; joue = true; self.anime = true; dernier = 0; D.lancer(); maj(); });
    var cur = el('label', 'fd-cur', '<span>temps</span>'), rg = el('input'); rg.type = 'range'; rg.min = 0; rg.max = 1000; rg.value = 0; cur.appendChild(rg); boite.appendChild(cur);
    rg.addEventListener('input', function () { if (!M) return; pos = +rg.value / 1000 * (M.nf - 1); joue = false; self.anime = false; maj(); dessiner(); });
    var lv = el('label', 'fd-cur', '<span>vitesse</span>'), rv = el('input'); rv.type = 'range'; rv.min = -1; rv.max = 1; rv.step = 0.01; rv.value = 0; lv.appendChild(rv); boite.appendChild(lv);
    rv.addEventListener('input', function () { vit = Math.pow(10, +rv.value); });
    var lect = el('div', 'jm-lect'), cT = el('div', 'jm-carte'), cI = el('div', 'jm-carte'), cU = el('div', 'jm-carte');
    [[cT, 'Temps écoulé'], [cI, 'Courant'], [cU, 'Tension du condensateur']].forEach(function (c) { c[0].appendChild(el('span', 'jm-k', c[1])); c[0].appendChild(el('span', 'jm-v')); lect.appendChild(c[0]); });
    boite.appendChild(lect);
    function maj() { bJoue.textContent = joue ? '⏸ Pause' : '▶ Lecture'; }
    maj();

    var self = { surveille: host, visible: true, anime: false };

    charger(nom).then(function (m) {
      M = m; pos = 0; msg.style.display = 'none'; boite.style.display = '';
      off = document.createElement('canvas'); off.width = M.w; off.height = M.h;
      A.mesurer(); Z.mesurer(); C.mesurer(); G.mesurer();
      joue = !reduit(); self.anime = joue; maj(); dernier = 0; D.lancer(); dessiner();
    }).catch(function () { msg.textContent = 'Les données de la simulation sont introuvables.'; });

    function interp(arr, t) { var ts = M.t, lo = 0, hi = ts.length - 1; if (t <= ts[0]) return arr[0]; if (t >= ts[hi]) return arr[hi]; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (ts[m] <= t) lo = m; else hi = m; } var f = (t - ts[lo]) / (ts[hi] - ts[lo]); return arr[lo] + f * (arr[hi] - arr[lo]); }
    function tempsDe(p) { var ft = M.frames_t, k = Math.min(Math.floor(p), M.nf - 2); if (k < 0) k = 0; return ft[k] + (p - k) * (ft[k + 1] - ft[k]); }

    // Les images sont enregistrées à des instants dont l'écart croît progressivement : on lit à nombre d'images constant par seconde,
    // ce qui ralentit le début (propagation des fronts le long du circuit) et accélère la charge lente du condensateur.
    self.pas = function () {
      if (!M) return;
      var t = performance.now(); if (!dernier) dernier = t;
      var dt = Math.min(0.05, (t - dernier) / 1000); dernier = t;
      pos += dt * vit * 10;
      if (pos >= M.nf - 1) { pos = M.nf - 1; joue = false; self.anime = false; maj(); }
      dessiner();
    };

    var CM = null, CA = null;
    function melange(k0, k1, f) {
      var n = M.hs * M.ws, b0 = k0 * n, b1 = k1 * n, i;
      if (!CM || CM.length !== n) { CM = new Uint8Array(n); CA = new Uint8Array(n); }
      for (i = 0; i < n; i++) {
        var m0 = M.MAG[b0 + i], m1 = M.MAG[b1 + i];
        if (f < 1e-3 || k0 === k1) { CM[i] = m0; CA[i] = M.ANG[b0 + i]; continue; }
        var a0 = M.ANG[b0 + i] / 255 * TAU - Math.PI, a1 = M.ANG[b1 + i] / 255 * TAU - Math.PI, w0 = (1 - f) * m0, w1 = f * m1;
        var vx = w0 * Math.cos(a0) + w1 * Math.cos(a1), vy = w0 * Math.sin(a0) + w1 * Math.sin(a1);
        CM[i] = Math.round(w0 + w1);
        CA[i] = (w0 + w1 < 1e-6 || (vx === 0 && vy === 0)) ? M.ANG[b0 + i] : Math.round((Math.atan2(vy, vx) + Math.PI) / TAU * 255);
      }
    }

    // symboles des trois dipôles, posés sur la carte (T : transformation cellule -> pixel)
    function symPile(S, T, taille) {
      var g = S.ctx, e = M.pile, x = T.X(e.x), ya = T.Y(e.y0), yb = T.Y(e.y1), cy = (ya + yb) / 2, ec = clamp(Math.abs(yb - ya) * 0.3, 3.5, taille * 0.45);
      g.lineCap = 'round'; g.strokeStyle = COND; g.lineWidth = Math.max(1.6, T.sc * 0.5);
      g.beginPath(); g.moveTo(x, ya); g.lineTo(x, cy - ec); g.moveTo(x, cy + ec); g.lineTo(x, yb); g.stroke();
      // borne + en haut : plaque longue
      g.strokeStyle = BL; g.lineWidth = 2.6;
      g.beginPath(); g.moveTo(x - taille, cy - ec); g.lineTo(x + taille, cy - ec); g.stroke();
      g.beginPath(); g.moveTo(x - taille * 0.55, cy + ec); g.lineTo(x + taille * 0.55, cy + ec); g.stroke();
      return { x: x, y: cy, r: taille };
    }
    function symRes(S, T, taille) {
      var g = S.ctx, e = M.res, x0 = T.X(e.x0), x1 = T.X(e.x1), y = T.Y(e.y), h = clamp((x1 - x0) * 0.32, 4, taille);
            g.strokeStyle = OR; g.lineWidth = 2.2; g.lineJoin = 'miter'; g.strokeRect(x0, y - h, x1 - x0, 2 * h);
      return { cx: (x0 + x1) / 2, haut: y - h - 4, bas: y + h + 4 };
    }
    function symCap(S, T) {
      var g = S.ctx, e = M.cap, x0 = T.X(e.x0), x1 = T.X(e.x1), yu = T.Y(e.yu), yl = T.Y(e.yl), xc = T.X(e.xc);
      g.lineCap = 'round'; g.lineWidth = Math.max(2.4, T.sc * 0.9);
      g.strokeStyle = COND; g.beginPath(); g.moveTo(x0, yu); g.lineTo(x1, yu); g.moveTo(x0, yl); g.lineTo(x1, yl); g.stroke();
      return { cx: xc, droite: x1 + 6, haut: yu, bas: yl };
    }

    var Q0 = 40, Q1 = 210;
    function cartePlan(S, sx, sy, sw, sh, contenir) {
      var g = S.ctx, W = S.W, H = S.H;
      var sc = contenir ? Math.min(W / sw, H / sh) : Math.max(W / sw, H / sh);
      var vx = sx + sw / 2 - W / (2 * sc), vy = sy + sh / 2 - H / (2 * sc);
      if (!contenir) { vx = clamp(vx, 0, Math.max(0, M.w - W / sc)); vy = clamp(vy, 0, Math.max(0, M.h - H / sc)); }
      var T = { sc: sc, vx: vx, vy: vy, X: function (x) { return (x - vx) * sc; }, Y: function (y) { return (y - vy) * sc; } };
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var a0 = Math.max(vx, 0), a1 = Math.min(vx + W / sc, M.w), b0 = Math.max(vy, 0), b1 = Math.min(vy + H / sc, M.h);
      g.imageSmoothingEnabled = true;
      g.drawImage(off, a0, b0, a1 - a0, b1 - b0, T.X(a0), T.Y(b0), (a1 - a0) * sc, (b1 - b0) * sc);
      g.strokeStyle = COND; g.lineWidth = Math.max(1.6, sc * 0.5); g.lineJoin = 'round'; g.lineCap = 'round';
      M.paths.forEach(function (p) { g.beginPath(); p.forEach(function (q, j) { var x = T.X(q[0]), y = T.Y(q[1]); if (j) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); });
      var espace = contenir ? clamp(S.W / 18, 18, 30) : clamp(S.W / 13, 20, 32), st = M.stride, nx = Math.max(1, Math.round(espace / (st * sc))), ix, iy;
      var i0 = Math.max(0, Math.floor(vx / st)), i1 = Math.min(M.ws, Math.ceil((vx + W / sc) / st)), j0 = Math.max(0, Math.floor(vy / st)), j1 = Math.min(M.hs, Math.ceil((vy + H / sc) / st));
      // grille calée pour qu'une rangée de flèches passe entre les armatures du condensateur
      var ry = Math.round((M.cap.yu + M.cap.yl) / 2 / st) - 1, rx = Math.floor(M.cap.xc / st);
      j0 += ((ry - j0) % nx + nx) % nx; i0 += ((rx - i0) % nx + nx) % nx;
      for (iy = j0; iy < j1; iy += nx) for (ix = i0; ix < i1; ix += nx) {
        // échelle logarithmique fixe, commune à toutes les vues et à tous les instants :
        // de Q0 (Π environ 10 000 fois plus faible qu'au plus fort de la charge) à Q1
        var q = CM[iy * M.ws + ix]; if (q < Q0) continue;
        var f = Math.min(1, (q - Q0) / (Q1 - Q0));
        var an = CA[iy * M.ws + ix] / 255 * TAU - Math.PI, L = (0.22 + 0.78 * f) * espace * 0.95;
        var cx = T.X(ix * st + 0.5), cy = T.Y(iy * st + st - 0.5), dx = Math.cos(an) * L / 2, dy = -Math.sin(an) * L / 2;
        g.globalAlpha = 0.35 + 0.65 * f;
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, 'rgba(255,255,255,.9)', 3.2, 4 + 3.5 * f);
        fleche(g, cx - dx, cy - dy, cx + dx, cy + dy, PK, 1.1 + 0.6 * f, 3.5 + 3.5 * f);
        g.globalAlpha = 1;
      }
      return T;
    }

    function dessiner() {
      if (!M) return;
      var ps = clamp(pos, 0, M.nf - 1), k = Math.min(Math.floor(ps), M.nf - 2), fr = ps - k, t = tempsDe(ps);
      var u = M.U8, n = M.w * M.h, p = k * n, p1 = p + n, ctx = off.getContext('2d'), im = ctx.createImageData(M.w, M.h), j;
      for (j = 0; j < n; j++) { var c = Math.round(u[p + j] + fr * (u[p1 + j] - u[p + j])) * 4; im.data[4 * j] = LUT[c]; im.data[4 * j + 1] = LUT[c + 1]; im.data[4 * j + 2] = LUT[c + 2]; im.data[4 * j + 3] = 255; }
      melange(k, k + 1, fr);
      ctx.putImageData(im, 0, 0);
      var I = interp(M.Il, t), x = I * M.R, uc = interp(M.Vc, t);
      // --- vue d'ensemble
      A.mesurer(); var TA = cartePlan(A, 4, 7, M.w - 8, M.h - 14, true);
      var sp = symPile(A, TA, 9), sr = symRes(A, TA, 7), sc = symCap(A, TA);
      A.etq('pile', BL, sp.x - 14, sp.y, 1, 0.5, 'pile');
      A.etq('res', OR, sr.cx, sr.haut - 2, 0.5, 1, 'dipôle ohmique');
      A.etq('cap', GRIS, sc.droite + 4, (sc.haut + sc.bas) / 2, 0, 0.5, 'condensateur');
      // --- zoom sur le dipôle ohmique
      Z.mesurer(); var r = M.res, hz = 15;
      var TZ = cartePlan(Z, (r.x0 + r.x1) / 2 - hz, r.y - hz, 2 * hz, 2 * hz, false);
      var szr = symRes(Z, TZ, 12);
      Z.etq('res', OR, szr.cx, szr.haut - 2, 0.5, 1, 'dipôle ohmique');
      // --- zoom sur le condensateur
      C.mesurer(); var cp = M.cap, hc = 21;
      var TC = cartePlan(C, cp.xc - hc, (cp.yu + cp.yl) / 2 - hc, 2 * hc, 2 * hc, false);
      var szc = symCap(C, TC);
      C.etq('cap', GRIS, TC.X(cp.x1) - 4, TC.Y(cp.yl) + 8, 1, 0, 'condensateur');
      // --- bilan d'énergie
      var Ep = interp(M.Ep, t), El = interp(M.El, t), Ea = interp(M.Ea, t), W0 = interp(M.W0, t), W1 = interp(M.W1, t);
      var tot = Math.max(Ep, 1e-12), f = { res: El / tot, cap: W0 / tot, fil: W1 / tot };
      f.ray = Math.max(0, 1 - f.res - f.cap - f.fil);
      var ok = Ep > 1e-3;
      BAR.forEach(function (c) { var v = ok ? Math.max(0, f[c[0]]) : 0; segs[c[0]].style.width = (v * 100).toFixed(2) + '%'; vals[c[0]].textContent = ok ? pct(v) : '—'; });
      dessinerCourbe(t, x, uc);
      cT.querySelector('.jm-v').innerHTML = nf(t / M.tau, 2) + ' <i>τ</i>';
      cI.querySelector('.jm-v').textContent = pct(x) + ' de ' + 'U/R';
      cU.querySelector('.jm-v').textContent = pct(uc) + ' de U';
      if (document.activeElement !== rg) rg.value = Math.round(pos / (M.nf - 1) * 1000);
    }

    function dessinerCourbe(tc, xc, uc) {
      var q = G.ctx, w = G.W, h = G.H, ff = getComputedStyle(boite).fontFamily || 'sans-serif';
      var ml = 40, mr = 12, mb = 38, mt = 30, ox = ml, oy = h - mb, tau = M.tau, tmax = M.tend / tau;
      q.fillStyle = '#fff'; q.fillRect(0, 0, w, h);
      function X(t) { return ox + t / tau / tmax * (w - ml - mr); }
      function Y(v) { return mt + (1 - v / 1.05) * (oy - mt); }
      q.font = '13px ' + ff; q.textAlign = 'left'; q.textBaseline = 'middle'; q.fillStyle = GRIS; q.fillText('courant et tension, en % de leur maximum', 4, 10);
      var it = [['courant', BL, null], ['tension du condensateur', OR, null], ['modèle RC', GRIS, [5, 4]]], lx = 4, ly = 28;
      it.forEach(function (a) {
        var lw = q.measureText(a[0]).width + 34;
        if (lx + lw > w - 4) { lx = 4; ly += 0; }
        q.strokeStyle = a[1]; q.lineWidth = a[2] ? 1.8 : 2.6; q.setLineDash(a[2] || []); q.beginPath(); q.moveTo(lx, ly); q.lineTo(lx + 22, ly); q.stroke(); q.setLineDash([]);
        q.fillStyle = a[1]; q.fillText(a[0], lx + 28, ly); lx += lw;
      });
      mt = 46; oy = h - mb;
      q.font = '12px ' + ff; q.lineWidth = 1; q.textAlign = 'right'; q.textBaseline = 'middle';
      var v, tt;
      for (v = 0; v <= 1.001; v += 0.25) { q.strokeStyle = v === 0 ? AXE : '#E6ECF2'; q.beginPath(); q.moveTo(ox, Y2(v)); q.lineTo(w - mr, Y2(v)); q.stroke(); q.fillStyle = GRIS; q.fillText(Math.round(v * 100) + '', ox - 6, Y2(v)); }
      function Y2(v) { return mt + (1 - v / 1.05) * (oy - mt); }
      q.textAlign = 'center'; q.textBaseline = 'top';
      for (tt = 0; tt <= tmax + 1e-9; tt += 1) { q.strokeStyle = tt ? '#E6ECF2' : AXE; q.beginPath(); q.moveTo(X(tt * tau), mt); q.lineTo(X(tt * tau), oy + 4); q.stroke(); q.fillStyle = GRIS; q.fillText(String(tt), X(tt * tau), oy + 6); }
      q.strokeStyle = AXE; q.lineWidth = 1.2; q.beginPath(); q.moveTo(ox, mt); q.lineTo(ox, oy); q.lineTo(w - mr, oy); q.stroke();
      // modèle RC (même montée de la tension de la pile que dans la simulation)
      q.strokeStyle = GRIS; q.lineWidth = 1.8; q.setLineDash([5, 4]);
      [M.Ith, M.Vth].forEach(function (arr) {
        q.beginPath(); M.t.forEach(function (tt, j) { var xx = X(tt), yy = Y2(arr[j]); if (j) q.lineTo(xx, yy); else q.moveTo(xx, yy); }); q.stroke();
      });
      q.setLineDash([]);
      // simulation, jusqu'au temps courant
      function trace(arr, scale, col, cur) {
        var pts = [], j; for (j = 0; j < M.t.length && M.t[j] <= tc; j++) pts.push([X(M.t[j]), Y2(arr[j] * scale)]);
        pts.push([X(tc), Y2(cur)]);
        q.strokeStyle = col; q.lineWidth = 2.6; q.lineJoin = 'round'; q.beginPath(); pts.forEach(function (pt, i) { if (i) q.lineTo(pt[0], pt[1]); else q.moveTo(pt[0], pt[1]); }); q.stroke();
        q.fillStyle = '#fff'; q.beginPath(); q.arc(X(tc), Y2(cur), 5.5, 0, TAU); q.fill();
        q.fillStyle = col; q.beginPath(); q.arc(X(tc), Y2(cur), 3.8, 0, TAU); q.fill();
      }
      trace(M.Il, M.R, BL, xc); trace(M.Vc, 1, OR, uc);
      G.etq('x', GRIS, (ox + w - mr) / 2, h - 1, 0.5, 1, 'temps, en <i>τ</i> = <i>RC</i>');
    }

    D.observer(boite, function () { if (!M) return; var a = A.mesurer(), b = Z.mesurer(), c = C.mesurer(), d = G.mesurer(); if (a || b || c || d) dessiner(); });
    D.enregistrer(self);
    return self;
  }

  function init() {
    var h = document.querySelectorAll('.rc-fig'), i;
    for (i = 0; i < h.length; i++) if (!h[i].dataset.pret) { h[i].dataset.pret = '1'; Fig(h[i]); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
